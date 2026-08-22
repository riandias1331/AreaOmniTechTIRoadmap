# Bash — Bourne Again Shell

O **Bash** é o terminal padrão da maioria das distribuições Linux e foi o terminal padrão do macOS até 2019.

---

## 🧠 O que é o Bash?
Bash é um interpretador de comandos baseado no Bourne Shell (sh), amplamente usado em sistemas Unix-like.

---

## 📌 Principais características
- Amplamente usado em Linux e servidores
- Suporte a scripts `.sh`
- Recursos avançados de automação
- Histórico de comandos
- Alias, funções e variáveis

---

## 📝 Comandos básicos

| Tarefa | Comando |
|-------|---------|
| Listar arquivos | `ls` |
| Mudar de diretório | `cd nome` |
| Criar arquivo | `touch arquivo.txt` |
| Criar pasta | `mkdir pasta` |
| Ver conteúdo do arquivo | `cat arquivo.txt` |
| Remover arquivo | `rm arquivo` |
| Remover pasta | `rm -r pasta` |
| Limpar terminal | `clear` |

---

## ⚙️ Variáveis de ambiente

```bash
echo $HOME
echo $USER
export PATH=$PATH:/meu/programa


📂 Estruturas de scripts

Arquivo: script.sh

#!/bin/bash

echo "Olá, Bash!"


Executar:

chmod +x script.sh
./script.sh

⭐ Quando usar?

Linux

Servidores

Automação

DevOps

Scripts simples e avançados