import { useState } from 'react';
import { Alert, Container, Nav, Navbar } from 'react-bootstrap';
import { NavLink, useNavigate } from 'react-router-dom';
import { accountApi, apiError, mockOnly } from '../api/client';
import { setAuthBusy, signedOut, useAppDispatch, useAppSelector } from '../store';

export default function BottomNav() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const username = useAppSelector((state) => state.auth.username);
  const [error, setError] = useState('');

  async function logout() {
    setError('');
    dispatch(setAuthBusy(true));
    try {
      await accountApi.post('/api/users/logout');
      dispatch(signedOut());
      navigate('/load_patterns/feed');
    } catch (reason) { setError(apiError(reason)); }
    finally { dispatch(setAuthBusy(false)); }
  }

  return (
    <Navbar fixed="bottom" bg="white" className="border-top lf-navigation">
      <Container className="d-block">
        {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
        <Nav className="w-100 justify-content-around flex-row flex-wrap">
          <Nav.Link as={NavLink} to="/load_patterns/feed">Лента</Nav.Link>
          {username ? <Nav.Link as={NavLink} to="/load_patterns/new">Добавление</Nav.Link> : <Nav.Link disabled>Добавление</Nav.Link>}
          <Nav.Link as={NavLink} to="/load_patterns" end>Плитка</Nav.Link>
          {username ? <Nav.Link as="button" className="bg-transparent border-0" onClick={logout}>Выход</Nav.Link>
            : mockOnly ? <Nav.Link disabled>Вход</Nav.Link> : <Nav.Link as={NavLink} to="/login">Вход</Nav.Link>}
        </Nav>
      </Container>
    </Navbar>
  );
}
