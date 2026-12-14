import { useCallback } from 'react';
import { Alert, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import PatternMedia from '../components/PatternMedia';
import { useAppDispatch, useAppSelector } from '../store';
import { loadFeed, toggleLike } from '../store/patternThunks';
import { useRemote } from '../hooks/useRemote';

export default function Feed() {
  const dispatch = useAppDispatch();
  const username = useAppSelector((state) => state.auth.username);
  const start = useCallback(() => dispatch(loadFeed(undefined)), [dispatch, username]);
  const { data, setData, error, setError } = useRemote(start);
  const pattern = data?.data;

  async function next() {
    if (!pattern) return;
    setError('');
    try { setData(await dispatch(loadFeed(pattern.id)).unwrap()); }
    catch (reason) { setError(String(reason)); }
  }

  async function like() {
    if (!pattern) return;
    setError('');
    try {
      const updated = await dispatch(toggleLike({ id: pattern.id, liked: Boolean(pattern.is_liked) })).unwrap();
      setData({ data: updated, source: 'api' });
    } catch (reason) { setError(String(reason)); }
  }

  return (
    <>
      <Breadcrumbs current="Лента" ancestors={[{ label: 'Плитка', to: '/load_patterns' }]} />
      {error && <Alert variant="danger">{error}</Alert>}
      {data?.source === 'mock' && <p className="text-muted text-center">Учебные данные</p>}
      {pattern && (
        <Card className="lf-card lf-feed mx-auto w-100" style={{ maxWidth: '32rem' }}>
          <PatternMedia imageUrl={pattern.image_url} videoUrl={pattern.video_url} title={pattern.pattern_name} />
          <Card.Body>
            <Card.Title as="h1" className="h5">{pattern.pattern_name}</Card.Title>
            <Card.Text>
              RPS: {pattern.requests_per_second?.toLocaleString('ru-RU') ?? '—'}<br />
              Матожидание количества обращений: {pattern.expected_request_count?.toLocaleString('ru-RU') ?? '—'}<br />
              СКО: {pattern.request_count_stddev?.toLocaleString('ru-RU') ?? '—'}<br />
              Лайков: {pattern.likes_count ?? 0}
            </Card.Text>
            <div className="d-flex flex-wrap gap-2">
              <Button variant="dark" className="lf-btn-pill rounded-pill" onClick={next}>Следующий</Button>
              <Link to={`/load_patterns/${pattern.id}`} className="btn btn-outline-dark rounded-pill">Подробнее</Link>
              {username && data.source === 'api' && (
                <Button variant="outline-dark" className="rounded-pill" aria-pressed={Boolean(pattern.is_liked)} onClick={like}>
                  {pattern.is_liked ? 'Убрать лайк' : 'Поставить лайк'}
                </Button>
              )}
            </div>
          </Card.Body>
        </Card>
      )}
      {pattern === null && <p>Нет опубликованных паттернов</p>}
    </>
  );
}
