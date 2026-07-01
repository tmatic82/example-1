// The Worker runs on Cloudflare's edge. Because wrangler.jsonc sets
// `run_worker_first: ["/api/*"]`, this fetch handler is invoked for /api/*
// requests; everything else is served from the built React app (static assets).
export default {
  fetch(request) {
    const url = new URL(request.url)

    if (url.pathname.startsWith('/api/')) {
      return Response.json({
        name: 'Cloudflare',
      })
    }

    // Non-API requests never reach here in practice (assets handle them),
    // but return 404 to be explicit.
    return new Response(null, { status: 404 })
  },
} satisfies ExportedHandler<Env>
