32 linhas

Kernel -> núcleo do SO que controla hardware, memória, processos e dispositivos.
System Calls -> ponte segura que permite aos programas pedir recursos ao kernel.
Scheduler -> agendador que decide qual processo usa a CPU e por quanto tempo.
Windows x Linux x macOS -> Windows (compatibilidade/jogos), Linux (servidores/open-source/dev), macOS (estabilidade/ecossistema Apple).
Processo -> programa em execução com memória e recursos próprios isolados.
Thread -> menor unidade de execução dentro de um processo que compartilha a mesma memória.
Concorrência e Sincronização -> execução intercalada de tarefas usando locks/mutexes para evitar conflito de dados.
Stack x Heap -> Stack guarda variáveis locais e chamadas (rápida/fixa); Heap guarda dados dinâmicos (maior/manual ou GC).
Memória Virtual e Paginação -> usa o disco como extensão da RAM dividindo a memória em blocos (páginas).
Cache -> memória ultrarrápida entre CPU e RAM para evitar acessos lentos ao que se repete.
Diretórios e Permissões -> árvore de pastas (no Linux tudo parte de /) com controle de leitura (r), escrita (w) e execução (x).
NTFS, FAT32 e EXT4 -> NTFS (padrão Windows), FAT32 (compatível, limite de 4 GB por arquivo), EXT4 (padrão Linux).
Partições e Backup -> divisões lógicas do disco (ex.: / e /home) somadas a cópias de segurança regulares.
Bash/Zsh e Pipes -> interpretadores de comando; o pipe (|) envia a saída de um comando como entrada do próximo.
Redirecionamento -> > sobrescreve arquivo, >> anexa ao final e 2> captura erros.
Shell Scripting -> automação de tarefas combinando comandos, variáveis, loops (for/while) e funções.
Usuários, Grupos e sudo -> controle de acesso multiusuário; sudo eleva privilégios para tarefas administrativas.
Gerenciadores de Pacotes -> apt (nativo Debian/Ubuntu), snap e flatpak (pacotes isolados com dependências próprias).
systemd -> gerenciador de boot e serviços (systemctl start/enable/status).
Logs e Processos -> registros de sistema (journalctl, /var/log) e monitoramento em tempo real (ps, top/htop).
Hypervisor -> software que cria e gerencia VMs; Tipo 1 (bare-metal, ex.: Proxmox, Hyper-V) e Tipo 2 (sobre SO, ex.: VirtualBox, VMware, UTM).
Snapshot x Clone -> snapshot salva um ponto de retorno rápido; clone cria uma cópia independente da VM.
Rede em VMs -> NAT (compartilha IP do host), Bridge (entra direto na rede local) e Port Forwarding (redireciona portas host → VM).
Dual Boot -> dois SOs no mesmo disco escolhendo qual iniciar na tela do bootloader (GRUB).
Troubleshooting de Boot/Disco -> checar partições/GRUB em falha de boot e usar df -h / du -sh quando o disco enche.
Troubleshooting de Rede -> testar conectividade e portas com ip a, ping, curl e ss -tulnp.
Vagrant -> ferramenta que automatiza a criação de VMs reproduzíveis via arquivo de configuração (Vagrantfile).
Documentação no GitHub -> registrar passos de lab, scripts .sh e configurações de VM em README.md versionado.