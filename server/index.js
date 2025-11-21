import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { randomUUID } from 'node:crypto';
import rateLimit from 'express-rate-limit';
import multer from 'multer';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import { hashPassword, comparePassword, generateAccessToken, generateRefreshToken, verifyRefreshToken } from './utils/auth.js';
import { authenticateToken } from './middleware/auth.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Ensure upload directory exists
const uploadDir = path.join(__dirname, '../public/uploads/avatars');
await fs.mkdir(uploadDir, { recursive: true });

// Serve static files from public directory
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

// Configure multer for avatar uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueName = `${req.userId}-${Date.now()}${path.extname(file.originalname)}`;
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|gif|webp/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (extname && mimetype) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed (jpeg, jpg, png, gif, webp)'));
        }
    }
});

const dbConfig = {
    host: 'localhost',
    user: 'organiza',
    password: 'organiza12345678',
    database: 'organiza',
};

// Database connection pool
const pool = mysql.createPool(dbConfig);

// Test connection
pool.getConnection()
    .then(conn => {
        console.log('Connected to MySQL database');
        conn.release();
    })
    .catch(err => {
        console.error('Error connecting to MySQL:', err);
    });

// In-memory token blacklist (in production, use Redis)
const tokenBlacklist = new Set();

// Rate limiter for auth endpoints (prevent brute force)
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // 5 requests per window
    message: { error: 'Too many authentication attempts, please try again later' },
    standardHeaders: true,
    legacyHeaders: false,
});


// ============================================
// AUTHENTICATION ROUTES
// ============================================

// Register new user
app.post('/api/auth/register', authLimiter, async (req, res) => {
    try {
        const { email, password, full_name } = req.body;

        // Validation
        if (!email || !password || !full_name) {
            return res.status(400).json({ error: 'Email, password, and full name are required' });
        }

        if (password.length < 8) {
            return res.status(400).json({ error: 'Password must be at least 8 characters' });
        }

        // Check if user already exists
        const [existingUsers] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
        if (existingUsers.length > 0) {
            return res.status(409).json({ error: 'Email already registered' });
        }

        // Hash password
        const password_hash = await hashPassword(password);

        // Create user
        const userId = randomUUID();
        await pool.query(
            'INSERT INTO users (id, email, password_hash, full_name) VALUES (?, ?, ?, ?)',
            [userId, email, password_hash, full_name]
        );

        // Create default profile
        const profileId = randomUUID();
        await pool.query(
            'INSERT INTO profiles (id, user_id) VALUES (?, ?)',
            [profileId, userId]
        );

        // Generate tokens
        const accessToken = generateAccessToken(userId);
        const refreshToken = generateRefreshToken(userId);

        res.status(201).json({
            message: 'User registered successfully',
            user: { id: userId, email, full_name },
            accessToken,
            refreshToken
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Login
app.post('/api/auth/login', authLimiter, async (req, res) => {
    console.log('🔵 Login endpoint hit!', req.body);
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        // Find user
        const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const user = users[0];

        // Check password
        const isValidPassword = await comparePassword(password, user.password_hash);
        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Generate tokens
        const accessToken = generateAccessToken(user.id);
        const refreshToken = generateRefreshToken(user.id);

        res.json({
            message: 'Login successful',
            user: { id: user.id, email: user.email, full_name: user.full_name },
            accessToken,
            refreshToken
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Logout
app.post('/api/auth/logout', async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (refreshToken) {
            // Add token to blacklist
            tokenBlacklist.add(refreshToken);
            // Delete session record
            await pool.query('DELETE FROM sessions WHERE refresh_token = ?', [refreshToken]);
        }

        res.json({ message: 'Logout successful' });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Refresh token
app.post('/api/auth/refresh', async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(400).json({ error: 'Refresh token is required' });
        }

        const decoded = verifyRefreshToken(refreshToken);
        if (!decoded) {
            return res.status(401).json({ error: 'Invalid refresh token' });
        }

        // Check if token is blacklisted
        if (tokenBlacklist.has(refreshToken)) {
            return res.status(401).json({ error: 'Token has been revoked' });
        }

        // Generate new access token
        const newAccessToken = generateAccessToken(decoded.userId);

        res.json({ accessToken: newAccessToken });
    } catch (error) {
        console.error('Refresh token error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Forgot Password
app.post('/api/auth/forgot-password', authLimiter, async (req, res) => {
                try {
                    const { email } = req.body;

                    if (!email) {
                        return res.status(400).json({ error: 'Email is required' });
                    }

                    // Find user
                    const [users] = await pool.query('SELECT id, email FROM users WHERE email = ?', [email]);

                    // Always return success to prevent email enumeration
                    if (users.length === 0) {
                        return res.json({ message: 'If the email exists, a password reset link has been sent' });
                    }

                    const user = users[0];

                    // Generate reset token (valid for 1 hour)
                    const resetToken = generateAccessToken(user.id); // Reusing JWT generation
                    const resetExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour from now

                    // Store token in database
                    await pool.query(
                        'UPDATE users SET password_reset_token = ?, password_reset_expires = ? WHERE id = ?',
                        [resetToken, resetExpires, user.id]
                    );

                    // In production, send email with reset link
                    // For now, return token in response (development only)
                    res.json({
                        message: 'If the email exists, a password reset link has been sent',
                        // Remove this in production:
                        resetToken,
                        resetLink: `http://localhost:5173/reset-password/${resetToken}`
                    });
                } catch (error) {
                    console.error('Forgot password error:', error);
                    res.status(500).json({ error: error.message });
                }
});

// Reset Password
app.post('/api/auth/reset-password', async (req, res) => {
    try {
        const { token, password } = req.body;

        if (!token || !password) {
            return res.status(400).json({ error: 'Token and password are required' });
        }

        if (password.length < 8) {
            return res.status(400).json({ error: 'Password must be at least 8 characters' });
        }

        // Find user with valid reset token
        const [users] = await pool.query(
            'SELECT id FROM users WHERE password_reset_token = ? AND password_reset_expires > NOW()',
            [token]
        );

        if (users.length === 0) {
            return res.status(400).json({ error: 'Invalid or expired reset token' });
        }

        const user = users[0];

        // Hash new password
        const password_hash = await hashPassword(password);

        // Update password and clear reset token
        await pool.query(
            'UPDATE users SET password_hash = ?, password_reset_token = NULL, password_reset_expires = NULL WHERE id = ?',
            [password_hash, user.id]
        );

        res.json({ message: 'Password reset successful' });
    } catch (error) {
        console.error('Reset password error:', error);
        res.status(500).json({ error: error.message });
    }
});


// ============================================
// PROFILE ROUTES (Protected)
// ============================================

// Get current user profile
app.get('/api/profile', authenticateToken, async (req, res) => {
    try {
        const [users] = await pool.query(
            'SELECT u.id, u.email, u.full_name, u.role, u.timezone, u.created_at, p.* FROM users u LEFT JOIN profiles p ON u.id = p.user_id WHERE u.id = ?',
            [req.userId]
        );

        if (users.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(users[0]);
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Update profile
app.put('/api/profile', authenticateToken, async (req, res) => {
    try {
        const { full_name, bio, timezone, theme_preference, weekly_target } = req.body;

        // Update user table
        if (full_name || timezone) {
            const updates = [];
            const values = [];

            if (full_name) {
                updates.push('full_name = ?');
                values.push(full_name);
            }
            if (timezone) {
                updates.push('timezone = ?');
                values.push(timezone);
            }

            values.push(req.userId);
            await pool.query(
                `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
                values
            );
        }

        // Update profile table
        if (bio !== undefined || theme_preference || weekly_target !== undefined) {
            const updates = [];
            const values = [];

            if (bio !== undefined) {
                updates.push('bio = ?');
                values.push(bio);
            }
            if (theme_preference) {
                updates.push('theme_preference = ?');
                values.push(theme_preference);
            }
            if (weekly_target !== undefined) {
                updates.push('weekly_target = ?');
                values.push(weekly_target);
            }

            values.push(req.userId);
            await pool.query(
                `UPDATE profiles SET ${updates.join(', ')} WHERE user_id = ?`,
                values
            );
        }

        // Get updated user data
        const [users] = await pool.query(
            'SELECT u.id, u.email, u.full_name, u.role, u.timezone, u.created_at, p.* FROM users u LEFT JOIN profiles p ON u.id = p.user_id WHERE u.id = ?',
            [req.userId]
        );

        res.json({ message: 'Profile updated successfully', user: users[0] });
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Upload avatar
app.post('/api/profile/avatar', authenticateToken, upload.single('avatar'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const userId = req.userId;
        const avatarUrl = `/uploads/avatars/${req.file.filename}`;

        // Get old avatar to delete it
        const [users] = await pool.query('SELECT avatar_url FROM users WHERE id = ?', [userId]);
        const oldAvatar = users[0]?.avatar_url;

        // Update database with new avatar URL
        await pool.query('UPDATE users SET avatar_url = ? WHERE id = ?', [avatarUrl, userId]);

        // Delete old avatar file if exists
        if (oldAvatar && oldAvatar.startsWith('/uploads/avatars/')) {
            const oldFilePath = path.join(__dirname, '../public', oldAvatar);
            try {
                await fs.unlink(oldFilePath);
            } catch (err) {
                console.error('Error deleting old avatar:', err);
            }
        }

        res.json({
            message: 'Avatar uploaded successfully',
            avatar_url: avatarUrl
        });
    } catch (error) {
        console.error('Avatar upload error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Delete avatar
app.delete('/api/profile/avatar', authenticateToken, async (req, res) => {
    try {
        const userId = req.userId;

        // Get current avatar
        const [users] = await pool.query('SELECT avatar_url FROM users WHERE id = ?', [userId]);
        const avatarUrl = users[0]?.avatar_url;

        if (!avatarUrl) {
            return res.status(404).json({ error: 'No avatar to delete' });
        }

        // Delete from database
        await pool.query('UPDATE users SET avatar_url = NULL WHERE id = ?', [userId]);

        // Delete file if it's a local upload
        if (avatarUrl.startsWith('/uploads/avatars/')) {
            const filePath = path.join(__dirname, '../public', avatarUrl);
            try {
                await fs.unlink(filePath);
            } catch (err) {
                console.error('Error deleting avatar file:', err);
            }
        }

        res.json({ message: 'Avatar deleted successfully' });
    } catch (error) {
        console.error('Avatar delete error:', error);
        res.status(500).json({ error: error.message });
    }
});


// ============================================
// TASKS ROUTES (Protected)
// ============================================

// Get all tasks with filters, pagination and sorting
app.get('/api/tasks', authenticateToken, async (req, res) => {
    try {
        const userId = req.userId;
        const {
            status,
            priority,
            category_id,
            due_date_from,
            due_date_to,
            sort_by = 'created_at',
            sort_order = 'desc',
            page = 1,
            limit = 20
        } = req.query;

        // Build WHERE clause
        let whereClause = 'WHERE user_id = ?';
        const queryParams = [userId];

        if (status) {
            whereClause += ' AND status = ?';
            queryParams.push(status);
        }

        if (priority) {
            whereClause += ' AND priority = ?';
            queryParams.push(priority);
        }

        if (category_id) {
            whereClause += ' AND category_id = ?';
            queryParams.push(category_id);
        }

        if (due_date_from) {
            whereClause += ' AND due_date >= ?';
            queryParams.push(due_date_from);
        }

        if (due_date_to) {
            whereClause += ' AND due_date <= ?';
            queryParams.push(due_date_to);
        }

        // Validate sort_by
        const allowedSortFields = ['created_at', 'due_date', 'priority', 'title', 'updated_at'];
        const sortField = allowedSortFields.includes(sort_by) ? sort_by : 'created_at';
        const sortDirection = sort_order.toLowerCase() === 'asc' ? 'ASC' : 'DESC';

        // Get total count for pagination
        const [countResult] = await pool.query(
            `SELECT COUNT(*) as total FROM tasks ${whereClause}`,
            queryParams
        );
        const total = countResult[0].total;
        const totalPages = Math.ceil(total / limit);
        const offset = (page - 1) * limit;

        // Get tasks
        const [rows] = await pool.query(
            `SELECT * FROM tasks ${whereClause} ORDER BY ${sortField} ${sortDirection} LIMIT ? OFFSET ?`,
            [...queryParams, parseInt(limit), offset]
        );

        // Parse tags JSON
        const tasks = rows.map((task: any) => ({
            ...task,
            tags: task.tags ? (typeof task.tags === 'string' ? JSON.parse(task.tags) : task.tags) : null
        }));

        res.json({
            tasks,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                totalPages
            }
        });
    } catch (error) {
        console.error('Get tasks error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Get single task
app.get('/api/tasks/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        const [rows] = await pool.query(
            'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Task not found' });
        }

        // Parse tags JSON
        const task = rows[0];
        task.tags = task.tags ? (typeof task.tags === 'string' ? JSON.parse(task.tags) : task.tags) : null;

        res.json(task);
    } catch (error) {
        console.error('Get task error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Create task
app.post('/api/tasks', authenticateToken, async (req, res) => {
    try {
        const userId = req.userId;
        const {
            title,
            description,
            priority = 'medium',
            status = 'pending',
            category_id,
            due_date,
            estimated_duration,
            tags
        } = req.body;

        if (!title) {
            return res.status(400).json({ error: 'Title is required' });
        }

        const taskId = randomUUID();
        const tagsJson = tags ? JSON.stringify(tags) : null;

        await pool.query(
            `INSERT INTO tasks (id, user_id, title, description, priority, status, category_id, due_date, estimated_duration, tags)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [taskId, userId, title, description || null, priority, status, category_id || null, due_date || null, estimated_duration || null, tagsJson]
        );

        const [newTask] = await pool.query('SELECT * FROM tasks WHERE id = ?', [taskId]);
        const task = newTask[0];
        task.tags = task.tags ? (typeof task.tags === 'string' ? JSON.parse(task.tags) : task.tags) : null;
        res.status(201).json(task);
    } catch (error) {
        console.error('Create task error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Update task (PUT - full update)
app.put('/api/tasks/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;
        const {
            title,
            description,
            priority,
            status,
            category_id,
            due_date,
            estimated_duration,
            actual_duration,
            tags
        } = req.body;

        // Check if task exists and belongs to user
        const [existing] = await pool.query(
            'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (existing.length === 0) {
            return res.status(404).json({ error: 'Task not found' });
        }

        const tagsJson = tags ? JSON.stringify(tags) : null;
        const completedAt = status === 'completed' && existing[0].status !== 'completed' 
            ? new Date().toISOString().slice(0, 19).replace('T', ' ')
            : existing[0].completed_at;

        await pool.query(
            `UPDATE tasks SET 
                title = ?, description = ?, priority = ?, status = ?, category_id = ?,
                due_date = ?, estimated_duration = ?, actual_duration = ?, tags = ?, completed_at = ?
             WHERE id = ? AND user_id = ?`,
            [title, description || null, priority, status, category_id || null,
             due_date || null, estimated_duration || null, actual_duration || null, tagsJson, completedAt, id, userId]
        );

        const [updated] = await pool.query('SELECT * FROM tasks WHERE id = ?', [id]);
        const task = updated[0];
        task.tags = task.tags ? (typeof task.tags === 'string' ? JSON.parse(task.tags) : task.tags) : null;
        res.json(task);
    } catch (error) {
        console.error('Update task error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Update task (PATCH - partial update)
app.patch('/api/tasks/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        // Check if task exists and belongs to user
        const [existing] = await pool.query(
            'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (existing.length === 0) {
            return res.status(404).json({ error: 'Task not found' });
        }

        const task = existing[0];
        const updates = [];
        const values = [];

        // Build dynamic update query
        if (req.body.title !== undefined) {
            updates.push('title = ?');
            values.push(req.body.title);
        }
        if (req.body.description !== undefined) {
            updates.push('description = ?');
            values.push(req.body.description || null);
        }
        if (req.body.priority !== undefined) {
            updates.push('priority = ?');
            values.push(req.body.priority);
        }
        if (req.body.status !== undefined) {
            updates.push('status = ?');
            values.push(req.body.status);
            // Set completed_at if status changed to completed
            if (req.body.status === 'completed' && task.status !== 'completed') {
                updates.push('completed_at = ?');
                values.push(new Date().toISOString().slice(0, 19).replace('T', ' '));
            } else if (req.body.status !== 'completed' && task.status === 'completed') {
                updates.push('completed_at = NULL');
            }
        }
        if (req.body.category_id !== undefined) {
            updates.push('category_id = ?');
            values.push(req.body.category_id || null);
        }
        if (req.body.due_date !== undefined) {
            updates.push('due_date = ?');
            values.push(req.body.due_date || null);
        }
        if (req.body.estimated_duration !== undefined) {
            updates.push('estimated_duration = ?');
            values.push(req.body.estimated_duration || null);
        }
        if (req.body.actual_duration !== undefined) {
            updates.push('actual_duration = ?');
            values.push(req.body.actual_duration || null);
        }
        if (req.body.tags !== undefined) {
            updates.push('tags = ?');
            values.push(req.body.tags ? JSON.stringify(req.body.tags) : null);
        }
        if (req.body.position !== undefined) {
            updates.push('position = ?');
            values.push(req.body.position);
        }

        if (updates.length === 0) {
            return res.json(task);
        }

        values.push(id, userId);
        await pool.query(
            `UPDATE tasks SET ${updates.join(', ')} WHERE id = ? AND user_id = ?`,
            values
        );

        const [updated] = await pool.query('SELECT * FROM tasks WHERE id = ?', [id]);
        const task = updated[0];
        task.tags = task.tags ? (typeof task.tags === 'string' ? JSON.parse(task.tags) : task.tags) : null;
        res.json(task);
    } catch (error) {
        console.error('Patch task error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Update task status only
app.patch('/api/tasks/:id/status', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ error: 'Status is required' });
        }

        // Check if task exists and belongs to user
        const [existing] = await pool.query(
            'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (existing.length === 0) {
            return res.status(404).json({ error: 'Task not found' });
        }

        const task = existing[0];
        const completedAt = status === 'completed' && task.status !== 'completed'
            ? new Date().toISOString().slice(0, 19).replace('T', ' ')
            : status !== 'completed' ? null : task.completed_at;

        await pool.query(
            'UPDATE tasks SET status = ?, completed_at = ? WHERE id = ? AND user_id = ?',
            [status, completedAt, id, userId]
        );

        const [updated] = await pool.query('SELECT * FROM tasks WHERE id = ?', [id]);
        const task = updated[0];
        task.tags = task.tags ? (typeof task.tags === 'string' ? JSON.parse(task.tags) : task.tags) : null;
        res.json(task);
    } catch (error) {
        console.error('Update task status error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Delete task
app.delete('/api/tasks/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        // Check if task exists and belongs to user
        const [existing] = await pool.query(
            'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (existing.length === 0) {
            return res.status(404).json({ error: 'Task not found' });
        }

        await pool.query('DELETE FROM tasks WHERE id = ? AND user_id = ?', [id, userId]);
        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        console.error('Delete task error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Reorder tasks
app.put('/api/tasks/reorder', authenticateToken, async (req, res) => {
    try {
        const userId = req.userId;
        const { tasks } = req.body; // Array of { id, position }

        if (!Array.isArray(tasks)) {
            return res.status(400).json({ error: 'Tasks array is required' });
        }

        // Update positions in transaction
        const connection = await pool.getConnection();
        await connection.beginTransaction();

        try {
            for (const task of tasks) {
                await connection.query(
                    'UPDATE tasks SET position = ? WHERE id = ? AND user_id = ?',
                    [task.position, task.id, userId]
                );
            }

            await connection.commit();
            res.json({ message: 'Tasks reordered successfully' });
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Reorder tasks error:', error);
        res.status(500).json({ error: error.message });
    }
});

// ============================================
// TASK CATEGORIES ROUTES (Protected)
// ============================================

// Get all task categories for user
app.get('/api/task-categories', authenticateToken, async (req, res) => {
    try {
        const userId = req.userId;
        const [rows] = await pool.query(
            'SELECT * FROM task_categories WHERE user_id = ? ORDER BY position ASC, created_at ASC',
            [userId]
        );
        res.json(rows);
    } catch (error) {
        console.error('Get task categories error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Get single task category
app.get('/api/task-categories/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        const [rows] = await pool.query(
            'SELECT * FROM task_categories WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Category not found' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error('Get task category error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Create task category
app.post('/api/task-categories', authenticateToken, async (req, res) => {
    try {
        const userId = req.userId;
        const { name, color = '#3B82F6', icon, position = 0 } = req.body;

        if (!name) {
            return res.status(400).json({ error: 'Name is required' });
        }

        const categoryId = randomUUID();
        await pool.query(
            'INSERT INTO task_categories (id, user_id, name, color, icon, position) VALUES (?, ?, ?, ?, ?, ?)',
            [categoryId, userId, name, color, icon || null, position]
        );

        const [newCategory] = await pool.query('SELECT * FROM task_categories WHERE id = ?', [categoryId]);
        res.status(201).json(newCategory[0]);
    } catch (error) {
        console.error('Create task category error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Update task category
app.put('/api/task-categories/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;
        const { name, color, icon, position } = req.body;

        // Check if category exists and belongs to user
        const [existing] = await pool.query(
            'SELECT * FROM task_categories WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (existing.length === 0) {
            return res.status(404).json({ error: 'Category not found' });
        }

        await pool.query(
            'UPDATE task_categories SET name = ?, color = ?, icon = ?, position = ? WHERE id = ? AND user_id = ?',
            [name, color, icon || null, position, id, userId]
        );

        const [updated] = await pool.query('SELECT * FROM task_categories WHERE id = ?', [id]);
        res.json(updated[0]);
    } catch (error) {
        console.error('Update task category error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Delete task category
app.delete('/api/task-categories/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        // Check if category exists and belongs to user
        const [existing] = await pool.query(
            'SELECT * FROM task_categories WHERE id = ? AND user_id = ?',
            [id, userId]
        );

        if (existing.length === 0) {
            return res.status(404).json({ error: 'Category not found' });
        }

        // Check if category has tasks
        const [tasks] = await pool.query(
            'SELECT COUNT(*) as count FROM tasks WHERE category_id = ?',
            [id]
        );

        if (tasks[0].count > 0) {
            // Move tasks to null category (no category)
            await pool.query(
                'UPDATE tasks SET category_id = NULL WHERE category_id = ?',
                [id]
            );
        }

        await pool.query('DELETE FROM task_categories WHERE id = ? AND user_id = ?', [id, userId]);
        res.json({ message: 'Category deleted successfully' });
    } catch (error) {
        console.error('Delete task category error:', error);
        res.status(500).json({ error: error.message });
    }
});


// ============================================
// HABITS ROUTES (Keep existing for now)
// ============================================

// Get all habits
app.get('/api/habits', async (req, res) => {
                try {
                    const [rows] = await pool.query('SELECT * FROM habits ORDER BY created_at DESC');
                    res.json(rows);
                } catch (error) {
                    res.status(500).json({ error: error.message });
                }
            });

            // Create habit
            app.post('/api/habits', async (req, res) => {
                try {
                    const { id, user_id, title, frequency, target_count } = req.body;
                    if (!title) return res.status(400).json({ error: 'Title is required' });

                    const [result] = await pool.query(
                        'INSERT INTO habits (id, user_id, title, frequency, target_count) VALUES (?, ?, ?, ?, ?)',
                        [id, user_id, title, frequency || 'daily', target_count || 1]
                    );
                    res.status(201).json({ id, ...req.body });
                } catch (error) {
                    res.status(500).json({ error: error.message });
                }
            });

            // Get all goals
            app.get('/api/goals', async (req, res) => {
                try {
                    const [rows] = await pool.query('SELECT * FROM goals ORDER BY created_at DESC');
                    res.json(rows);
                } catch (error) {
                    res.status(500).json({ error: error.message });
                }
            });

            // Create goal
            app.post('/api/goals', async (req, res) => {
                try {
                    const { id, user_id, title, target_value, unit, target_date } = req.body;
                    if (!title) return res.status(400).json({ error: 'Title is required' });

                    const [result] = await pool.query(
                        'INSERT INTO goals (id, user_id, title, target_value, unit, target_date, current_value, progress_percentage, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
                        [id, user_id, title, target_value || 100, unit || '%', target_date, 0, 0, 'active']
                    );
                    res.status(201).json({ id, ...req.body });
                } catch (error) {
                    res.status(500).json({ error: error.message });
                }
            });

            // Get focus sessions
            app.get('/api/focus-sessions', async (req, res) => {
                try {
                    const [rows] = await pool.query('SELECT * FROM focus_sessions ORDER BY created_at DESC LIMIT 10');
                    res.json(rows);
                } catch (error) {
                    res.status(500).json({ error: error.message });
                }
            });

            // Create focus session
            app.post('/api/focus-sessions', async (req, res) => {
                try {
                    const { id, user_id, session_type, planned_duration, actual_duration, start_time, end_time, completed } = req.body;

                    const [result] = await pool.query(
                        'INSERT INTO focus_sessions (id, user_id, session_type, planned_duration, actual_duration, start_time, end_time, completed) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                        [id, user_id, session_type, planned_duration, actual_duration, start_time, end_time, completed]
                    );
                    res.status(201).json({ id, ...req.body });
                } catch (error) {
                    res.status(500).json({ error: error.message });
                }
            });

            // Get all triggers
            app.get('/api/triggers', async (req, res) => {
                try {
                    // Create table if not exists (for demo purposes)
                    await pool.query(`
      CREATE TABLE IF NOT EXISTS triggers (
        id CHAR(36) PRIMARY KEY,
        user_id CHAR(36) NOT NULL,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        type VARCHAR(50) NOT NULL,
        \`condition\` TEXT NOT NULL,
        action TEXT NOT NULL,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

                    const [rows] = await pool.query('SELECT * FROM triggers ORDER BY created_at DESC');
                    res.json(rows);
                } catch (error) {
                    res.status(500).json({ error: error.message });
                }
            });

            // Create trigger
            app.post('/api/triggers', async (req, res) => {
                try {
                    const { id, user_id, title, description, type, condition, action, is_active } = req.body;
                    if (!title) return res.status(400).json({ error: 'Title is required' });

                    await pool.query(`
      CREATE TABLE IF NOT EXISTS triggers (
        id CHAR(36) PRIMARY KEY,
        user_id CHAR(36) NOT NULL,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        type VARCHAR(50) NOT NULL,
        \`condition\` TEXT NOT NULL,
        action TEXT NOT NULL,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

                    const [result] = await pool.query(
                        'INSERT INTO triggers (id, user_id, title, description, type, `condition`, action, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                        [id, user_id, title, description, type, condition, action, is_active]
                    );
                    res.status(201).json({ id, ...req.body });
                } catch (error) {
                    res.status(500).json({ error: error.message });
                }
            });

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

export default app;

