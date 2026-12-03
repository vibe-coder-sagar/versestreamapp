const GITHUB_RAW_BASE =
  'https://github.com/vibe-coder-sagar/versestreamapp/raw/main';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Redirect APK downloads to GitHub's Fastly CDN so Cloudflare's 25 MiB asset limit is bypassed
    if (url.pathname.startsWith('/downloads/') && url.pathname.endsWith('.apk')) {
      return Response.redirect(`${GITHUB_RAW_BASE}${url.pathname}`, 302);
    }

    // Serve all static assets (HTML, CSS, JS, images, update.json, sitemap.xml)
    const response = await env.ASSETS.fetch(request);

    // Clean URL fallback (/terms-of-use -> /terms-of-use.html)
    if (response.status === 404 && !url.pathname.includes('.')) {
      const cleanUrl = new URL(request.url);
      cleanUrl.pathname = `${url.pathname.replace(/\/$/, '')}.html`;
      const cleanResp = await env.ASSETS.fetch(new Request(cleanUrl, request));
      if (cleanResp.status !== 404) {
        return cleanResp;
      }
    }

    return response;
  },
};

