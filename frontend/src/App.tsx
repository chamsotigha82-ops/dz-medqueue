import { useEffect, useState } from 'react';

import { STATUS_MESSAGES, type ServerStatus } from './serverStatus';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000';
const SLOW_AFTER_MS = 3000;

export default function App() {
  const [status, setStatus] = useState<ServerStatus>('checking');

  useEffect(() => {
    let active = true;
    const slowTimer = setTimeout(() => setStatus('waking'), SLOW_AFTER_MS);

    fetch(`${API_URL}/health`)
      .then((response) => {
        if (active) setStatus(response.ok ? 'online' : 'offline');
      })
      .catch(() => {
        if (active) setStatus('offline');
      })
      .finally(() => clearTimeout(slowTimer));

    return () => {
      active = false;
      clearTimeout(slowTimer);
    };
  }, []);

  return (
    <main className="mx-auto max-w-md p-6 text-center">
      <h1 className="text-2xl font-bold">DZ-MedQueue</h1>
      <p role="status" className="mt-4 text-slate-600">
        {STATUS_MESSAGES[status]}
      </p>
    </main>
  );
}
