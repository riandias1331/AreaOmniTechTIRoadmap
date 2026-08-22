Plano de Aprendizado

Tempo Estimado: 4-6 horas no total (divididas em alguns dias, se preferir).
Ferramentas Necessárias:

Um terminal Linux (use a VM Ubuntu configurada na Seção 1, ou instale o WSL2 no Windows, ou use macOS Terminal, que é semelhante).
Conta no Coursera (para o curso gratuito).
Navegador para acessar OverTheWire Bandit.


Abordagem:

30% teoria (explicações e leituras).
50% prática (exercícios no terminal).
20% revisão (tarefas e projetos).


Objetivo: Dominar o terminal Linux para gerenciar sistemas, automatizar tarefas e se preparar para fluxos de DevOps.
Idioma: Explicações em português claro, mantendo comandos Linux em inglês (padrão da área).


1. Modificar Permissões com chmod e Usar sudo
Por que isso é importante?
Permissões controlam quem pode acessar ou modificar arquivos, essencial para segurança em servidores Linux em 2025. O sudo permite executar comandos com privilégios de administrador, como instalar softwares ou alterar configurações críticas.
Explicação

Permissões no Linux:

Arquivos e diretórios têm permissões para três grupos: usuário (dono), grupo (usuários associados), e outros (todos os demais).
Tipos de permissões: leitura (r), escrita (w), execução (x).
Representação: Ex.: rwxr-xr-x significa:

Usuário: rwx (leitura, escrita, execução).
Grupo: r-x (leitura, execução, sem escrita).
Outros: r-x (leitura, execução).


Números: r=4, w=2, x=1. Ex.: 755 = rwx (7) para usuário, r-x (5) para grupo e outros.


Comando chmod:

Altera permissões. Ex.: chmod 755 script.sh torna um arquivo executável para todos, mas editável só pelo dono.
Modo simbólico: chmod u+x script.sh adiciona execução para o usuário.


Comando sudo:

Executa comandos como administrador (root). Ex.: sudo apt update atualiza pacotes.
Cuidado: Usar sudo incorretamente pode danificar o sistema (ex.: sudo rm -rf / apaga tudo!).


Contexto 2025: Permissões são cruciais em servidores de nuvem (ex.: AWS EC2) e pipelines CI/CD, onde scripts precisam de permissões específicas.

Prática

Verificar Permissões:

No terminal, crie um arquivo: touch teste.txt.
Veja permissões: ls -l. Saída: ex.: -rw-rw-r-- (usuário/grupo: leitura+escrita, outros: leitura).


Alterar Permissões com chmod:

Torne o arquivo executável: chmod +x teste.txt.
Verifique: ls -l (deve mostrar -rwxrwxr-x).
Use modo numérico: chmod 644 teste.txt (leitura+escrita para usuário, leitura para grupo/outros).


Usar sudo:

Tente instalar um pacote: sudo apt install -y htop (instala o htop, ferramenta de monitoramento).
Digite sua senha quando solicitado.



Tarefa

Crie um arquivo meu_script.sh, torne-o executável com chmod 755, e verifique com ls -l.
Use sudo para criar um arquivo em /etc/teste.txt (ex.: sudo touch /etc/teste.txt).
Responda (2-3 frases): O que acontece se você tentar criar /etc/teste.txt sem sudo? Por que o sudo é necessário?


2. Monitorar Processos com ps, kill e top
Por que isso é importante?
Monitorar processos ajuda a gerenciar recursos e depurar problemas (ex.: um app consumindo muita CPU). Em 2025, isso é vital para servidores, containers Docker e aplicações de IA que podem sobrecarregar sistemas.
Explicação

Processos: Programas em execução no Linux. Cada um tem um PID (identificador único).
Comando ps:

Lista processos. Ex.: ps aux mostra todos os processos (usuário, PID, CPU, memória).


Comando kill:

Encerra processos pelo PID. Ex.: kill 1234 (sinal padrão) ou kill -9 1234 (força encerramento).
Cuidado: -9 (SIGKILL) pode causar perda de dados se o processo estiver escrevendo.


Comando top:

Monitora processos em tempo real (como o Gerenciador de Tarefas do Windows).
Mostra CPU, memória, PIDs. Pressione q para sair.


Contexto 2025: Monitorar processos é essencial para otimizar servidores em nuvem (ex.: identificar um container Docker com vazamento de memória).

Prática

Listar Processos:

Rode ps aux | less para ver todos os processos (use setas para navegar, q para sair).
Identifique o PID de um processo como bash.


Usar top:

Execute top e observe a coluna %CPU. Note processos que consomem mais recursos.
Pressione f para gerenciar colunas, adicione “MEM” se quiser.


Encerrar um Processo:

Abra um segundo terminal (Ctrl+Alt+T).
Rode sleep 1000 & (cria um processo inativo).
Veja o PID com ps aux | grep sleep.
Encerre: kill <PID> (substitua pelo número do PID).



Tarefa

Execute top, identifique o processo que mais usa CPU, anote seu PID e nome.
Crie um processo sleep 500 &, encontre seu PID e encerre com kill.
Responda (1-2 frases): Qual processo usava mais CPU? Como o kill afetou o sleep?


3. Escrever um Script Bash Simples (Automatizar uma Tarefa)
Por que isso é importante?
Scripts Bash automatizam tarefas repetitivas, como backups ou configurações de servidores. Em 2025, são amplamente usados em pipelines CI/CD (ex.: GitHub Actions) e gerenciamento de containers.
Explicação

Bash: Shell padrão do Linux (interpretador de comandos).
Scripts Bash: Arquivos com comandos Linux executados sequencialmente. Começam com #!/bin/bash.
Exemplo Simples:
bash#!/bin/bash
echo "Iniciando backup..."
mkdir -p backup
cp *.txt backup/
echo "Backup concluído!"

Salve como backup.sh, torne executável (chmod +x backup.sh), execute (./backup.sh).


Conceitos:

Variáveis: NOME="teste".
Condicionais: if [ -d "backup" ]; then echo "Existe"; fi.
Loops: for i in *.txt; do cp $i backup/; done.



Prática

Criar um Script:

Crie um arquivo: touch meu_script.sh.
Edite com nano meu_script.sh (ou VS Code).
Adicione:
bash#!/bin/bash
echo "Listando diretórios..."
ls -l
echo "Criando pasta teste..."
mkdir teste
echo "Processos ativos:"
ps aux | head -n 5

Salve (Ctrl+O, Enter, Ctrl+X no nano).


Executar:

Torne executável: chmod +x meu_script.sh.
Execute: ./meu_script.sh.



Tarefa

Escreva um script Bash que:

Crie uma pasta chamada logs.
Liste os 5 processos mais recentes (ps aux | head -n 5 > logs/processos.txt).
Exiba “Processos salvos em logs/processos.txt”.


Torne o script executável e teste.
Compartilhe o código do script e confirme se funcionou (1-2 frases).


4. Recursos Recomendados
Por que isso é importante?
Esses recursos oferecem prática interativa e teoria para solidificar seu domínio do terminal, preparando você para fluxos de trabalho avançados em 2025.
Detalhes

Curso “Linux Basics: The Command Line Interface” no Coursera:

Acesse coursera.org, pesquise “Linux Basics: The Command Line Interface” (oferecido por instituições como University of Colorado).
Faça o modo gratuito (audit). Cobre comandos como chmod, ps, e scripts.
Leva ~2-3 horas.


OverTheWire Bandit:

Jogo prático em overthewire.org/wargames/bandit/.
Níveis 0-10 ensinam comandos Linux via desafios (ex.: usar ssh, cat, permissões).
Use o terminal da sua VM Ubuntu (ou ssh no Windows/macOS).


Livro The Linux Command Line por William Shotts:

Baixe o PDF gratuito em linuxcommand.org/tlcl.php.
Leia os capítulos 1-5 (navegação, permissões, processos, scripts). ~1-2 horas.



Tarefa

Complete 1-2 módulos do curso Coursera (ex.: permissões, processos).
Jogue os níveis 0-5 do Bandit (instruções no site, use ssh bandit0@bandit.labs.overthewire.org -p 2220, senha: bandit0).
Leia capítulos 1-3 do livro.
Responda (1-2 frases): Qual recurso achou mais útil e por quê?


Tarefas de Casa (Prazo: 5-7 Dias)

Permissões com chmod e sudo:

Crie meu_script.sh, aplique chmod 755, verifique com ls -l.
Use sudo para criar /etc/teste.txt.
Responda (2-3 frases): O que acontece sem sudo? Por que ele é necessário?


Monitorar Processos:

Use top, anote o PID/nome do processo com maior CPU.
Crie um processo sleep 500 &, encontre o PID, encerre com kill.
Responda (1-2 frases): Qual processo usava mais CPU? Como o kill afetou o sleep?


Script Bash:

Escreva o script descrito (cria logs, lista 5 processos, salva em arquivo).
Compartilhe o código e confirme se funcionou (1-2 frases).


Recursos:

Complete 1-2 módulos no Coursera.
Jogue níveis 0-5 do Bandit.
Leia capítulos 1-3 do The Linux Command Line.
Responda (1-2 frases): Qual recurso foi mais útil e por quê?



Entrega: Responda aqui ou crie um Gist no GitHub com suas respostas, código do script, e confirmações. Inclua dúvidas ou problemas.

Dicas para o Sucesso

Ambiente: Use a VM Ubuntu da Seção 1. Se não configurou, instale o WSL2 no Windows (wsl --install) ou use o Terminal no macOS.
Cronograma: Dedique 1-2 horas por dia. Ex.: permissões num dia, script no outro.
Depuração: Se um comando falhar (ex.: Permission denied), verifique permissões com ls -l ou use sudo.
Contexto 2025: Esses comandos são a base para automação em DevOps (Seção 19) e gerenciamento de servidores em nuvem (Seção 20).
Prática Extra: Tente comandos como chown (mudar dono) ou htop (versão avançada do top).

Perguntas:

Você está usando a VM Ubuntu da Seção 1 ou outro ambiente (ex.: WSL, macOS)?
Qual tópico te interessa mais (ex.: scripts Bash, monitoramento)?
Alguma dificuldade inicial ou preferência (ex.: mais exemplos, explicações)?