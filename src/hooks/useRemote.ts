import { useEffect, useState } from 'react';

export function useRemote<T>(start: () => { abort(): void; unwrap(): Promise<T> }) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let active = true;
    setError('');
    const request = start();
    request.unwrap().then(
      (value) => { if (active) setData(value); },
      (reason) => { if (active) setError(typeof reason === 'string' ? reason : 'Запрос не выполнен.'); },
    );
    return () => { active = false; request.abort(); };
  }, [start, revision]);
  return { data, setData, error, setError, reload: () => setRevision((value) => value + 1) };
}
