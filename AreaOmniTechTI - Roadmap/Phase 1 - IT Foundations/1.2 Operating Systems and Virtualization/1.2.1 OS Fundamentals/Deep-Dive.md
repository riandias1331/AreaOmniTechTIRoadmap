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








# 🔬 Deep Dive: How Operating Systems Work
## Kernel, Processos, Memória, Filesystems, Scheduler

---

## 1. O que é um Sistema Operacional?

Um SO é um **gerenciador de recursos** que fornece interface entre hardware e aplicações.

```
┌────────────────────────┐
│   Aplicações (apps)    │
├────────────────────────┤
│  Sistema Operacional   │
│   (Kernel)             │
├────────────────────────┤
│   Hardware (CPU, RAM)  │
└────────────────────────┘
```

---

## 2. Kernel — O coração do SO

### 2.1 O que é?
Programa especial que roda com privilégios total (modo kernel).
Gerencia: processos, memória, I/O, interrupts.

### 2.2 Dois modos de operação

**User mode** (limitado):
- Aplicações comuns rodando aqui.
- Acesso: memória própria, chamadas sistema limitadas.

**Kernel mode** (total acesso):
- Código do SO.
- Acesso: toda RAM, todos periféricos.

```
User app → syscall → Kernel mode → Retorna
   (user)  (trap)     (privilegiado) (retorna)
```

### 2.3 System calls
Interface entre user e kernel.

```
Exemplos: open(), read(), write(), fork(), exit()

User program:
    int fd = open("/arquivo.txt", O_RDONLY);
    
Internamente:
    Trap → Kernel → syscall handler → retorna fd
```

---

## 3. Gerenciamento de Processos

### 3.1 Ciclo de vida
```
Nascimento → Ready → Running → Blocked → Terminated
(fork)      (wait)  (exec)   (I/O)    (exit)
```

### 3.2 Tabela de processos
Kernel mantém tabela de todos processos.

```
PID | Estado | Priority | Memory | ...
1   | Ready  | 10       | 4MB    |
2   | Running| 5        | 8MB    |
3   | Blocked| 15       | 2MB    |
```

### 3.3 Context switching
Kernel salva estado de processo A e carrega processo B.

```
1. Salvar registradores, PC, stack pointer do A
2. Atualizar PCB de A
3. Atualizar PCB de B
4. Carregar registradores, PC de B
5. Retomar B onde parou
```

---

## 4. Gerenciamento de Memória

### 4.1 Endereçamento virtual
Cada processo vê memória própria (0 a 4GB em 32-bit).

```
Processo A (virtual):       Processo B (virtual):
0x00000 ─┐                  0x00000 ─┐
         │ Stack            
         │ ↓                         │ Stack
         │ (cresce down)            │
         │                          │
         │ Heap            ───→    │ Heap
         │ ↑                  
         │ (cresce up)     
         │ Data
0xFFFF0 ─│ Code             0xFFFF0 ─│
         
        (virtual)                (virtual)

    Ambas mapeadas para RAM física diferente
```

### 4.2 Tradução de endereços (MMU)
**Memory Management Unit** traduz virtual → físico.

```
CPU solicita: endereço virtual 0x1000
MMU: 0x1000 (processo A) → 0x5000 (RAM física)
```

### 4.3 Paginação
Divide memória em "páginas" (ex: 4KB).

```
RAM física:
┌──────────────────┐
│ Página 0 (4KB)   │
├──────────────────┤
│ Página 1 (4KB)   │
├──────────────────┤
│ Página 2 (4KB)   │
└──────────────────┘

Pode estar em RAM ou disco (swap)
```

### 4.4 Page table
Kernel mantém tabela que mapeia página virtual → física.

```
Virtual page | Valid | Physical page | Dirty | Writable
0           | 1     | 5             | 0     | 1
1           | 1     | 2             | 1     | 1
2           | 0     | (em swap)     | -     | -
```

---

## 5. Sistema de Arquivos

### 5.1 Estrutura hierárquica
```
/
├── bin/       (executáveis)
├── etc/       (configuração)
├── home/      (usuários)
├── var/       (logs, temp)
└── usr/       (aplicações)
```

### 5.2 Inode
Arquivo no disco é uma "inode" (metadados + data blocks).

```
Inode:
├── Permissions (755)
├── Owner
├── Size
├── Last modified
└── Pointers to data blocks [1, 5, 7, 12]

Data blocks:
[1]: 4KB de conteúdo
[5]: 4KB de conteúdo
[7]: 4KB de conteúdo
[12]: 4KB de conteúdo
```

### 5.3 Diretório
Arquivo especial que mapeia nomes → inodes.

```
arquivo.txt → inode 42
pasta/      → inode 15
outro.bin   → inode 98
```

### 5.4 Operações básicas
```c
fd = open("arquivo.txt", O_RDONLY);
// Kernel: busca inode, valida permissões

read(fd, buffer, 1024);
// Kernel: lê data blocks, retorna dados

close(fd);
// Kernel: atualiza file descriptor table
```

---

## 6. Scheduler (CPU Scheduling)

### 6.1 Decisão: qual processo roda?
Kernel scheduler decide baseado em:
- Prioridade
- Fairness
- Tempo de I/O

### 6.2 Algoritmo: CFS (Linux)
- Red-black tree de processos ready.
- Cada processo recebe "virtual runtime".
- Menor virtual runtime roda próximo.

```
Red-black tree:
           [A (vruntime=100)]
          /                \
    [B (vruntime=80)]   [C (vruntime=120)]

Próximo: B (menor vruntime)
```

### 6.3 Preemption
Quantum expira → context switch obrigatório.

```
1. Timer interrupt
2. Kernel sava estado de processo A
3. Scheduler escolhe processo B
4. Kernel restaura estado de B
5. Retorna para B
```

---

## 7. I/O Management

### 7.1 Dispositivos (discos, rede, etc.)
SO comunica com periféricos via:
- Port-mapped I/O
- Memory-mapped I/O
- DMA (Direct Memory Access)

### 7.2 Interrupts
Hardware avisa kernel quando algo acontece.

```
Usuário aperta Ctrl+C
    ↓
Teclado gera interrupt
    ↓
Kernel para tudo, executa ISR (interrupt handler)
    ↓
ISR processa sinal (ex: SIGINT)
    ↓
Retorna de interrupt
```

### 7.3 Buffering e caching
SO copia dados para buffer (faster I/O).

```
Aplicação → [Buffer] → Disco
            (cache)
```

---

## 8. Proteção e segurança

### 8.1 Modo dual (User vs Kernel)
Protege kernel contra aplicações maliciosas.

### 8.2 Memory protection
Processo não pode acessar memória de outro.

```
Processo A tenta acessar memória de B:
    ↓
MMU: "Não!" (page fault)
    ↓
Kernel envia SIGSEGV → processo termina
```

### 8.3 Permissões de arquivo
```bash
rwxr-xr-x
│││└└└└└└ owner, group, others
│││       read, write, execute

755 = rwxr-xr-x (dono full, outros read/exec)
```

---

## 9. Boot sequence (como SO inicia?)

```
1. BIOS/UEFI inicia
2. Bootloader (GRUB) carregado
3. Kernel carregado em RAM
4. Kernel inicializa hardware (MMU, interrupts)
5. Init process (PID 1) inicia
6. Init carrega serviços
7. Login prompt aparece
```

---

## 10. Visualizar SO em ação (comandos Linux)

```bash
# Ver processos
ps aux
top
htop

# Ver memória
free -h
vmstat

# Ver I/O
iostat
iotop

# Ver syscalls
strace ls

# Ver scheduler
cat /proc/sched_debug

# Ver interrupções
cat /proc/interrupts
```

---

## 📌 Resumo conceitual

| Componente | Função |
|---|---|
| **Kernel** | Gerencia recursos, roda em modo privilegiado |
| **Processos** | Instâncias de programas com memória isolada |
| **Threads** | Executores leves que compartilham memória |
| **MMU** | Traduz endereços virtuais para físicos |
| **Scheduler** | Decide qual processo roda quando |
| **Filesystem** | Organiza dados em disco |
| **Interrupts** | Avisa kernel de eventos |
| **Proteção** | Isola processos e kernel |

---

## 📖 Próximos passos

- Leia: "Operating Systems: Three Easy Pieces" (free online)
- Experimente: write custom kernel module (Linux)
- Estude: kernel source code (Linux, Windows, macOS)
