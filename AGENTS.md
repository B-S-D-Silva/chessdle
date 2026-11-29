# AGENTS.md

## Projeto
Entre lances é um site pessoal de xadrez em português. A estrutura segue o projeto tlou-wiki-main fornecido pelo autor. Preserve o visual, os textos e as imagens.

## Estrutura
- app.js: Express, arquivos públicos e rotas.
- public/styles: estilos do site.
- public/assets: fotos e imagens.
- public/index.html, historia.html e ranking.html: páginas públicas.
- public/agradecimentos.html e public/styles/agradecimentos.css: agradecimentos pessoais a Kevin, ao pai, à equipe da SPTech e aos colegas das Sprints 1 e 2.
- public/login.html e cadastro.html: formulários com JavaScript na própria página, como no exemplo.
- public/quiz/quiz.html e public/js/quiz.js: quiz.
- public/dashboard/dashboard.html e public/js/dashboard.js: indicadores, gráfico e histórico.
- public/js/sessao.js: nome da conta, sessionStorage e saída.
- public/js/questoes.js: as oito perguntas existentes.
- src/routes: index, usuarios, quiz e dashboard.
- src/controllers: validações e respostas HTTP.
- src/models: consultas SQL.
- src/database: conexão MySQL e script das tabelas.
- docs/diario-de-prompts.md: registro dos pedidos do autor.
- docs/apresentacao: apresentações existentes.

## Como escrever
Use código simples, próximo ao exemplo: let, listas, objetos simples, for, if/else, funções tradicionais e fetch com then.
Não crie services, middlewares próprios, cookies, tokens, criptografia ou controle de versões do quiz.
Não use classes, arrow functions, map, filter, forEach, async/await ou bibliotecas no front-end.
Não inclua comentários no JavaScript do front-end.
Leia campos com querySelector(...).value e mostre dados de usuários com textContent.
As rotas chamam os controllers, os controllers chamam os models, e os models usam database.executar com parâmetros SQL.
Não altere o visual ao simplificar a lógica. Não invente relatos ou perguntas.
O login segue o exemplo: sessionStorage no navegador, ID enviado nas requisições e comparação direta da senha no banco. Isso não é validação de identidade no servidor.

## Executar
Use npm install e npm start. npm run dev inicia com nodemon.
O padrão é .env.dev. AMBIENTE_PROCESSO=producao seleciona .env.
Confira APP_PORT, APP_HOST, AMBIENTE_PROCESSO, DB_HOST, DB_DATABASE, DB_USER, DB_PASSWORD e DB_PORT sem expor valores.
O SQL de recriação apaga o banco chessdle. Não execute sem autorização explícita.
A conta local configurada não tem permissão de criar ou apagar tabelas. O código funciona com as tabelas existentes.
Os campos chave_tentativa e versao continuam no INSERT por compatibilidade com esse banco; não existe controle de reenvios ou versões na aplicação.
Registre novos pedidos em docs/diario-de-prompts.md.
