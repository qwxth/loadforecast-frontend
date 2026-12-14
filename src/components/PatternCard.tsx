import { Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import type { LoadPattern } from '../types';
import PatternMedia from './PatternMedia';

interface PatternCardProps {
  pattern: LoadPattern;
  onDelete?: () => void;
}

export default function PatternCard({ pattern, onDelete }: PatternCardProps) {
  return (
    <Card className="lf-card h-100">
      <PatternMedia
        imageUrl={pattern.image_url}
        videoUrl={pattern.video_url}
        title={pattern.pattern_name}
        showVideo={false}
        height={160}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title as="h2" className="h5">{pattern.pattern_name}</Card.Title>
        <Card.Text>
          RPS: {pattern.requests_per_second?.toLocaleString('ru-RU') ?? '—'}
          <br />
          Матожидание количества обращений: {pattern.expected_request_count?.toLocaleString('ru-RU') ?? '—'}
          <br />
          СКО: {pattern.request_count_stddev?.toLocaleString('ru-RU') ?? '—'}
        </Card.Text>
        <Link
          to={`/load_patterns/${pattern.id}`}
          className="btn btn-dark lf-btn-pill rounded-pill mt-auto align-self-start"
        >
          Подробнее
        </Link>
        {onDelete && <Button variant="outline-danger" className="mt-2 align-self-start" onClick={onDelete}>Удалить</Button>}
      </Card.Body>
    </Card>
  );
}
