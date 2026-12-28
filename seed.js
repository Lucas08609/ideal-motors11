const { PrismaClient } = require('@prisma/client')
const veiculos = require('./estoque')
const db = new PrismaClient()
async function main() {
  if (await db.veiculo.count()) return console.log('Estoque já importado.')
  await db.veiculo.createMany({ data: veiculos })
  console.log(veiculos.length + ' motos importadas.')
}
main().finally(() => db.$disconnect())
