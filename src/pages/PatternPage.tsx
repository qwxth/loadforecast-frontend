import { useCallback } from 'react';
import { Alert, Card } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import PatternMedia from '../components/PatternMedia';
import PatternAttributes from '../components/PatternAttributes';
import { useAppDispatch, useAppSelector } from '../store';
import { loadPattern } from '../store/patternThunks';
import { useRemote } from '../hooks/useRemote';

const tilesCrumb = { label: 'Плитка', to: '/load_patterns' };

function PatternDetails({ id }: { id: number }) {
  const dispatch = useAppDispatch();
  const username = useAppSelector((state) => state.auth.username);
  const start = useCallback(() => dispatch(loadPattern(id)), [dispatch, id, username]);
  const { data, error } = useRemote(start);
  const pattern = data?.data;
  return (
    <>
      <Breadcrumbs current={pattern?.pattern_name ?? 'Паттерн нагрузки'} ancestors={[tilesCrumb]} />
      {error && <Alert variant="danger">{error}</Alert>}
      {pattern === null && <p>Паттерн не найден</p>}
      {pattern && (
        <Card className="lf-card lf-details mx-auto w-100" style={{ maxWidth: '40rem' }}>
          <PatternMedia imageUrl={pattern.image_url} videoUrl={pattern.video_url} title={pattern.pattern_name} />
          <Card.Body>
            <Card.Title as="h1" className="h5">{pattern.pattern_name}</Card.Title>
            {data.source === 'mock' && <p className="text-muted">Учебные данные</p>}
            {pattern.description && <Card.Text>{pattern.description}</Card.Text>}
            <ul className="list-unstyled">
              <li>Код: {pattern.pattern_code}</li>
              <li>Применение: {pattern.use_case || '—'}</li>
              <li>RPS: {pattern.requests_per_second?.toLocaleString('ru-RU') ?? '—'}</li>
              <li>Пиковый коэффициент: {pattern.peak_multiplier ?? '—'}</li>
              <li>Длительность, ч: {pattern.duration_hours ?? '—'}</li>
              <li>Матожидание количества обращений: {pattern.expected_request_count?.toLocaleString('ru-RU') ?? '—'}</li>
              <li>СКО: {pattern.request_count_stddev?.toLocaleString('ru-RU') ?? '—'}</li>
              <li>Создан: {new Date(pattern.created_at).toLocaleDateString('ru-RU')}</li>
            </ul>
            <div className="d-flex flex-wrap gap-2">
              <Link to="/load_patterns" className="btn btn-dark lf-btn-pill rounded-pill">К плитке</Link>
              {data.source === 'api' && username && pattern.is_owner === 1 && (
                <Link to={`/load_patterns/${id}/edit`} className="btn btn-outline-dark lf-btn-pill rounded-pill">
                  Редактировать атрибуты
                </Link>
              )}
            </div>
            {data.source === 'api' && <PatternAttributes patternId={id} />}
          </Card.Body>
        </Card>
      )}
    </>
  );
}

export default function PatternPage() {
  const { id } = useParams();
  if (!id || !/^\d+$/.test(id) || !Number.isSafeInteger(Number(id))) return <p>Паттерн не найден</p>;
  return <PatternDetails key={id} id={Number(id)} />;
}
