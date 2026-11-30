import { useCallback } from 'react';
import { Alert, Col, Row } from 'react-bootstrap';
import Breadcrumbs from '../components/Breadcrumbs';
import PatternCard from '../components/PatternCard';
import PatternFilter from '../components/PatternFilter';
import { applyFilter, editFilter, resetFilter, useAppDispatch, useAppSelector } from '../store';
import { deletePattern, loadPatterns } from '../store/patternThunks';
import { useRemote } from '../hooks/useRemote';

export default function Tiles() {
  const dispatch = useAppDispatch();
  const { draft, applied } = useAppSelector((state) => state.filter);
  const username = useAppSelector((state) => state.auth.username);
  const start = useCallback(() => dispatch(loadPatterns(applied)), [dispatch, applied, username]);
  const { data, error, setError, reload } = useRemote(start);

  async function remove(id: number) {
    if (!window.confirm('Удалить этот паттерн?')) return;
    try { await dispatch(deletePattern(id)).unwrap(); reload(); }
    catch (reason) { setError(String(reason)); }
  }

  return (
    <>
      <Breadcrumbs current="Плитка" />
      <h1 className="h2 mb-3">Плитка паттернов нагрузки</h1>
      <PatternFilter
        values={draft} onChange={(value) => dispatch(editFilter(value))}
        onApply={() => dispatch(applyFilter())} onReset={() => dispatch(resetFilter())}
      />
      {error && <Alert variant="danger">{error}</Alert>}
      {data?.source === 'mock' && <p className="text-muted">Учебные данные</p>}
      {data?.data.length === 0 && <p>Ничего не найдено</p>}
      <Row xs={1} sm={2} lg={3} xl={4} className="g-4 lf-tiles">
        {data?.data.map((pattern) => (
          <Col key={pattern.id}>
            <PatternCard pattern={pattern} onDelete={username && pattern.is_owner ? () => void remove(pattern.id) : undefined} />
          </Col>
        ))}
      </Row>
    </>
  );
}
