15 conceitos de Linux do vídeo em formato Markdown:

O Terminal e o Shell: A janela onde você digita e o interpretador (como Bash ou Zsh) que lê e executa os comandos (0:34-1:41).
A Árvore de Arquivos: Toda a estrutura parte da raiz /, organizando pastas como /home, /etc, /usr/bin, /var, /tmp e /dev, onde discos são montados (1:42-2:43).
Caminhos (Paths): Endereços absolutos (a partir de /) ou relativos, atalhos como .., ~ e ., além da variável PATH onde o shell busca comandos (2:44-3:48).
Arquivos: Quase tudo no Linux é tratado como arquivo, incluindo arquivos comuns, arquivos virtuais do sistema e scripts executáveis (3:49-4:45).
Permissões: Controles de leitura (r), escrita (w) e execução (x) divididos entre dono, grupo e outros, ajustados com chmod (4:46-6:13).
Root e sudo: O superusuário (root, ID 0) e o comando sudo para executar ações administrativas com segurança (6:56-8:04).
Pacotes: Gerenciadores como apt, dnf e pacman que baixam e instalam programas e dependências de repositórios confiáveis (8:05-8:57).
Pipes (|): Encadeamento de comandos para enviar a saída de um programa diretamente como entrada do próximo (8:58-9:47).
Grep e find: Ferramentas de busca — grep procura texto dentro de arquivos e find localiza arquivos no sistema (9:48-10:39).
Processos: Programas em execução identificados por PID, monitorados com ps aux ou htop e encerrados com kill (10:40-11:38).
Serviços: Processos em segundo plano gerenciados pelo systemd via systemctl (11:39-12:38).
SSH: Conexão remota segura a outro servidor usando usuário, endereço e chaves criptográficas (12:39-13:47).
Portas: Numerais de rede que direcionam o tráfego para serviços específicos (como 22, 80, 443 e 5432) e diferenças entre 0.0.0.0 e 127.0.0.1 (13:48-15:00).
Scripts: Arquivos com sequência de comandos, variáveis, loops e condicionais para automatizar tarefas (15:01-16:00).
Logs: Registros de eventos e erros (em /var/log e journalctl) usados para diagnosticar falhas, como o erro 403 (16:01-17:39).