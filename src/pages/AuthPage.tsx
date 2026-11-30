import { useState, type FormEvent } from 'react';
import { Alert, Button, Col, Form } from 'react-bootstrap';
import { Navigate, useNavigate } from 'react-router-dom';
import { accountApi, apiError } from '../api/client';
import Breadcrumbs from '../components/Breadcrumbs';
import { setAuthBusy, signedIn, useAppDispatch, useAppSelector } from '../store';

export default function AuthPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { username, busy } = useAppSelector((state) => state.auth);
  const [registration, setRegistration] = useState(false);
  const [error, setError] = useState('');
  if (username) return <Navigate to="/load_patterns" replace />;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = { username: String(form.get('username')).trim(), password: String(form.get('password')) };
    setError('');
    dispatch(setAuthBusy(true));
    try {
      if (registration) await accountApi.post('/api/users/register', { ...values, email: form.get('email') });
      await accountApi.post('/api/users/login', values);
      dispatch(signedIn(values.username));
      navigate('/load_patterns', { replace: true });
    } catch (reason) { setError(apiError(reason)); }
    finally { dispatch(setAuthBusy(false)); }
  }

  return (
    <Col lg={6} className="mx-auto">
      <Breadcrumbs current={registration ? 'Регистрация' : 'Вход'} />
      <h1 className="h2">{registration ? 'Регистрация' : 'Вход'}</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={submit}>
        <fieldset disabled={busy}>
          <Form.Group controlId="auth-user" className="mb-3">
            <Form.Label>Имя пользователя</Form.Label>
            <Form.Control name="username" autoComplete="username" required minLength={3} maxLength={50} />
          </Form.Group>
          {registration && <Form.Group controlId="auth-email" className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" name="email" autoComplete="email" required />
          </Form.Group>}
          <Form.Group controlId="auth-password" className="mb-3">
            <Form.Label>Пароль</Form.Label>
            <Form.Control type="password" name="password" autoComplete={registration ? 'new-password' : 'current-password'} required minLength={registration ? 6 : undefined} />
          </Form.Group>
          <div className="d-flex flex-wrap gap-2">
            <Button type="submit" variant="dark">{registration ? 'Зарегистрироваться' : 'Войти'}</Button>
            <Button type="button" variant="outline-dark" onClick={() => { setRegistration(!registration); setError(''); }}>
              {registration ? 'Уже есть аккаунт' : 'Создать аккаунт'}
            </Button>
          </div>
        </fieldset>
      </Form>
    </Col>
  );
}
