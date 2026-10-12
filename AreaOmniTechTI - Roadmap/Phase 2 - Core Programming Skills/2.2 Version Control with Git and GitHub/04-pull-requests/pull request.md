Um Pull Request (PR) é uma solicitação para que um conjunto de alterações feitas em um branch seja avaliado, discutido e integrado (merge) em outro branch — geralmente no repositório principal.

Ele é usado principalmente em plataformas como GitHub, GitLab, Bitbucket, etc.

Pull Request (PR) é uma solicitação para que alguém revise e incorpore suas alterações de código em um repositório principal (geralmente a branch main ou master).
Resumo em poucas palavras:
"Peça de revisão e merge do seu código antes de entrar na versão principal." 🚀

✅ O que é um Pull Request

É um pedido formal:

“Olá, fiz alterações no código nesse branch. Por favor, revisem e, se estiver tudo ok, façam o merge com o branch principal.”

✅ Para que serve um Pull Request
1. Revisão de código (code review)

Outros desenvolvedores podem revisar, comentar, sugerir mudanças ou aprovar.

2. Garantir qualidade

Antes de entrar no branch principal (como main ou master), o PR permite testar, verificar padrões, evitar bugs.

3. Trabalho em equipe organizado

Cada pessoa trabalha em um branch separado → depois junta tudo de forma controlada.

4. Histórico e discussão

O PR cria um registro completo das mudanças:

arquivos modificados

mensagens de commit

comentários da equipe

aprovações

5. Automação

Ao criar um PR, pipelines de CI/CD podem ser disparados:

testes automáticos

build

lint

deploy de testes

🧠 Exemplo simples (GitHub)

Cria um branch:

git checkout -b feature/login


Faz mudanças e commita:

git commit -m "Adiciona tela de login"


Envia para o GitHub:

git push origin feature/login


No GitHub → Clica em Compare & Pull Request

Abre o PR para o branch main

Colegas revisam, você ajusta o que pedirem

Após aprovado → clicam em Merge

🎯 Quando usar?

Sempre que você quiser:

colaborar em equipe

manter código limpo e revisado

evitar bugs e conflitos

organizar features, hotfixes, melhorias