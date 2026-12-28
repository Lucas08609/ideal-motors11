// modelo|ano|mil km (vazio = não informado)|cor|preço|destaques
const M = { // marca, modelo, marchas (0 = CVT, s4 = semiautomático), flex
 xa:['Honda','XRE 190 Adventure',5,1], x1:['Honda','XRE 190',5,1], x3:['Honda','XRE 300 Adventure',5,1], sa:['Honda','XRE 300 Sahara Adventure',6,1],
 sr:['Honda','XRE 300 Sahara Rally',6,1], sh:['Honda','XRE 300 Sahara',6,1], ra:['Honda','XRE 300 Rally',5,1], to:['Honda','XR 300L Tornado',6,1],
 ti:['Honda','CG 160 Titan',5,1], fa:['Honda','CG 160 Fan',5,1], st:['Honda','CG 160 Start',5,1], t50:['Honda','CG 160 Titan Edição 50 Anos',5,1],
 f15:['Honda','CG 150 Fan ESDi',5,0], br:['Honda','NXR 160 Bros',5,1], ba:['Honda','NXR 160 Bros ABS',5,1], c25:['Honda','CB 250F Twister',6,1],
 c3:['Honda','CB 300F Twister',6,1], c45:['Honda','CB 450 TR',6,0], po:['Honda','Pop 110i','s4',0], b:['Honda','Biz 125','s4',1], bx:['Honda','Biz 125 EX','s4',1],
 a15:['Honda','ADV 150',0,0], a16:['Honda','ADV 160',0,0], fz:['Yamaha','Fazer FZ25',5,0], f2:['Yamaha','Fazer 250',5,0], z15:['Yamaha','FZ15',5,0],
 la:['Yamaha','XTZ 250 Lander',5,0], cr:['Yamaha','XTZ 150 Crosser Z',5,1], fc:['Yamaha','Factor 150',5,1], m7:['Yamaha','MT-07',6,0], m7a:['Yamaha','MT-07 ABS',6,0],
 m3:['Yamaha','MT-03 ABS',6,0], nm:['Yamaha','NMax 160',0,0], ib:['CFMOTO','Ibex 450',6,0] }
const D = { E:'Excelente estado', I:'IPVA 2026 quitado', Q:'IPVA quitado', M:'Manual e chave reserva', U:'Único dono', P:'Placa Mercosul', Z:'Emplacada', G:'Garantia de fábrica', K:'Protetor de carenagem', N:'Dois pneus novos' }
const L = `
xa|21|32|Cinza fosco, preto e laranja|21500|IEK
fz|24|15|Cinza e preto com detalhes verde-limão|24000|EIM
x3|21|19|Preta e cinza com detalhes laranja|30000|UIM
ti|23||Vermelha|20000|EI
fz|25|.5|Cinza, preto e laranja|26000|IM;Sem detalhes
br|19||Vermelha|18000|PI
fa|24|5|Azul-escura|20000|UIM
br|23|16.6|Branca e preta|22000|EIM
fa|24|5|Preta|20000|UIM
fz|25|7|Vermelha e preta|25500|UEI
to|26|1.7|Vermelha e branca|33000|GIM
c25|22||Preta|22000|EIM;Freio ABS
x1|21||Vermelha e preta|20500|PI
la|24|6|Vermelha e preta|29500|UIM
br|24|11|Vermelha, branca e preta|23000|EPI
br|21||Vermelha e preta|19500|EI
ti|19||Vermelha|17500|EI
br|22||Vermelha|20500|EMPI
fa|22|12|Preta|18000|UMI
la|26|0|Preta com detalhes laranja|32000|ZI
la|24|6|Azul e preta|29500|UMI
br|24|12|Preta|23000|EMI
po|23|18|Preta|13000|EMI
c3|25|4|Vermelha e preta|27000|EMI
b|23|15|Branca, com banco marrom|17500|EMI
c3|25|14|Preta|26000|EMI
st|26|0|Preta|21500|ZI
st|26|0|Vermelha e preta|21500|ZI
bx|25|2|Vermelha|18500|EMI
sa|24|23|Bege e preta|33000|MI;Tela CarPlay
a15|23|19|Cinza e preta|22500|EMI
f2|22|31|Preta|21000|EMI
fa|23|16|Cinza e preta|19000|EMU
br|24|9|Branca, azul e preta|23000|EPI
c25|21||Vermelha e preta|20500|ENPI
a16|25|2|Prata e preta|25000|UEM
x1|26|0|Preta e prata|29500|ZI
m7a|24|4|Preta|46000|MU;Estado de zero
z15|24|19|Azul e preta|18000|EMU
nm|21|25|Preta|16500|EIP
br|25|14|Preta|24500|EMU
fa|23||Vermelha e preta|18500|MIU
xa|24|6|Preta com detalhes azulados e laranja|24000|EMU
ba|25|4.8|Cinza, preta e verde-limão|25000|EMU
f15|14||Vermelha e preta|13500|PE
ti|26|0|Cinza e preta com detalhes verde-limão|24500|ZI
fa|22||Azul|17500|MEQU
po|24|4|Branca e azul-clara, com banco vermelho|13300|EQ;Rodas de liga leve
m3|23|14|Preta|29000|EMU
br|21|15|Vermelha|19500|EM
br|23|42|Preta|20500|EMU
x3|23|20|Preta com detalhes amarelos|32000|EM
la|23|26|Preta e amarela|26500|KUM
f2|20|47|Azul|19000|EMQ
sa|24|23|Cinza-azulada e preta|33000|MIU
po|23|24|Branca e azul-clara, com banco vermelho|12500|PEI
ba|25|6|Preta|25000|UEI
ra|23|14|Vermelha e preta|33000|EMI
fz|26|5|Cinza, preta e vermelha|25500|UMG
sr|26|0|Vermelha, azul e preta|38000|ZI
la|24|16|Vermelha e preta|28500|EMI
br|23|16|Preta|21500|EMI
st|24||Azul|17800|NEI
m7|16||Vermelha e preta|34500|EMI
br|23|39|Vermelha e preta|21500|KEI
x1|19||Vermelha e preta|18500|EPMI
sh|26|0|Preta|38900|ZI
fa|19||Preta|15800|EMI
x1|23||Azul e preta|23000|EMI
st|22||Vermelha e preta|16000|EMI
b|19||Branca|14800|PEI
c25|21||Branca, prata e vermelha|20000|PEI
st|24||Preta|18000|MEI
fa|22||Vermelha e preta|17000|EMPI
ba|25||Cinza e preta com detalhes verde-limão|25000|EMI
fa|24||Azul-escura|19500|EI
sr|26||Vermelha, azul e preta|36000|EMU
ti|23||Preta e prata|19000|EMI
cr|22||Azul e preta|16500|MEI
fz|20||Azul|19000|EMQ
c3|23||Vermelha e preta|24000|MEI
la|22||Preta|24000|EMI
ra|19||Vermelha, preta e branca|28500|MU;Revisada na concessionária
ti|20||Azul e preta|17000|PEQ
xa|24||Cinza com detalhes laranja|24000|QEM
fa|24||Vermelha e preta|19000|UEM
c45|87||Vermelha e preta|21000|;Toda restaurada;Documento 2026
t50|26|5|Vermelha e preta|23000|UM;Edição especial de 50 anos
c3|26|4|Preta e branca|27000|UEM
to|26|4|Vermelha e branca|31000|GUM
xa|26|0|Cinza com detalhes laranja|30000|ZI
st|26|0|Azul|21500|ZI
fc|22|6|Preta|14000|QE;Pneus originais
ib|26||Azul, branca e preta|46900|ZQ
c3|24|20|Vermelha e preta|24500|UMQ
la|25|10|Azul e preta|27500|UMQ
fz|20|36|Azul|19000|EMQ
fa|25|16|Vermelha e preta|20000|KM
br|24|17|Preta|22500|EMQ
xa|21|32|Cinza, preto e laranja|21500|QEK`
module.exports = L.trim().split('\n').map(l => {
  const [c, a, km, cor, preco, d] = l.split('|'), [marca, modelo, g, flex] = M[c], [codes, ...extra] = d.split(';')
  return { marca, modelo, ano: +a > 50 ? 1900 + +a : 2000 + +a, km: km === '' ? null : Math.round(km * 1000), cor, preco: +preco,
    cambio: g === 0 ? 'Automático CVT' : g === 's4' ? 'Semiautomático, 4 marchas' : `Manual, ${g} marchas`,
    combustivel: flex ? 'Flex' : 'Gasolina', destaques: [...[...codes].map(x => D[x]), ...extra] }
})
