# Site da Ideal Motors

1. Instale o Node.js (versão 20 ou mais nova) e o PostgreSQL, e crie um banco chamado `idealmotors`.
2. Copie `.env.example` para `.env` e preencha a conexão do banco, a senha do vendedor e o WhatsApp (só números: 55 + DDD + número).
3. No terminal, dentro da pasta: `npm install`, depois `npm run setup`, depois `npm start`.
4. Site: http://localhost:3000. Área do vendedor: http://localhost:3000/admin.html (é lá que se colocam as fotos).

Ao publicar: use HTTPS e uma hospedagem que mantenha os arquivos enviados (pasta `public/fotos`).
