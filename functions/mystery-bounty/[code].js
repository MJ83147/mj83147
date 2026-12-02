// Short replay links: systoned.cc/mystery-bounty/<code> opens the bounty
// replay. <code> is a table id (day1-t3, rebuy-t1, day2-t2, final, money) or a
// saved practice replay (p-k7m2q). Anything else goes on to the static pages.
const CODE = /^((day1|rebuy|day2)-t\d{1,3}|final|money|p-[a-z0-9]{5})$/;

export async function onRequest(context) {
  const { request, env, params, next } = context;
  const code = String(params.code || '').toLowerCase();
  if (request.method !== 'GET' && request.method !== 'HEAD') return next();
  if (!CODE.test(code)) return next();
  const page = await env.ASSETS.fetch(new URL('/mystery-bounty/bounty-animation', request.url));
  const headers = new Headers(page.headers);
  headers.set('Content-Type', 'text/html; charset=utf-8');
  return new Response(page.body, { status: page.status, headers });
}
