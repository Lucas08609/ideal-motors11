tailwind.config = { theme: { extend: { colors: { ideal: '#c8202c', carvao: '#141113' }, fontFamily: { titulo: ['"Saira Condensed"', 'sans-serif'], sans: ['Barlow', 'sans-serif'] } } } }
const $ = s => document.querySelector(s)
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)
const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const km = v => v.km == null ? 'Km sob consulta' : v.km.toLocaleString('pt-BR') + ' km'
const api = async (url, opt = {}) => {
  const r = await fetch('/api/' + url, { ...opt, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + sessionStorage.token } })
  const d = r.status === 204 ? null : await r.json().catch(() => null)
  if (!r.ok) throw new Error(d?.erro || 'Algo deu errado.')
  return d
}
const zap = async texto => `https://wa.me/${(await api('config')).whatsapp}?text=${encodeURIComponent(texto)}`
const foto = v => v.foto ? `<img src="${esc(v.foto)}" alt="${esc(v.modelo)}" loading="lazy" class="w-full aspect-[4/3] object-cover">` : '<div class="aspect-[4/3] bg-neutral-200 grid place-items-center text-neutral-500">Foto em breve</div>'
const carrinho = () => JSON.parse(localStorage.carrinho || '[]')
const adicionar = id => { localStorage.carrinho = JSON.stringify([...new Set([...carrinho(), id])]); pintarCarrinho(); $('#carrinho').showModal() }
const remover = id => { localStorage.carrinho = JSON.stringify(carrinho().filter(i => i !== id)); pintarCarrinho() }
async function pintarCarrinho() {
  const todos = await api('veiculos'), itens = todos.filter(v => carrinho().includes(v.id))
  $('#qtd').textContent = itens.length
  $('#itens').innerHTML = itens.map(v => `<p class="flex justify-between gap-3 py-1">${esc(v.modelo)} ${v.ano}, ${brl(v.preco)} <button type="button" class="underline" onclick="remover(${v.id})">Remover</button></p>`).join('') || '<p>Escolha uma moto no estoque.</p>'
}
document.addEventListener('DOMContentLoaded', () => {
  if (!$('#topo')) return
  $('#topo').innerHTML = `<header class="bg-carvao text-white"><div class="max-w-6xl mx-auto p-3 flex items-center gap-3"><a href="/" class="flex items-center gap-3 mr-auto"><img src="/logo.png" alt="Ideal Motors" class="w-14 h-14 rounded-full"><span class="text-sm">Astolfo Dutra, MG</span></a><button onclick="$('#carrinho').showModal()" class="border border-white/40 px-3 py-2">Minha proposta (<span id="qtd">0</span>)</button></div></header>
  <dialog id="carrinho" class="p-5 w-[min(28rem,94vw)]"><h2 class="font-titulo text-2xl font-bold">Minha proposta</h2><div id="itens" class="my-3"></div>
  <form id="pedido" class="grid gap-2"><input name="nome" required placeholder="Seu nome" class="border p-2"><input name="telefone" required placeholder="WhatsApp com DDD" class="border p-2"><textarea name="mensagem" placeholder="Troca, financiamento ou dúvida" class="border p-2"></textarea><button class="bg-ideal text-white p-3 font-semibold">Solicitar proposta</button></form><form method="dialog"><button class="mt-3 underline">Fechar</button></form></dialog>`
  $('#pedido').onsubmit = async e => {
    e.preventDefault()
    try { const r = await api('leads', { method: 'POST', body: JSON.stringify({ ...Object.fromEntries(new FormData(e.target)), ids: carrinho() }) }); localStorage.removeItem('carrinho'); location.href = r.link }
    catch (err) { alert(err.message) }
  }
  pintarCarrinho()
})
