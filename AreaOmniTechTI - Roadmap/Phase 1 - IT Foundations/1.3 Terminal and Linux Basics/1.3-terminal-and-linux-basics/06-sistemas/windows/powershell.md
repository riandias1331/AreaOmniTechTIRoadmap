
---

# 📄 **powershell.md**

```md
# PowerShell — Windows Shell

PowerShell é o shell moderno do Windows, permitindo automações robustas usando comandos e scripts `.ps1`.

---

## 🧠 O que é o PowerShell?
É um shell orientado a objetos, diferente do Bash e Zsh que são baseados em texto.

Comandos retornam **objetos**, não apenas texto.

---

## 📌 Principais características
- Cmdlets poderosos
- Suporte a scripts `.ps1`
- Automação de Windows
- Integração com .NET
- Pipe com objetos estruturados

---

## 📝 Comandos básicos

| Tarefa | Comando |
|--------|----------|
| Listar arquivos | `Get-ChildItem` ou `ls` |
| Mudar de pasta | `Set-Location` ou `cd` |
| Criar arquivo | `New-Item arquivo.txt` |
| Criar pasta | `New-Item -ItemType Directory nome` ou `mkdir nome` |
| Remover | `Remove-Item nome` |
| Ver conteúdo | `Get-Content arquivo.txt` |

---

## 🔧 Variáveis

```powershell
$nome = "Rian"
Write-Output $nome



📂 Scripts PowerShell
Arquivo: script.ps1

powershell
Copiar código
Write-Output "Olá, PowerShell!"
Executar:

powershell
Copiar código
.\script.ps1
📡 Pipeline (objetos)
powershell
Copiar código
Get-Process | Sort-Object CPU -Descending
Diferente do Bash, aqui são objetos sendo filtrados.

⭐ Quando usar?
Windows

Automação do sistema

Gerenciamento de servidores Windows

Azure

DevOps com Windows
