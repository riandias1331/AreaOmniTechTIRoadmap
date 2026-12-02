# Arquitetura de Sistemas Operacionais

## Camadas do SO
- **Hardware:** CPU, memória, dispositivos
- **Kernel:** comunicação direta com hardware
- **Interface de Sistema:** APIs e chamadas de sistema
- **Aplicações:** programas do usuário

## Modelos de arquitetura
- **Monolítica**
- **Microkernel**
- **Híbrida**

## Estruturas comuns
- Gerenciamento de processos
- Gerenciamento de memória
- Sistemas de arquivos
- Gerenciamento de dispositivos


# Arquitetura de Sistemas Operacionais

## Camadas de um Sistema Operacional
1. **Hardware:** CPU, memória, discos, dispositivos de entrada/saída  
2. **Kernel:** Comunicação direta com hardware; gerencia processos, memória, I/O  
3. **Interface de Sistema:** APIs, chamadas de sistema (`syscall`)  
4. **Aplicações do Usuário:** Programas que usam APIs e serviços do SO  

## Modelos de arquitetura
| Modelo       | Descrição | Exemplo |
|--------------|-----------|---------|
| **Monolítica** | Kernel único, rápido, funções integradas | Linux, Unix |
| **Microkernel** | Kernel mínimo, serviços fora do núcleo | Minix, QNX |
| **Híbrida** | Combinação dos dois | Windows NT, macOS |

## Estruturas comuns
- **Gerenciamento de processos:** filas de execução, threads, escalonamento  
- **Gerenciamento de memória:** física, virtual, caches, segmentação  
- **Sistemas de arquivos:** hierarquia, permissões, journaling  
- **Gerenciamento de dispositivos:** drivers, controladores  

## Exemplos práticos
- Comando Linux `top` mostra processos e uso de CPU/memória  
- Comando `free -h` mostra memória física e swap  

## Referências
- [Operating System Concepts – Silberschatz](https://www.os-book.com)
- [Linux Architecture](https://www.tldp.org/LDP/tlk/kernel/processes.html)
