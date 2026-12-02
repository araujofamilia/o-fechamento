# O Fechamento

Jogo de revisão de **Teoria do Jornalismo** (PUC-Campinas, Turma 0101, 2026/2). Não vale nota: prepara para a Prova Escrita Individual de 04/12.

- **Tudo dissertativo** (versão de 02/12/2026): cada rodada sorteia as teorias, com peso maior para as mesas que o aluno ainda não fechou, e traz três dissertativas curtas (mínimo de 25 palavras) e uma longa (mínimo de 40). A teoria da questão só aparece depois da entrega, na lista do que uma boa resposta contém.
- **8 mesas**, uma por teoria: a pauta fica para estudo; a mesa fecha quando o aluno entrega duas respostas daquela teoria.
- **Banco**: as antigas questões de escolha e os casos do Plantão (reais, de jornais de novembro de 2026, e hipotéticos) viraram dissertativas curtas; `curtas.js` traz os enunciados reescritos e o repertório novo de curtas e longas.
- **Prazo**: o jogo não fecha mais; a devolutiva do professor vale para as respostas enviadas até as 4h de 04/12.
- **Fechamento**: parecer no formato da prova; abre quando as 8 mesas estão fechadas.
- Cada rodada sorteia outras questões, então dá para jogar de novo.
- O progresso fica salvo no navegador do aluno, pelo e-mail que ele digita na entrada.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | página e visual |
| `jogo.js` | lógica do jogo |
| `dados.js` | conteúdo base: teorias, questões, casos, dissertativas e pareceres |
| `curtas.js` | enunciados abertos das antigas questões de escolha e repertório novo de dissertativas |
| `config.js` | e-mail do professor, data da prova e envio automático (opcional) |
| `criar_formulario.gs` | script para criar o Formulário Google que recebe as respostas |

## Como as respostas chegam ao professor

O envio automático está ligado. Cada dissertativa e cada parecer vão, no momento da entrega, para o Formulário Google "O Fechamento · respostas do jogo (2026/2)", que grava tudo na planilha "O Fechamento · respostas dos alunos (2026/2)". Os botões da tela "Minhas respostas" (baixar arquivo, abrir e-mail, copiar) continuam valendo como cópia de segurança.

Para trocar de formulário, rode `criar_formulario.gs` em script.google.com e cole no `config.js` o bloco que ele imprime. Se o bloco `envio` ficar com `acao` vazio, o jogo volta a usar só o arquivo e o e-mail.

## Publicar no GitHub Pages

Settings > Pages > Source: "Deploy from a branch", branch `main`, pasta `/ (root)`.

Endereço do jogo: https://araujofamilia.github.io/o-fechamento/
