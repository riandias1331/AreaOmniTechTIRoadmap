# Kernel
O núcleo do sistema. Controla tudo: CPU, memória, drivers, segurança.
## O que é o Kernel
O kernel é o núcleo do sistema operacional, responsável por gerenciar recursos de hardware e software.
O kernel é o núcleo do sistema operacional, responsável por intermediar o acesso entre **software e hardware**, garantindo que os recursos do sistema sejam usados de forma segura e eficiente.

## Funções principais
- Gerenciamento de processos
- Gerenciamento de memória
- Gerenciamento de dispositivos
- Gerenciamento de arquivos
- Comunicação entre processos

## Tipos de Kernel
- **Monolítico:** todas as funções do SO em um único módulo (ex: Linux tradicional)
- **Microkernel:** funções essenciais apenas, módulos extras como processos separados (ex: Minix)
- **Híbrido:** mistura dos dois (ex: Windows NT)



## Funções principais do Kernel
| Função                | Descrição |
|----------------------|-----------|
| Gerenciamento de processos | Cria, executa, pausa e encerra processos e threads. |
| Gerenciamento de memória | Controla alocação de memória física e virtual, paginação e swap. |
| Gerenciamento de dispositivos | Interface com dispositivos de entrada/saída (drivers). |
| Sistema de arquivos | Criação, leitura, escrita e exclusão de arquivos. |
| Comunicação entre processos (IPC) | Permite troca de informações entre processos (pipes, sinais, sockets). |

## Tipos de Kernel
| Tipo         | Características | Exemplos |
|--------------|----------------|----------|
| **Monolítico** | Todas as funções do SO em um único módulo; rápido, mas menos modular | Linux tradicional, Unix |
| **Microkernel** | Apenas funções essenciais no kernel; drivers e serviços fora do kernel | Minix, QNX |
| **Híbrido** | Combina monolítico e microkernel; desempenho e modularidade | Windows NT, macOS |

## Exemplos práticos
- **Linux:** kernel monolítico modular; suporta módulos carregáveis (`modprobe`)  
- **Windows NT:** kernel híbrido, separa subsistemas como Win32, POSIX, drivers  

## Referências
- [Operating System Concepts – Silberschatz](https://www.os-book.com)
- [Linux Kernel Documentation](https://www.kernel.org/doc/)

