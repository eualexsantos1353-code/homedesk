# Moto, o avatar do painel
Boneco 3D feito com three.js (licença MIT). `corpo.js` são as formas, `rosto.js` desenha a telinha, `vida.js` é a mente e as molas, `salto.js` a gravidade dos pulos, `atos.js` e `propria.js` as histórias, `coisas.js` os brinquedos e `painel3d.js` liga tudo ao painel.
Para gerar de novo o arquivo que vai no aplicativo: `npm install && npm run build`.

A cabeça dele fica no servidor (homedesk/servidor.js, "a cabeca do Moto"): o painel conta o que aconteceu, o servidor pergunta ao Gemini e devolve os passos. Sem chave ou sem internet, ele só existe.
