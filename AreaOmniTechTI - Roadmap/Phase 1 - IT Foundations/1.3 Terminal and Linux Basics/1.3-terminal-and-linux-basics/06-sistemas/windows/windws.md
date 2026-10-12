windows_skills:
  - task: "Navigate directories"
    completed: false
    commands:
      - "cd nome_da_pasta"
      - "cd .."                       # Voltar uma pasta
      - "dir"                         # Listar arquivos e pastas
      - "mkdir nova_pasta"

  - task: "Create and delete files"
    completed: false
    commands:
      - "type nul > novo_arquivo.txt"  # Criar arquivo vazio (CMD)
      - "New-Item arquivo.txt -ItemType File"  # PowerShell
      - "del arquivo.txt"
      - "rmdir nome_da_pasta"
      - "Remove-Item -Recurse -Force nome_da_pasta"  # PowerShell

  - task: "Modify permissions with icacls and run as admin"
    completed: false
    commands:
      - "icacls arquivo.txt /grant usuario:F"         # Dar permissão total
      - "icacls arquivo.txt /remove usuario"          # Remover permissão
      - "runas /user:Administrador cmd"               # CMD como admin
      - "Start-Process powershell -Verb runAs"        # PowerShell como admin

  - task: "Monitor processes with tasklist and taskkill"
    completed: false
    commands:
      - "tasklist"                     # Ver processos no CMD
      - "Get-Process"                 # PowerShell
      - "taskkill /PID 1234 /F"
      - "Stop-Process -Id 1234"       # PowerShell

  - task: "Write a simple PowerShell script"
    completed: false
    commands:
      - |
        echo 'Write-Output "Olá, mundo!"' > script.ps1
        powershell -ExecutionPolicy Bypass -File .\script.ps1

  - task: "Set up environment variables"
    completed: false
    commands:
      - '$env:MINHA_VAR="valor"'                     # Temporário (PowerShell)
      - '[Environment]::SetEnvironmentVariable("MINHA_VAR", "valor", "User")'  # Permanente
      - 'echo %MINHA_VAR%'                           # CMD
      - 'echo $env:MINHA_VAR'                        # PowerShell

  - resource: "Resource: Microsoft Docs – Windows Command Line"
    completed: false
    link: "https://learn.microsoft.com/en-us/windows/terminal/"

  - resource: "Resource: PowerShell for Beginners"
    completed: false
    link: "https://docs.microsoft.com/en-us/powershell/scripting/learn/"

  - resource: "Resource: CMD Cheat Sheet by SS64"
    completed: false
    link: "https://ss64.com/nt/"

