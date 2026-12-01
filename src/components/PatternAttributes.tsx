import { Alert, Form, Table } from 'react-bootstrap';
import { useCallback } from 'react';
import type { PatternAttributeResponse } from '../api/generated/Api';
import { useRemote } from '../hooks/useRemote';
import { useAppDispatch } from '../store';
import { loadPatternAttributes } from '../store/patternThunks';

export function usePatternAttributes(patternId: number) {
  const dispatch = useAppDispatch();
  const start = useCallback(() => dispatch(loadPatternAttributes(patternId)), [dispatch, patternId]);
  return useRemote(start);
}

interface PatternAttributeTableProps {
  attributes: PatternAttributeResponse[];
  edited?: Record<number, string>;
  onChange?: (attributeId: number, value: string) => void;
}

export function PatternAttributeTable({ attributes, edited, onChange }: PatternAttributeTableProps) {
  return (
    <>
      <h2 className="h6 mt-4">Дополнительные атрибуты</h2>
      {attributes.length === 0 ? <p className="text-muted">Атрибуты пока не добавлены.</p> : (
        <Table bordered size="sm">
          <thead><tr><th scope="col">Атрибут</th><th scope="col">Значение</th></tr></thead>
          <tbody>
            {attributes.map(({ attribute_id, name, value }) => (
              <tr key={attribute_id}>
                <th scope="row" className="text-break">{name}</th>
                <td className="text-break">
                  {onChange ? (
                    <Form.Control
                      aria-label={name}
                      maxLength={500}
                      value={edited?.[attribute_id] ?? value ?? ''}
                      onChange={(event) => onChange(attribute_id, event.currentTarget.value)}
                    />
                  ) : value ?? '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
}

export default function PatternAttributes({ patternId }: { patternId: number }) {
  const { data, error } = usePatternAttributes(patternId);
  if (error) return <Alert variant="warning">{error}</Alert>;
  if (!data) return <p className="text-muted">Загрузка атрибутов…</p>;
  return <PatternAttributeTable attributes={data} />;
}
