Markdown# 💻 100 Comandos PowerShell Essenciais (Windows)

Guia prático com exemplos reais para dominar o terminal PowerShell no Windows (2025).

---

## 📂 Navegação e Filesystem

### 1. `Get-Location` ou `pwd` — Mostra pasta atual
```powershell
Get-Location
# ou
pwd
2. Get-ChildItem ou ls / dir — Lista arquivos/pastas
PowerShellls                    # Listar atual
dir                   # Mesmo que ls
ls -Force             # Mostra arquivos ocultos
ls -Recurse           # Recursivo
ls *.txt              # Só .txt
ls -Directory         # Só pastas
3. Set-Location ou cd — Mudar de pasta
PowerShellcd C:\Users\MeuNome
cd ..                 # Subir nível
cd ~                  # Ir para home/user
cd -                  # Voltar para pasta anterior
4. New-Item — Criar pasta ou arquivo
PowerShellNew-Item -ItemType Directory -Name "minha_pasta"
New-Item -ItemType File -Name "arquivo.txt"
mkdir nova_pasta      # Alias rápido para pasta
5. Remove-Item ou rm / del — Deletar
PowerShellRemove-Item arquivo.txt
rm -Recurse -Force pasta/   # Deleta pasta e conteúdo (CUIDADO!)
del *.tmp                   # Deleta todos .tmp
6. Copy-Item ou cp — Copiar
PowerShellCopy-Item arquivo.txt backup.txt
cp -Recurse pasta/ copia_pasta/
7. Move-Item ou mv — Mover/Renomear
PowerShellMove-Item arquivo_antigo.txt novo_nome.txt
mv pasta/ nova_localizacao/
8. New-Item com toque — Criar arquivo vazio
PowerShell"" | Out-File novo_arquivo.txt
# ou
New-Item -ItemType File -Name touch.txt
9. Get-Item — Informações sobre arquivo/pasta
PowerShellGet-Item arquivo.txt
(Get-Item arquivo.txt).Length   # Tamanho em bytes
10. Test-Path — Verificar se existe
PowerShellTest-Path arquivo.txt
if (Test-Path pasta) { "Existe!" }

📄 Visualização de Arquivos
11. Get-Content ou cat / type — Mostrar conteúdo
PowerShellGet-Content arquivo.txt
cat arquivo.txt
type log.txt | more     # Paginar
12. more — Paginar saída
PowerShellGet-Content arquivo_grande.txt | more
13. Select-Object + First — Primeiras linhas
PowerShellGet-Content arquivo.txt | Select-Object -First 10
gc log.txt -First 20
14. Select-Object + Last — Últimas linhas
PowerShellGet-Content log.txt | Select-Object -Last 50
gc log.txt -Tail 20 -Wait   # Segue em tempo real (como tail -f)
15. Measure-Object — Contar linhas/palavras
PowerShell(Get-Content arquivo.txt | Measure-Object -Line).Lines
gc arquivo.txt | Measure-Object -Word
16. Select-String ou sls — Buscar texto (grep)
PowerShellSelect-String "erro" log.txt
sls "palavra" *.log
sls -Path . -Pattern "erro" -Recurse
sls "erro" -CaseSensitive
17. Get-ChildItem + filtros — Buscar arquivos
PowerShellGet-ChildItem -Path . -Filter "*.txt" -Recurse
gci -Directory -Name "pasta"
gci -File -SizeGreaterThan 100MB
18. Where-Object — Filtrar objetos
PowerShellGet-Process | Where-Object { $_.CPU -gt 10 }
gps | ? { $_.Name -like "*chrome*" }
19. Compare-Object — Comparar arquivos/pastas
PowerShellCompare-Object (gc file1.txt) (gc file2.txt)
20. ForEach-Object + replace — Substituir texto
PowerShell(Get-Content arquivo.txt) -replace 'antigo','novo' | Set-Content arquivo.txt

🔍 Busca e Filtros
21. Sort-Object — Ordenar
PowerShellGet-ChildItem | Sort-Object Length -Descending
gci | sort Name
22. Group-Object — Agrupar
PowerShellGet-Process | Group-Object Name
23. Select-Object — Selecionar colunas
PowerShellGet-Process | Select-Object Name, CPU, Memory
24. Unique — Remover duplicatas
PowerShell1,2,2,3,3 | Select-Object -Unique
25. Join-Path — Criar caminhos
PowerShellJoin-Path $HOME "Documents" "arquivo.txt"

🔐 Permissões e Segurança
26. Get-Acl — Ver permissões
PowerShellGet-Acl arquivo.txt
(Get-Acl arquivo.txt).Access
27. Set-Acl — Mudar permissões (mais complexo)
PowerShell# Exemplo básico (dá permissão total pro usuário atual)
$acl = Get-Acl arquivo.txt
$rule = New-Object System.Security.AccessControl.FileSystemAccessRule($env:USERNAME, "FullControl", "Allow")
$acl.AddAccessRule($rule)
Set-Acl arquivo.txt $acl
28. icacls — Permissões (legacy, mais simples)
PowerShellicacls arquivo.txt
icacls arquivo.txt /grant Usuarios:F   # Full access
29. Takeown — Tomar posse de arquivo
PowerShelltakeown /F arquivo.txt
30. RunAs / Start-Process — Executar como outro usuário
PowerShellStart-Process powershell -Verb RunAs

👤 Usuários e Sistema
31. $env:USERNAME — Usuário atual
PowerShell$env:USERNAME
whoami
32. Get-Process — Ver processos
PowerShellGet-Process
gps chrome
33. Stop-Process — Matar processo
PowerShellStop-Process -Name chrome
Stop-Process -Id 1234 -Force
34. Get-Service — Ver serviços
PowerShellGet-Service
gsv *sql*
35. Start-Service / Stop-Service
PowerShellStart-Service wuauserv
Stop-Service wuauserv
36. Get-ComputerInfo — Informações do PC
PowerShellGet-ComputerInfo
37. systeminfo — Detalhes do sistema (legacy)
PowerShellsysteminfo
38. Get-Date — Data/hora
PowerShellGet-Date
(Get-Date).ToString("dd/MM/yyyy HH:mm:ss")
39. Restart-Computer — Reiniciar
PowerShellRestart-Computer -Force
40. shutdown — Desligar/reiniciar
PowerShellshutdown /s /t 60       # Desliga em 60s
shutdown /r /t 0        # Reinicia agora

📡 Rede
41. Test-NetConnection ou ping
PowerShellTest-NetConnection google.com
Test-NetConnection -Port 80 google.com
ping google.com -n 4
42. ipconfig — Configuração de rede
PowerShellipconfig
ipconfig /all
43. Get-NetIPAddress — IPs
PowerShellGet-NetIPAddress
44. Resolve-DnsName — DNS lookup
PowerShellResolve-DnsName google.com
45. Invoke-WebRequest ou iwr / curl
PowerShelliwr https://api.com
curl -Uri https://site.com -Method POST -Body @{data="valor"}
46. netstat — Portas abertas
PowerShellnetstat -ano
47. Get-NetTCPConnection — Conexões TCP
PowerShellGet-NetTCPConnection
48. tracert — Rota de pacotes
PowerShelltracert google.com
49. nslookup — DNS query
PowerShellnslookup google.com
50. ssh — Conexão SSH (se instalado)
PowerShellssh usuario@servidor.com

📦 Pacotes e Chocolatey (gerenciador de pacotes)
51. Instalar Chocolatey (uma vez)
PowerShellSet-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
52. choco — Comandos Chocolatey
PowerShellchoco install git
choco upgrade all
choco list --local-only
choco uninstall pacote
53. winget — Gerenciador nativo Windows (2025)
PowerShellwinget install Google.Chrome
winget upgrade
winget list
winget uninstall vscode

🛠️ Outros Comandos Úteis
54-100: Resumo rápido dos mais usados no dia a dia
PowerShell# 54. Limpar tela
cls

# 55. História de comandos
Get-History
h

# 56. Executar último comando
!!

# 57. Alias personalizados (adicione no profile)
Set-Alias -Name ll -Value Get-ChildItem

# 58. Abrir pasta no explorer
ii .                  # ou explorer .

# 59. Abrir VS Code
code .

# 60. Ver variáveis de ambiente
Get-ChildItem Env:
$env:PATH

# 61. Editar profile PowerShell
notepad $PROFILE

# 62. Atualizar PowerShell
winget upgrade Microsoft.PowerShell

# 63. Ver versão PowerShell
$PSVersionTable

# 64. Executar script
.\meu_script.ps1
powershell -File script.ps1

# 65-100. Combinações comuns
Get-Process | Sort-Object CPU -Descending | Select-Object -First 10
Get-ChildItem -Recurse -Filter "*.log" | Select-String "ERROR"
Get-Service | Where-Object { $_.Status -eq "Running" }
Get-Content log.txt -Tail 100 -Wait
Invoke-WebRequest -Uri "https://api.com" -Method Get