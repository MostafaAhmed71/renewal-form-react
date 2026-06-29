import { BrowserRouter, HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import TeacherForm from './pages/TeacherForm';
import OwnerMo from './pages/OwnerMo';

const Router = import.meta.env.VITE_USE_HASH_ROUTER === 'true' ? HashRouter : BrowserRouter;

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TeacherForm />} />
        <Route path="/mo" element={<OwnerMo />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
