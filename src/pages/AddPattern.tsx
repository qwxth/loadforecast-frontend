import { useCallback, useState, type FormEvent } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { PatternAttributeTable, usePatternAttributeFields } from '../components/PatternAttributes';
import PatternMedia from '../components/PatternMedia';
import { useRemote } from '../hooks/useRemote';
import { useAppDispatch } from '../store';
import { createDraft, deletePattern, loadDraft, publishDraft, savePatternAttributes } from '../store/patternThunks';
import type { LoadPattern } from '../types';

const numberFields = [
  ['requests_per_second', 'Запросов в секунду (RPS)'],
  ['peak_multiplier', 'Пиковый коэффициент'],
  ['duration_hours', 'Длительность, ч'],
  ['request_count_stddev', 'СКО количества обращений'],
  ['base_cpu_cores', 'Ядра процессора (необязательно)'],
  ['base_ram_gb', 'Память, ГБ (необязательно)'],
] as const;

function PatternDraftForm({ draft, setDraft }: { draft: LoadPattern | null; setDraft: (value: LoadPattern | null) => void }) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [savingAttributes, setSavingAttributes] = useState(false);
  const { attributes, error: attributesError, editor, changes, acceptSaved } =
    usePatternAttributeFields(draft?.id ?? null);

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const image = form.get('image');
    const video = form.get('video');
    const name = String(form.get('pattern_name')).trim();
    if (!name) { setError('Введите название паттерна.'); return; }
    setError('');
    try {
      setDraft(await dispatch(createDraft({
        pattern_name: name,
        image: image instanceof File && image.size ? image : undefined,
        video: video instanceof File && video.size ? video : undefined,
        attributes: changes,
      })).unwrap());
    } catch (reason) { setError(String(reason)); }
  }

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    const form = new FormData(event.currentTarget);
    const optionalNumber = (key: string) => form.get(key) ? Number(form.get(key)) : null;
    setError('');
    try {
      const created = await dispatch(publishDraft({ id: draft.id, body: {
        requests_per_second: Number(form.get('requests_per_second')),
        peak_multiplier: Number(form.get('peak_multiplier')),
        duration_hours: Number(form.get('duration_hours')),
        request_count_stddev: Number(form.get('request_count_stddev')),
        description: String(form.get('description')).trim(),
        use_case: String(form.get('use_case')).trim(),
        base_cpu_cores: optionalNumber('base_cpu_cores'),
        base_ram_gb: optionalNumber('base_ram_gb'),
        attributes: changes,
      } })).unwrap();
      navigate(`/load_patterns/${created.id}`);
    } catch (reason) { setError(String(reason)); }
  }

  async function saveAttributes() {
    if (!draft || changes.length === 0) return;
    setSavingAttributes(true);
    setError('');
    try {
      acceptSaved(await dispatch(savePatternAttributes({ id: draft.id, changes })).unwrap());
    } catch (reason) {
      setError(String(reason));
    } finally {
      setSavingAttributes(false);
    }
  }

  async function discard() {
    if (!draft || !window.confirm('Удалить черновик?')) return;
    try { await dispatch(deletePattern(draft.id)).unwrap(); setDraft(null); setError(''); }
    catch (reason) { setError(String(reason)); }
  }

  const attributeFields = (
    <>
      {attributesError && <Alert variant="warning">{attributesError}</Alert>}
      {attributes && (
        <PatternAttributeTable
          attributes={attributes}
          editor={editor}
          disabled={savingAttributes}
        />
      )}
      {!attributes && !attributesError && <p className="text-muted">Загрузка атрибутов…</p>}
    </>
  );

  return (
    <>
      {error && <Alert variant="danger">{error}</Alert>}
      {draft === null && (
        <Form onSubmit={create}>
          <Form.Group className="mb-3" controlId="draft-name"><Form.Label>Название</Form.Label>
            <Form.Control name="pattern_name" required maxLength={100} />
          </Form.Group>
          <Form.Group className="mb-3" controlId="draft-image"><Form.Label>Изображение (необязательно)</Form.Label>
            <Form.Control name="image" type="file" accept="image/*" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="draft-video"><Form.Label>Видео (необязательно)</Form.Label>
            <Form.Control name="video" type="file" accept="video/*" />
          </Form.Group>
          {attributeFields}
          <Button type="submit" variant="dark">Далее</Button>
        </Form>
      )}
      {draft && (
        <>
          <h2 className="h5">Черновик «{draft.pattern_name}»</h2>
          <PatternMedia imageUrl={draft.image_url} videoUrl={draft.video_url} title={draft.pattern_name} />
          <Form className="mt-3" onSubmit={publish}>
            {numberFields.map(([key, label], index) => (
              <Form.Group className="mb-3" key={key} controlId={key}>
                <Form.Label>{label}</Form.Label>
                <Form.Control name={key} type="number"
                  min={key === 'request_count_stddev' ? '0' : key === 'peak_multiplier' ? '0.01' : '1'}
                  step={key === 'peak_multiplier' || key === 'request_count_stddev' ? 'any' : '1'}
                  required={index < 4} defaultValue={draft[key] ?? ''} />
              </Form.Group>
            ))}
            <Form.Group className="mb-3" controlId="draft-description"><Form.Label>Описание (необязательно)</Form.Label>
              <Form.Control name="description" as="textarea" defaultValue={draft.description ?? ''} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="draft-use-case"><Form.Label>Применение (необязательно)</Form.Label>
              <Form.Control name="use_case" maxLength={200} defaultValue={draft.use_case ?? ''} />
            </Form.Group>
            {attributeFields}
            <div className="d-flex flex-wrap gap-2">
              <Button type="submit" variant="dark" disabled={savingAttributes}>Опубликовать</Button>
              {attributes && attributes.length > 0 && (
                <Button type="button" variant="outline-dark" disabled={savingAttributes || changes.length === 0} onClick={saveAttributes}>
                  Сохранить атрибуты
                </Button>
              )}
              <Button type="button" variant="outline-danger" disabled={savingAttributes} onClick={discard}>Удалить черновик</Button>
            </div>
          </Form>
        </>
      )}
    </>
  );
}

export default function AddPattern() {
  const dispatch = useAppDispatch();
  const start = useCallback(() => dispatch(loadDraft()), [dispatch]);
  const { data: draft, setData: setDraft, error } = useRemote(start);

  return (
    <section className="mx-auto" style={{ maxWidth: '44rem' }}>
      <Breadcrumbs current="Добавление" />
      <h1 className="h2">Добавление паттерна нагрузки</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      {!error && draft === undefined && <p>Загрузка…</p>}
      {draft !== undefined && <PatternDraftForm key={draft?.id ?? 'new'} draft={draft} setDraft={setDraft} />}
    </section>
  );
}
