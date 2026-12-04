// Redirect the bare domain to www, and serve the static files otherwise
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "omusing.net") {
      url.hostname = "www.omusing.net";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
