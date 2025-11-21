export interface Task {
    id: string;
    user_id: string;
    category_id?: string;
    title: string;
    description?: string;
    priority: 'low' | 'medium' | 'high' | 'urgent';
    status: 'pending' | 'in_progress' | 'completed' | 'archived';
    due_date?: string;
    estimated_duration?: number;
    actual_duration?: number;
    position: number;
    tags?: string[];
    completed_at?: string;
    created_at: string;
    updated_at: string;
}

export interface TaskCategory {
    id: string;
    user_id: string;
    name: string;
    color: string;
    icon?: string;
    position: number;
    created_at: string;
}

export interface Habit {
    id: string;
    user_id: string;
    category_id?: string;
    title: string;
    description?: string;
    frequency: 'daily' | 'weekly' | 'monthly';
    target_count: number;
    current_streak: number;
    best_streak: number;
    is_active: boolean;
    reminder_time?: string;
    created_at: string;
    updated_at: string;
}

export interface Milestone {
    id: string;
    goal_id: string;
    title: string;
    description?: string;
    target_value: number;
    completed: boolean;
    completed_at?: string;
    position: number;
    created_at: string;
}

export interface Goal {
    id: string;
    user_id: string;
    title: string;
    description?: string;
    category?: string;
    target_date?: string;
    current_value: number;
    target_value: number;
    unit?: string;
    progress_percentage: number;
    status: 'active' | 'completed' | 'archived';
    milestones?: Milestone[];
    created_at: string;
    updated_at: string;
}

export interface FocusSession {
    id: string;
    user_id: string;
    task_id?: string;
    session_type: 'pomodoro' | 'short_break' | 'long_break';
    planned_duration: number; // in minutes
    actual_duration: number; // in seconds
    start_time: string;
    end_time?: string;
    completed: boolean;
    interruptions: number;
    focus_score?: number;
    notes?: string;
    created_at: string;
}

export interface Trigger {
    id: string;
    user_id: string;
    title: string;
    description?: string;
    type: 'time' | 'location' | 'event';
    condition: string;
    action: string;
    is_active: boolean;
    created_at: string;
}
