import { Alert, Form, Table } from 'react-bootstrap';
import { useCallback, useState } from 'react';
import type { PatternAttributeChange, PatternAttributeResponse } from '../api/generated/Api';
import { useRemote } from '../hooks/useRemote';
import { useAppDispatch } from '../store';
import { loadAttributeDefinitions, loadPatternAttributes } from '../store/patternThunks';

function usePatternAttributes(patternId: number | null) {
  const dispatch = useAppDispatch();
  const start = useCallback(() => patternId === null
    ? dispatch(loadAttributeDefinitions())
    : dispatch(loadPatternAttributes(patternId)), [dispatch, patternId]);
  return useRemote(start);
}

export function usePatternAttributeFields(patternId: number | null) {
  const { data: attributes, setData, error } = usePatternAttributes(patternId);
  const [edited, setEdited] = useState<Record<number, string>>({});
  const changes: PatternAttributeChange[] = (attributes ?? []).flatMap(({ attribute_id, value }) => {
    const next = edited[attribute_id]?.trim();
    if (next === undefined || next === (value ?? '')) return [];
    return [{ attribute_id, value: next || null }];
  });
  function onChange(attributeId: number, value: string) {
    setEdited((previous) => ({ ...previous, [attributeId]: value }));
  }

  function acceptSaved(saved: PatternAttributeResponse[]) {
    setData(saved);
    setEdited({});
  }

  return {
    attributes,
    error,
    editor: { edited, onChange },
    changes,
    acceptSaved,
  };
}

interface PatternAttributeTableProps {
  attributes: PatternAttributeResponse[];
  editor?: ReturnType<typeof usePatternAttributeFields>['editor'];
  disabled?: boolean;
}

export function PatternAttributeTable({ attributes, editor, disabled }: PatternAttributeTableProps) {
  return (
    <>
      <h2 className="h6 mt-4">Дополнительные атрибуты</h2>
      {attributes.length > 0 ? (
        <Table bordered size="sm">
          <thead><tr><th scope="col">Атрибут</th><th scope="col">Значение</th></tr></thead>
          <tbody>
            {attributes.map(({ attribute_id, name, value }) => (
              <tr key={attribute_id}>
                <th scope="row" className="text-break">{name}</th>
                <td className="text-break">
                  {editor ? (
                    <Form.Control
                      aria-label={name}
                      maxLength={500}
                      disabled={disabled}
                      value={editor.edited[attribute_id] ?? value ?? ''}
                      onChange={(event) => editor.onChange(attribute_id, event.currentTarget.value)}
                    />
                  ) : value ?? '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : <p className="text-muted">Атрибуты пока не добавлены.</p>}
    </>
  );
}

export default function PatternAttributes({ patternId }: { patternId: number }) {
  const { data, error } = usePatternAttributes(patternId);
  if (error) return <Alert variant="warning">{error}</Alert>;
  if (!data) return <p className="text-muted">Загрузка атрибутов…</p>;
  return <PatternAttributeTable attributes={data} />;
}
