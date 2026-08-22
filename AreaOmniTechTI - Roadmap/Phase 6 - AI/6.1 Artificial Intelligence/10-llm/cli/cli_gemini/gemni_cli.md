# Gemini CLI — Guia completo e exemplos práticos

Um guia objetivo para usar o Gemini CLI de forma eficiente: instalação, modos de uso, exemplos práticos (stdin/stdout, pipes, redirecionamento), dicas para automação e boas práticas de segurança.

## Por que usar o Gemini CLI?

- **Velocidade e foco:** resultados diretamente no terminal, sem abrir navegador ou IDE.
- **Integração com ferramentas:** fácil de encadear com `grep`, `sed`, `awk`, `jq`, `git`, etc.
- **Poder do modelo:** acesso a modelos avançados (ex.: Gemini 2.5 Pro), útil para analisar grandes arquivos e códigos.

## Pré-requisitos

- Node.js 18+ (recomendado)
- Acesso a uma conta Google para autenticação (quando solicitado)

## Instalação rápida

Instalação temporária (npx):

```bash
npx @google/gemini-cli
```

Instalação global:

```bash
npm install -g @google/gemini-cli
```

Após a instalação, execute `gemini` para iniciar o modo interativo. A primeira execução poderá abrir o navegador para autenticação.

## Uso básico

1) Modo interativo (chat)

```bash
gemini
```

Digite perguntas e o Gemini responderá interativamente. Para sair digite `exit` ou pressione `Ctrl+C`.

2) Modo de linha única

```bash
gemini "Qual é a diferença entre um processo e uma thread?"
```

3) Passando um arquivo (stdin)

```bash
gemini "Explique este código e sugira melhorias." < meu_arquivo.py
```

4) Redirecionando saída para arquivo

```bash
gemini "Escreva um script Python que liste arquivos .txt e conte linhas." > contador.py
```

5) Usando pipes para integrar comandos

```bash
# exemplo: filtra linhas do log e pede análise
cat log_de_erro.txt | gemini "Analise este log e indique possíveis causas." 
```

> Observação (PowerShell): para redirecionamento e pipes no PowerShell use a mesma sintaxe básica, mas cuidado com aspas e escape de caracteres.

## Exemplos práticos úteis

- Analisar um arquivo grande e salvar resumo:

```bash
gemini "Resuma este arquivo em até 10 frases." < artigo_longo.md > resumo.md
```

- Gerar um patch a partir de um diff:

```bash
git diff | gemini "Converta este diff em um commit message concisa e profissional." > commit_message.txt
```

- Autocorreção de um trecho de código (usando stdin):

```bash
sed -n '1,200p' meu_arquivo.js | gemini "Revise este código, corrija bugs e explique as mudanças." > meu_arquivo.fixed.js
```

## Flags e configurações (comuns)

- `--model`: especifica o modelo a ser usado (se suportado pelo CLI).
- `--temperature`: controla aleatoriedade das respostas.
- `--max-tokens`: limite de tokens na resposta.

Consulte `gemini --help` para a lista completa de flags.

## Boas práticas para desenvolvimento e automação

- Use redirecionamento para criar artefatos reprodutíveis (`> arquivo`).
- Combine com `jq` para manipular JSON de saída quando o CLI oferecer resposta em JSON.
- Em pipelines, trate timeouts e tamanho de entrada: divida arquivos muito grandes em pedaços (`split`) e processe em batch.
- Versione prompts importantes em seu repositório (ex.: `prompts/`), assim as automações são auditáveis.

## Segurança e privacidade

- Evite enviar chaves, senhas ou dados sensíveis diretamente via stdin.
- Revise políticas de privacidade da sua conta Google e do provedor do modelo antes de enviar dados confidenciais.

## Troubleshooting comum

- **Erro de autenticação:** re-execute `gemini` para forçar novo fluxo de auth ou limpe credenciais locais.
- **Entrada muito grande / timeout:** divida o arquivo com `split` e processe em partes.
- **Saída truncada:** aumente `--max-tokens` ou peça resposta em partes.

## Integração com scripts e CI

- Em scripts bash, capture saída em variável:

```bash
resposta=$(gemini "Resuma este PR")
echo "$resposta" > pr_summary.md
```

- Em GitHub Actions, use o CLI dentro de um job (atenção a secrets e autenticação interativa). Prefira executar o CLI em modo não-interativo usando chaves/credentials automatizadas.

## Dicas avançadas

- Prefira prompts claros e concisos; entregue contexto suficiente (trechos de código, linhas relevantes).
- Para tarefas repetíveis, crie wrappers/aliases (ex.: `gsummary() { gemini "$1" < "$2" > "$3"; }`).

## Referências rápidas

- `gemini --help` — lista de comandos e flags
- Documentação oficial do Gemini CLI (site do fornecedor)

---

_Versão aprimorada do guia Gemini CLI — se quiser, adapto exemplos para PowerShell ou adiciono um README com automações (scripts prontos)._ 