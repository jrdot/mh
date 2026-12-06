import { Hono } from 'hono';

type Bindings = {
  NOTION_CLIENT_ID: string;
  NOTION_CLIENT_SECRET: string;
  ALLOWED_ORIGIN: string;
};

const app = new Hono<{ Bindings: Bindings }>();

app.get('/health', (c) => c.json({ ok: true }));

// /notion/token, /notion/refresh 는 S4-2 단계에서 구현함

export default app;
