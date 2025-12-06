# Deep Dive: How Operating Systems Work

## Kernel
- Núcleo que gerencia CPU, memória e dispositivos
- Pode ser monolítico, microkernel ou híbrido

## Processos
- Execução de programas
- Estados: novo, pronto, em execução, bloqueado, terminado
- Threads: unidades de execução dentro de um processo

## Memória
- **Memória física:** RAM
- **Memória virtual:** abstração que permite mais memória que a física
- **Cache:** memória rápida próxima ao processador

## File Systems
- Estruturas de diretórios
- Tipos: FAT, NTFS, ext4
- Permissões: leitura, escrita, execução

## Scheduler (Escalonador)
- Define qual processo recebe CPU
- Políticas: FIFO, Round Robin, Prioridade, Multinível

# Deep Dive: How Operating Systems Work

## Kernel
- Núcleo do SO, gerencia hardware e software  
- Tipos: monolítico, microkernel, híbrido  
- **Exemplo prático:** `lsmod` no Linux lista módulos carregados no kernel

## Processos
- Execução de programas com estado: novo, pronto, em execução, bloqueado, terminado  
- **Threads:** unidades menores dentro de um processo  
- Escalonamento: Round Robin, FIFO, Prioridade, Multinível  
- **Exemplo:** `ps -ef` mostra processos ativos  

## Memória
- **Física:** RAM  
- **Virtual:** abstração que permite mais memória que a física  
- **Cache:** memória rápida perto da CPU  
- Técnicas: paginação, segmentação, swapping  
- **Exemplo:** `free -h` e `vmstat` no Linux  

## File Systems
- Estrutura de diretórios e permissões (r, w, x)  
- Tipos: FAT, NTFS, ext4, Btrfs  
- Journaling: garante integridade após falhas  
- **Exemplo:** `ls -l` mostra permissões de arquivos  

## Scheduler (Escalonador)
- Determina qual processo recebe CPU  
- Políticas: FIFO, Round Robin, Prioridade, Multinível  
- **Exemplo prático:** `top` ou `htop` para visualizar prioridades de processos  

## Referências e links úteis
- [Operating System Concepts – Silberschatz](https://www.os-book.com)
- [Linux Kernel Archives](https://www.kernel.org)
- [Tanenbaum – Modern Operating Systems](https://www.pearson.com)
