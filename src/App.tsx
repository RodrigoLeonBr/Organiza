import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { Projects } from './pages/Projects';
import { Habits } from './pages/Habits';
import { Goals } from './pages/Goals';
import { Focus } from './pages/Focus';
import { ExpertAI } from './pages/ExpertAI';
import { Triggers } from './pages/Triggers';
import { Settings } from './pages/Settings';
import { Metrics } from './pages/Metrics';
import { Analytics } from './pages/Analytics';
import { Accountability } from './pages/Accountability';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ForgotPassword } from './pages/ForgotPassword';
import { ResetPassword } from './pages/ResetPassword';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* Protected routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="behaviors" element={<Habits />} />
          <Route path="expert" element={<ExpertAI />} />
          <Route path="triggers" element={<Triggers />} />
          <Route path="projects" element={<Projects />} />
          <Route path="metrics" element={<Metrics />} />
          <Route path="goals" element={<Goals />} />
          <Route path="focus" element={<Focus />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="accountability" element={<Accountability />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
