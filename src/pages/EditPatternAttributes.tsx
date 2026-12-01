import { useCallback, useState, type FormEvent } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { PatternAttributeTable, usePatternAttributes } from '../components/PatternAttributes';
import { useRemote } from '../hooks/useRemote';
import { useAppDispatch } from '../store';
import { loadPattern, savePatternAttributes } from '../store/patternThunks';

function EditValues({ id }: { id: number }) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { data: attributes, error } = usePatternAttributes(id);
  const [values, setValues] = useState<Record<number, string>>({});
  const [saveError, setSaveError] = useState('');
  const detail = `/load_patterns/${id}`;

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const changes = (attributes ?? []).flatMap(({ attribute_id, value }) => {
      const edited = values[attribute_id];
      if (edited === undefined || edited.trim() === (value ?? '')) return [];
      return [{ attribute_id, value: edited.trim() || null }];
    });
    setSaveError('');
    try {
      if (changes.length) await dispatch(savePatternAttributes({ id, changes })).unwrap();
      navigate(detail);
    } catch (reason) {
      setSaveError(String(reason));
    }
  }

  return (
    <Form onSubmit={save}>
      {(error || saveError) && <Alert variant="danger">{error || saveError}</Alert>}
      {attributes && (
        <PatternAttributeTable
          attributes={attributes}
          edited={values}
          onChange={(attributeId, value) => setValues((previous) => ({ ...previous, [attributeId]: value }))}
        />
      )}
      {!attributes && !error && <p className="text-muted">Загрузка атрибутов…</p>}
      <div className="d-flex flex-wrap gap-2">
        <Button type="submit" variant="dark" disabled={!attributes?.length}>Сохранить</Button>
        <Link to={detail} className="btn btn-outline-dark">К карточке</Link>
      </div>
    </Form>
  );
}

function EditPattern({ id }: { id: number }) {
  const dispatch = useAppDispatch();
  const start = useCallback(() => dispatch(loadPattern(id)), [dispatch, id]);
  const { data, error } = useRemote(start);
  const pattern = data?.data;
  return (
    <section className="mx-auto" style={{ maxWidth: '40rem' }}>
      <Breadcrumbs current="Редактирование" ancestors={[{ label: 'Плитка', to: '/load_patterns' }]} />
      <h1 className="h2">Редактирование паттерна</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      {!data && !error && <p>Загрузка…</p>}
      {data && !pattern && <p>Паттерн не найден.</p>}
      {pattern && (pattern.is_owner ? (
        <><p>{pattern.pattern_name}</p><EditValues id={id} /></>
      ) : <Alert variant="warning">Редактировать паттерн может только его создатель.</Alert>)}
    </section>
  );
}

export default function EditPatternAttributes() {
  const { id } = useParams();
  if (!id || !/^\d+$/.test(id) || !Number.isSafeInteger(Number(id))) return <p>Паттерн не найден.</p>;
  return <EditPattern key={id} id={Number(id)} />;
}
