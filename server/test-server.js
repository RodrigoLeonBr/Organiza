import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

console.log('Setting up routes...');

app.post('/api/auth/login', (req, res) => {
    console.log('✅ Login route HIT!', req.body);
    res.json({ message: 'Login route works!', body: req.body });
});

app.get('/test', (req, res) => {
    res.json({ message: 'GET test works!' });
});

app.listen(PORT, () => {
    console.log(`Test server running on http://localhost:${PORT}`);
});
