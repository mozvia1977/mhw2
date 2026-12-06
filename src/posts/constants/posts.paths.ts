// Базовый путь модуля блогов (задаётся при подключении роутера в setup-app).
export const POSTS_PATH = '/api/posts';

// Относительные под-маршруты внутри роутера блогов — чтобы не хардкодить строки.
export const POSTS_ROUTES = {
  ROOT: '',
  BY_ID: '/:id',
} as const;