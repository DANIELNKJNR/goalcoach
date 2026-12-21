import { Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import RequireAuth from './features/auth/RequireAuth';
import { useAuthListener } from './features/auth/useAuthListener';
import DataGate from './features/sync/DataGate';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import GoalsPage from './pages/GoalsPage';
import GoalDetailPage from './pages/GoalDetailPage';
import PlannerPage from './pages/PlannerPage';
import CoachPage from './pages/CoachPage';
import ProgressPage from './pages/ProgressPage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  useAuthListener();

  return (
    <Routes>
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/signup" element={<AuthPage mode="signup" />} />

      <Route element={<RequireAuth />}>
        <Route element={<DataGate />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/goals" element={<GoalsPage />} />
            <Route path="/goals/:goalId" element={<GoalDetailPage />} />
            <Route path="/planner" element={<PlannerPage />} />
            <Route path="/coach" element={<CoachPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}

export default App;