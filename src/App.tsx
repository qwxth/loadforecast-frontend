import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import BottomNav from './components/BottomNav';
import RequestOverlay from './components/RequestOverlay';
import { useAppSelector } from './store';
import { mockOnly } from './api/client';
import Feed from './pages/Feed';
import PatternPage from './pages/PatternPage';
import Tiles from './pages/Tiles';
import AuthPage from './pages/AuthPage';
import AddPattern from './pages/AddPattern';
import EditPatternAttributes from './pages/EditPatternAttributes';

export default function App() {
  const username = useAppSelector((state) => state.auth.username);
  const Router = mockOnly ? HashRouter : BrowserRouter;
  return (
    <Router>
      <Container className="py-4">
        <Routes>
          <Route path="/" element={<Navigate to="/load_patterns/feed" replace />} />
          <Route path="/load_patterns" element={<Tiles />} />
          <Route path="/load_patterns/feed" element={<Feed />} />
          <Route path="/load_patterns/new" element={username ? <AddPattern /> : <Navigate to="/login" replace />} />
          <Route path="/load_patterns/:id" element={<PatternPage />} />
          <Route path="/load_patterns/:id/edit" element={username && !mockOnly ? <EditPatternAttributes /> : <Navigate to="/login" replace />} />
          <Route path="/login" element={mockOnly ? <Navigate to="/load_patterns/feed" replace /> : <AuthPage />} />
          <Route path="*" element={<Navigate to="/load_patterns/feed" replace />} />
        </Routes>
      </Container>
      <BottomNav />
      <RequestOverlay />
    </Router>
  );
}
