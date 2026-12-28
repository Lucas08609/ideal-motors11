const router = require('express').Router()
const fs = require('fs/promises')
const db = require('../db'), auth = require('../auth')
const wrap = f => (req, res, next) => f(req, res).catch(next)
router.get('/', wrap(async (req, res) => res.json(await db.veiculo.findMany({ where: { ativo: true }, orderBy: [{ marca: 'asc' }, { modelo: 'asc' }] }))))
router.get('/:id', wrap(async (req, res) => {
  const v = await db.veiculo.findFirst({ where: { id: +req.params.id, ativo: true } })
  v ? res.json(v) : res.status(404).json({ erro: 'Moto não encontrada.' })
}))
const limpar = b => ({ marca: String(b.marca), modelo: String(b.modelo), ano: +b.ano, km: b.km === '' || b.km == null ? null : +b.km,
  cambio: String(b.cambio), combustivel: String(b.combustivel), cor: String(b.cor), preco: +b.preco,
  destaques: String(b.destaques || '').split(';').map(s => s.trim()).filter(Boolean) })
router.post('/', auth, wrap(async (req, res) => res.status(201).json(await db.veiculo.create({ data: limpar(req.body) }))))
router.put('/:id/foto', auth, wrap(async (req, res) => {
  const m = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(req.body.imagem || '')
  if (!m) return res.status(400).json({ erro: 'Envie uma foto JPG, PNG ou WEBP.' })
  const id = +req.params.id, nome = `fotos/${id}-${Date.now()}.${m[1]}`
  await fs.writeFile('public/' + nome, Buffer.from(m[2], 'base64'))
  res.json(await db.veiculo.update({ where: { id }, data: { foto: '/' + nome } }))
}))
router.delete('/:id', auth, wrap(async (req, res) => { await db.veiculo.update({ where: { id: +req.params.id }, data: { ativo: false } }); res.sendStatus(204) }))
module.exports = router
