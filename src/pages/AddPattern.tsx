import { useCallback, useState, type FormEvent } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import PatternMedia from '../components/PatternMedia';
import { useRemote } from '../hooks/useRemote';
import { useAppDispatch } from '../store';
import { createDraft, deletePattern, loadDraft, publishDraft } from '../store/patternThunks';

const numberFields = [
  ['requests_per_second', 'Запросов в секунду (RPS)'],
  ['peak_multiplier', 'Пиковый коэффициент'],
  ['duration_hours', 'Длительность, ч'],
  ['base_cpu_cores', 'Ядра процессора (необязательно)'],
  ['base_ram_gb', 'Память, ГБ (необязательно)'],
] as const;

export default function AddPattern() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const start = useCallback(() => dispatch(loadDraft()), [dispatch]);
  const { data: draft, setData: setDraft, error: loadError } = useRemote(start);
  const [error, setError] = useState('');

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
        description: String(form.get('description')).trim(),
        use_case: String(form.get('use_case')).trim(),
        base_cpu_cores: optionalNumber('base_cpu_cores'),
        base_ram_gb: optionalNumber('base_ram_gb'),
      } })).unwrap();
      navigate(`/load_patterns/${created.id}`);
    } catch (reason) { setError(String(reason)); }
  }

  async function discard() {
    if (!draft || !window.confirm('Удалить черновик?')) return;
    try { await dispatch(deletePattern(draft.id)).unwrap(); setDraft(null); setError(''); }
    catch (reason) { setError(String(reason)); }
  }

  return (
    <section className="mx-auto" style={{ maxWidth: '44rem' }}>
      <Breadcrumbs current="Добавление" />
      <h1 className="h2">Добавление паттерна нагрузки</h1>
      {(error || loadError) && <Alert variant="danger">{error || loadError}</Alert>}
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
          <Button type="submit" variant="dark">Далее</Button>
        </Form>
      )}
      {draft && (
        <>
          <h2 className="h5">Черновик «{draft.pattern_name}»</h2>
          <PatternMedia imageUrl={draft.image_url} videoUrl={draft.video_url} title={draft.pattern_name} />
          <Form className="mt-3" onSubmit={publish} key={draft.id}>
            {numberFields.map(([key, label], index) => (
              <Form.Group className="mb-3" key={key} controlId={key}>
                <Form.Label>{label}</Form.Label>
                <Form.Control name={key} type="number" min={key === 'peak_multiplier' ? '0.01' : '1'}
                  step={key === 'peak_multiplier' ? 'any' : '1'} required={index < 3} defaultValue={draft[key] ?? ''} />
              </Form.Group>
            ))}
            <Form.Group className="mb-3" controlId="draft-description"><Form.Label>Описание (необязательно)</Form.Label>
              <Form.Control name="description" as="textarea" defaultValue={draft.description ?? ''} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="draft-use-case"><Form.Label>Применение (необязательно)</Form.Label>
              <Form.Control name="use_case" maxLength={200} defaultValue={draft.use_case ?? ''} />
            </Form.Group>
            <div className="d-flex flex-wrap gap-2">
              <Button type="submit" variant="dark">Опубликовать</Button>
              <Button type="button" variant="outline-danger" onClick={discard}>Удалить черновик</Button>
            </div>
          </Form>
        </>
      )}
    </section>
  );
}
