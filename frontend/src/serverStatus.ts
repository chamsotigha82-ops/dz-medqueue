export type ServerStatus = 'checking' | 'waking' | 'online' | 'offline';

export const STATUS_MESSAGES: Record<ServerStatus, string> = {
  checking: 'Connecting to the server…',
  waking: 'The server is waking up. This can take about a minute.',
  online: 'Server online.',
  offline: 'The server cannot be reached. Please try again later.',
};
