
# Criar pastas
New-Item -ItemType Directory -Path src, src/controllers, src/models, src/middlewares, src/config, src/routes, src/utils, src/data -Force

# Criar arquivos
New-Item -ItemType File -Path src/controllers/userController.ts, src/models/userModel.ts, src/middlewares/auth.ts, src/config/db.ts, src/routes/routes.ts, src/data/data.sql, src/utils/validator.ts, src/server.ts, package.json, tsconfig.json, .env, .gitignore -Force


## Comands

mkdir paste-name
New-Item -Path . -Name "filename.txt" -ItemType File

Using New-Item:
powershell



New-Item -Path . -Name "filename.txt" -ItemType File
This creates a file named filename.txt in the current directory.
Using echo:
powershell



echo $null > filename.txt
This creates an empty file named filename.txt.
Using Out-File:
powershell



"" | Out-File filename.txt
This also creates an empty file.
With content:
powershell



echo "Hello, World!" > filename.txt
This creates filename.txt with "Hello, World!" as its content.




Criar pastas e arquivos
Linux
mkdir nome_pasta           # cria uma pasta
mkdir -p src/controllers   # cria várias pastas (aninhadas)
touch arquivo.txt          # cria um arquivo

macOS
mkdir nome_pasta           # cria uma pasta
mkdir -p src/controllers   # cria várias pastas (aninhadas)
touch arquivo.txt          # cria um arquivo

Windows (PowerShell)
New-Item -ItemType Directory -Path nome_pasta     # cria uma pasta
New-Item -ItemType Directory -Path src/controllers -Force
New-Item -ItemType File -Path arquivo.txt         # cria um arquivo









