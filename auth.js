const router = require('express').Router()
const jwt = require('jsonwebtoken')
const limit = require('express-rate-limit')({ windowMs: 15 * 60000, limit: 10 })
router.post('/login', limit, (req, res) => {
  const { usuario, senha } = req.body
  if (usuario !== process.env.ADMIN_USER || senha !== process.env.ADMIN_PASSWORD) return res.status(401).json({ erro: 'Usuário ou senha incorretos.' })
  res.json({ token: jwt.sign({ usuario }, process.env.JWT_SECRET, { expiresIn: '8h' }) })
})
module.exports = router
