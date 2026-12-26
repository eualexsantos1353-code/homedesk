# HomeDesk

Aplicativo para comandar a casa pelo celular velho: TV, Lumen e o próprio aparelho.

- `app/`: o aplicativo Android. As telas ficam em `app/src/main/assets`.
- `teste/`: teste automático no emulador, com um Moto e uma TV simulados.
- O lado do Moto (servidor no Termux) fica em `androidtv/homedesk`, e `app.js` é o mesmo nos dois.

Para gerar: Actions > **Gerar o HomeDesk** > Run workflow. Só publica com o segredo `HD_CHAVE` (a chave de assinatura). Cada versão vira uma release, e o aplicativo se atualiza por ela.

Nenhuma senha ou chave fica aqui.
