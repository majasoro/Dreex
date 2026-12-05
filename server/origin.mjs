// admite exclusivamente loopback y el reenvío HTTPS exacto del Codespace configurado.
const localhost = /^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?$/i;

export function codespaceOrigin(env = process.env) {
  if (!env.CODESPACE_NAME && !env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN) return null;
  if (!/^[a-z0-9][a-z0-9-]{0,99}$/i.test(env.CODESPACE_NAME ?? '') ||
      env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN !== 'app.github.dev' ||
      Number(env.PORT ?? 8000) !== 8000) {
    throw new Error('Configuración de reenvío de Codespaces no válida.');
  }
  return new URL('https://' + env.CODESPACE_NAME + '-8000.app.github.dev').origin;
}

export function requestOrigin(headers, publicOrigin) {
  const local = typeof headers.host === 'string' && localhost.test(headers.host);
  if (publicOrigin) {
    const host = new URL(publicOrigin).host;
    if (headers.host === host || (local && headers['x-forwarded-host'] === host &&
        headers['x-forwarded-proto'] === 'https')) return publicOrigin;
  }
  return local ? 'http://' + headers.host : null;
}
