const router = require('express').Router()
const db = require('../db'), auth = require('../auth')
const limit = require('express-rate-limit')({ windowMs: 15 * 60000, limit: 10 })
const wrap = f => (req, res, next) => f(req, res).catch(next)
router.post('/', limit, wrap(async (req, res) => {
  const { nome, telefone, mensagem, ids } = req.body
  const motos = await db.veiculo.findMany({ where: { id: { in: (ids || []).map(Number) }, ativo: true } })
  if (!nome || !telefone || !motos.length) return res.status(400).json({ erro: 'Informe nome, telefone e escolha uma moto.' })
  const lead = await db.lead.create({ data: { nome: String(nome).slice(0, 80), telefone: String(telefone).slice(0, 20), mensagem: String(mensagem || '').slice(0, 500),
    total: motos.reduce((s, m) => s + m.preco, 0), veiculos: { connect: motos.map(m => ({ id: m.id })) } } })
  res.status(201).json({ link: '/proposta.html?c=' + lead.token })
}))
router.get('/proposta/:token', wrap(async (req, res) => {
  const l = await db.lead.findUnique({ where: { token: req.params.token }, include: { veiculos: true } })
  if (!l) return res.sendStatus(404)
  res.json({ numero: l.id, total: l.total, motos: l.veiculos.map(v => `${v.marca} ${v.modelo} ${v.ano}`), pix: 'SIMULACAO-SEM-VALOR-' + l.token })
}))
router.get('/', auth, wrap(async (req, res) => res.json(await db.lead.findMany({ include: { veiculos: true }, orderBy: { criadoEm: 'desc' } }))))
router.patch('/:id', auth, wrap(async (req, res) => {
  if (!['NOVO', 'RESPONDIDO', 'FECHADO'].includes(req.body.status)) return res.sendStatus(400)
  res.json(await db.lead.update({ where: { id: +req.params.id }, data: { status: req.body.status } }))
}))
module.exports = router
