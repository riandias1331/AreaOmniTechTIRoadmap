Terminal & Linux Basics
Aprenda a navegar e gerenciar sistemas de forma eficiente para Docker, servidores e implantação, uma habilidade essencial para os fluxos de trabalho de desenvolvimento em 2025.
Visão Geral
O terminal Linux é a base para automação, gerenciamento de servidores e pipelines DevOps. Esta seção cobre comandos essenciais, permissões, monitoramento de processos, scripts Bash e recursos para prática. Você já completou navegação de diretórios, criação/remoção de arquivos e configuração de variáveis de ambiente. Vamos focar nos itens pendentes: permissões (chmod, sudo), monitoramento de processos (ps, kill, top), scripts Bash e recursos recomendados.

Comandos Linux
Comandos de Navegação

pwd - Mostra o diretório atual (ex.: /home/user).
ls - Lista arquivos e diretórios (ex.: ls -la para detalhes).
cd [diretório] - Navega para o diretório (ex.: cd Documents).
mkdir [diretório] - Cria um diretório (ex.: mkdir nova_pasta).

Status: Concluído ✅
Comandos de Manipulação de Arquivos

touch [arquivo] - Cria um arquivo vazio (ex.: touch novo_arquivo.txt).
cp [origem] [destino] - Copia arquivos/diretórios (ex.: cp file.txt backup/).
mv [origem] [destino] - Move ou renomeia (ex.: mv file.txt novo_nome.txt).
rm [arquivo] - Remove arquivos (ex.: rm file.txt).
rm -r [diretório] - Remove diretórios recursivamente (ex.: rm -r pasta).

Status: Concluído ✅
Comandos de Sistema

uname -a - Mostra informações do sistema (ex.: kernel, versão).
df -h - Exibe uso de disco em formato legível (ex.: 50GB livres).
top - Monitora processos em tempo real (pressione q para sair).

Status: Parcial (foco em top abaixo).
Permissões

chmod [permissões] [arquivo] - Altera permissões (ex.: chmod 755 script.sh).
chown [usuário:grupo] [arquivo] - Altera proprietário (ex.: chown user:group file.txt).
sudo [comando] - Executa como administrador (ex.: sudo apt update).

Status: Pendente ☐
Rede

ping [endereço] - Testa conectividade (ex.: ping google.com).
ifconfig ou ip addr - Exibe configurações de rede (ex.: IP local).

Status: Não iniciado (será abordado na Seção 3).
Outros

man [comando] - Mostra o manual (ex.: man chmod).
echo [texto] - Exibe texto (ex.: echo "Olá").
grep [padrão] [arquivo] - Busca padrões (ex.: grep "error" log.txt).

Nota: Use sudo com cuidado para comandos que exigem privilégios de administrador.

Progresso e Tarefas
Navegar Diretórios

Status: Concluído ✅
Comandos:
cd nome_da_pasta - Navega para uma pasta.
ls - Lista arquivos.
ls -la - Lista com detalhes (inclui arquivos ocultos).
mkdir nova_pasta - Cria uma pasta.


Explicação: Navegação é a base para gerenciar arquivos no Linux. O comando ls -la é útil para ver permissões e arquivos ocultos (ex.: .env).

Criar e Deletar Arquivos

Status: Concluído ✅
Comandos:
touch novo_arquivo.txt - Cria arquivo vazio.
rm arquivo.txt - Remove arquivo.
rm -r pasta - Remove pasta e conteúdo.


Explicação: Esses comandos são essenciais para gerenciar arquivos em projetos, como criar scripts ou limpar diretórios temporários.

Modificar Permissões com chmod e Usar sudo

Status: Pendente ☐
Comandos:
chmod +x script.sh - Torna um arquivo executável.
chmod 755 arquivo - Define permissões rwxr-xr-x (leitura/escrita/execução para dono, leitura/execução para grupo/outros).
sudo comando - Executa como administrador.
sudo apt update - Exemplo de atualização de pacotes.


Explicação:
Permissões controlam acesso a arquivos/diretórios. Ex.: rwxr-xr-x significa dono (rwx), grupo (r-x), outros (r-x).
Números: r=4, w=2, x=1. Ex.: 755 = rwx (7) para dono, r-x (5) para grupo/outros.
sudo dá privilégios de root, necessário para ações como instalar pacotes ou editar arquivos em /etc.


Contexto 2025: Permissões são cruciais em servidores (ex.: AWS EC2) e pipelines CI/CD, onde scripts precisam de permissões específicas.
Tarefa:
Crie um arquivo teste.sh com touch teste.sh.
Torne-o executável: chmod 755 teste.sh.
Verifique permissões: ls -l teste.sh.
Use sudo para criar /etc/meu_teste.txt (sudo touch /etc/meu_teste.txt).
Responda (2-3 frases): O que acontece se tentar criar /etc/meu_teste.txt sem sudo? Por que sudo é necessário?



Monitorar Processos

Status: Pendente ☐
Comandos:
ps aux - Lista todos os processos (usuário, PID, CPU, memória).
top - Monitora processos em tempo real.
kill PID - Encerra um processo.
kill -9 PID - Força encerramento (use com cuidado).


Explicação:
Processos são programas em execução, identificados por um PID (ex.: 1234).
ps aux mostra detalhes de todos os processos.
top exibe uso de CPU/memória em tempo real (pressione q para sair).
kill encerra processos; -9 (SIGKILL) é agressivo, podendo causar perda de dados.


Contexto 2025: Monitorar processos é vital para depurar servidores ou containers Docker sobrecarregados (ex.: vazamento de memória em apps de IA).
Tarefa:
Execute top, identifique o processo com maior uso de CPU, anote seu PID e nome.
Crie um processo com sleep 500 &, encontre seu PID (ps aux | grep sleep), e encerre com kill <PID>.
Responda (1-2 frases): Qual processo usava mais CPU? Como o kill afetou o sleep?



Escrever um Script Bash Simples

Status: Pendente ☐
Comandos:echo '#!/bin/bash' > meu_script.sh
echo 'echo "Olá, mundo!"' >> meu_script.sh
chmod +x meu_script.sh
./meu_script.sh


Explicação:
Scripts Bash automatizam tarefas (ex.: backups, configurações).
Começam com #!/bin/bash para indicar o interpretador.
Exemplo: Um script que lista arquivos e cria uma pasta.
Use variáveis (NOME="teste"), condicionais (if), loops (for).


Contexto 2025: Scripts Bash são usados em pipelines CI/CD (ex.: GitHub Actions) e automação de servidores.
Tarefa:
Crie um script logs_processos.sh que:
Crie uma pasta logs (mkdir -p logs).
Liste os 5 processos mais recentes (ps aux | head -n 5 > logs/processos.txt).
Exiba “Processos salvos em logs/processos.txt” (echo).


Torne executável (chmod +x logs_processos.sh) e execute (./logs_processos.sh).
Compartilhe o código e confirme se funcionou (1-2 frases).



Configurar Variáveis de Ambiente em um Arquivo .env

Status: Concluído ✅
Comandos:echo "API_KEY=123456" > .env
echo "DB_HOST=localhost" >> .env
cat .env
export $(cat .env | xargs)  # Carrega variáveis no shell


Explicação: Variáveis de ambiente armazenam configurações (ex.: chaves de API). O arquivo .env é comum em projetos Node.js, e export as torna disponíveis no shell.


Recursos Recomendados

Curso “Linux Basics: The Command Line Interface” no Coursera:
Status: Pendente ☐
Link: https://www.coursera.org/learn/linux-basics
Descrição: Curso prático sobre comandos Linux, incluindo permissões e processos. Faça no modo gratuito (audit). ~2-3 horas.
Tarefa: Complete 1-2 módulos (ex.: permissões, processos). Resuma 1 aprendizado (1-2 frases).


OverTheWire Bandit:
Status: Pendente ☐
Link: https://overthewire.org/wargames/bandit/
Descrição: Jogo interativo com desafios de terminal (ex.: ssh, chmod). Comece com níveis 0-5.
Tarefa: Complete níveis 0-5 (use ssh bandit0@bandit.labs.overthewire.org -p 2220, senha: bandit0). Resuma 1 desafio (1-2 frases).


Livro The Linux Command Line por William Shotts:
Status: Pendente ☐
Link: http://linuxcommand.org/tlcl.php (PDF gratuito)
Descrição: Guia completo sobre o terminal Linux. Capítulos 1-5 cobrem permissões, processos e scripts.
Tarefa: Leia capítulos 1-3. Resuma 1 conceito (1-2 frases).




Tarefas de Casa (Prazo: 5-7 Dias)

Permissões com chmod e sudo:
Crie teste.sh, aplique chmod 755, verifique com ls -l.
Use sudo para criar /etc/meu_teste.txt.
Responda (2-3 frases): O que acontece sem sudo? Por que é necessário?


Monitorar Processos:
Use top, anote PID/nome do processo com maior CPU.
Crie sleep 500 &, encontre PID, encerre com kill.
Responda (1-2 frases): Qual processo usava mais CPU? Como o kill afetou o sleep?


Script Bash:
Crie logs_processos.sh (cria logs, lista 5 processos, salva em arquivo).
Compartilhe o código e confirme se funcionou (1-2 frases).


Recursos:
Complete 1-2 módulos no Coursera.
Jogue níveis 0-5 do Bandit.
Leia capítulos 1-3 do The Linux Command Line.
Responda (1-2 frases): Qual recurso foi mais útil e por quê?



Entrega: Responda aqui ou crie um Gist no GitHub com respostas, código do script e confirmações. Inclua dúvidas ou problemas.

Dicas para o Sucesso

Ambiente: Use a VM Ubuntu da Seção 1. Alternativas: WSL2 (wsl --install) ou macOS Terminal.
Cronograma: 1-2 horas/dia. Ex.: permissões num dia, script no outro.
Depuração: Se houver “Permission denied”, verifique com ls -l ou use sudo.
Contexto 2025: Esses comandos preparam para automação em DevOps (Seção 19) e gerenciamento de nuvens (Seção 20).
Prática Extra: Experimente htop (instale com sudo apt install htop) e chown (ex.: sudo chown user:user arquivo).
