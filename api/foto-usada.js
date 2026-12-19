/**
 * Avisa o Unsplash que uma foto foi usada para gerar uma imagem (o usuário
 * compartilhou a arte do versículo) — exigência das regras da API.
 * A chave fica só aqui, nas variáveis de ambiente da Vercel.
 *
 * GET /api/foto-usada?id=<id da foto>
 */
module.exports = async (req, res) => {
  const id = String(req.query.id ?? '');
  const chave = process.env.UNSPLASH_ACCESS_KEY;
  if (!/^[A-Za-z0-9_-]{6,32}$/.test(id) || !chave) {
    res.status(400).json({ ok: false });
    return;
  }
  try {
    const r = await fetch(`https://api.unsplash.com/photos/${id}/download`, {
      headers: { Authorization: `Client-ID ${chave}`, 'Accept-Version': 'v1' },
    });
    res.status(r.ok ? 204 : 502).end();
  } catch {
    res.status(502).end();
  }
};
