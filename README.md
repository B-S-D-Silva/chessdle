# Entre lances

Site pessoal de xadrez com história, favoritos, cadastro, login, quiz e dashboard.

A organização segue o tlou-wiki-main fornecido como exemplo. O visual original foi mantido: cores, fontes, fotos, textos, cartões e gráfico.

## Rodar

1. Execute npm install.
2. Configure .env.dev com APP_PORT, APP_HOST, AMBIENTE_PROCESSO, DB_HOST, DB_DATABASE, DB_USER, DB_PASSWORD e DB_PORT.
3. Execute npm start.
4. Abra http://localhost:8080.

O banco atual pode ser usado. src/database/script-tabelas.sql serve para recriar o banco vazio e apaga os dados anteriores; precisa de uma conta MySQL com essa permissão.

## Pastas

- public/styles: CSS.
- public/assets: imagens.
- public/js: sessão, perguntas, quiz e dashboard.
- public/quiz/quiz.html: quiz.
- public/dashboard/dashboard.html: dashboard.
- src/routes: caminhos da API.
- src/controllers: validações.
- src/models: consultas SQL.
- src/database: conexão e tabelas.
- docs: diário de prompts e apresentações.

Login e cadastro têm JavaScript na própria página, como no exemplo. O fluxo é rota → controller → model → banco. Não há services nem middlewares próprios.

## Funcionamento

O login guarda ID, nome e e-mail no sessionStorage. Sair limpa esses dados do navegador. Como no exemplo, a API recebe o ID enviado pelo navegador e não verifica a identidade no servidor.

As senhas são comparadas diretamente no banco, seguindo o exemplo. Contas da versão anterior que usavam scrypt não entram nesse formato; faça um novo cadastro com outro e-mail. Nenhuma senha antiga foi alterada.

O quiz usa as oito perguntas existentes. Um for confere as alternativas e o resultado é salvo no banco. O botão fica desabilitado durante o envio. Cada envio concluído gera uma tentativa; não há controle de reenvios.

O dashboard consulta resumo, últimas dez tentativas e perguntas para revisar. O gráfico continua em SVG, com a mesma aparência. Os horários aparecem no fuso de Brasília.

As tabelas existentes são usuario, quiz_tentativa e quiz_resposta. Os campos chave_tentativa e versao são preenchidos apenas para compatibilidade com o banco atual. Uma tentativa só aparece no dashboard depois de suas respostas serem gravadas.

## Rotas

| Método | Caminho | Função |
| --- | --- | --- |
| GET | / | Página inicial |
| POST | /usuarios/cadastrar | Criar conta |
| POST | /usuarios/autenticar | Entrar |
| POST | /quiz/salvar | Salvar respostas |
| GET | /dashboard/obterResumo/:idUsuario | Indicadores |
| GET | /dashboard/listarTentativas/:idUsuario | Histórico |
| GET | /dashboard/listarRevisao/:idUsuario | Perguntas para revisar |

Os textos, fotos pessoais, créditos dos jogadores e perguntas são os mesmos da versão anterior. Os arquivos tlouwiki.sql, modelo logico.mwb e image.png em src/database são referências fornecidas pelo autor e não são executados pelo site.
