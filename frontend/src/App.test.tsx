// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';

import App from './App';
import { STATUS_MESSAGES } from './serverStatus';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('reports an online server', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }));

  render(<App />);

  expect(await screen.findByText(STATUS_MESSAGES.online)).toBeTruthy();
});

it('reports an unreachable server without crashing', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network down')));

  render(<App />);

  expect(await screen.findByText(STATUS_MESSAGES.offline)).toBeTruthy();
});
