# 1º Semestre – Superfaculdade AreaTIOmnitech - Programação – AreaTI



Softwares:
Aplicativos: Programas, jogos e drivers.
Sistema Operacional (S.O.): Exemplo: Unix (primeiro S.O.).
Escalonador: Decide qual processo será executado.
BIOS: Inicia o S.O.


Sistema Operacional
Barramento PCI:
Exemplo de cálculo de largura de banda: 33 MHz x 32 bits / 8 = 132 MB/s
Monoprogramável: Executa um único programa por vez.
Multiprocessadores: Suporte para vários programas simultâneos.
Núcleo (Kernel): Gerencia tarefas, memórias e periféricos.




## 💻 1. Linguagens de Programação

### Classificação por Execução
* **Interpretadas:** Código executado em tempo real por um interpretador.
    * *Ex:* Python, JavaScript, PHP, Ruby.
* **Compiladas:** Traduzidas para linguagem de máquina antes da execução.
    * *Ex:* C, C++, Go, Rust.
* **Híbridas:** Traduzidas para *bytecode* e executadas em Máquina Virtual.
    * *Ex:* Java (JVM), C# (CLR).

### Resumo por Área de Atuação
| Área | Linguagens Principais |
| :--- | :--- |
| **Web** | JS, TS, Python, PHP, Ruby, Java, Go |
| **Games** | C++, C#, Python, JavaScript |
| **Data Science/IA** | Python, R, C++ |
| **Mobile** | Kotlin, Swift, React Native (JS), Java |
| **Cloud/Blockchain** | Go, Rust, Solidity, Python |
| **Sistemas** | C, C++, Rust |

---

## 🛠 2. Versionamento com Git (Comandos Essenciais)

* `git init`: Inicia repositório local.
* `git clone [url]`: Copia repositório remoto.
* `git status`: Verifica o estado dos arquivos.
* `git add .`: Adiciona arquivos ao *staging area*.
* `git commit -m "msg"`: Salva alterações localmente com uma mensagem.
* `git push`: Envia commits locais para o servidor (GitHub).
* `git pull`: Baixa e mescla atualizações do servidor.
* `git branch`: Gerencia ramificações.
* `git checkout [branch]`: Alterna entre ramificações.
* `git log` / `git diff`: Histórico e diferenças detalhadas de código.

---

## 📐 3. Paradigmas e Abstração

### Evolução (Gerações)
1.  **1ª Geração:** Máquina (Binário direto no hardware).
2.  **2ª Geração:** Baixo Nível (Assembly - mnemônicos).
3.  **3ª Geração:** Alto Nível (C, Java, Python - legível para humanos).
4.  **4ª Geração:** Muito Alto Nível (SQL - foco em dados).
5.  **5ª Geração:** IA e Lógica (Prolog - resolução de problemas).

### Paradigmas de Programação
* **Imperativo:** Foco no "como" (sequência de comandos que alteram o estado).
* **Declarativo:** Foco no "o quê" (especifica o resultado desejado).
* **Multiparadigma (Python):** Suporta Estruturado, POO, Funcional e Concorrente.

---

## 🧪 4. Lógica e Estrutura de Dados

### Variáveis e Tipos Primitivos
* `Int` (Inteiro), `Float` (Decimal), `String` (Texto), `Boolean` (True/False).

### Estruturas de Dados
* **Array/Lista:** Conjunto ordenado `[1, 2, 3]`.
* **Matriz:** Lista de listas `[[1,2], [3,4]]`.
* **Pilha (Stack):** LIFO (Last In, First Out).
* **Fila (Queue):** FIFO (First In, First Out).
* **Dicionário:** Mapeamento de Chave e Valor `{"nome": "Rian"}`.

### Operadores
* **Aritméticos:** `+`, `-`, `*`, `/`, `%` (resto da divisão).
* **Relacionais:** `==`, `!=`, `>`, `<`, `>=`, `<=`.
* **Lógicos:** `&&` (AND), `||` (OR), `!` (NOT).

### Programação Orientada a Objetos (POO)
* **Abstração:** Isolar as características essenciais de um objeto.
* **Encapsulamento:** Proteção de dados (detalhes internos ocultos).
* **Herança:** Objetos filhos herdam propriedades de objetos pais.
* **Polimorfismo:** Capacidade de um método ter diferentes implementações.

---

## 🧠 5. Pensamento Computacional
* **Decomposição:** Quebrar um problema grande em partes menores.
* **Reconhecimento de Padrões:** Identificar tendências ou similaridades.
* **Abstração:** Ignorar detalhes irrelevantes e focar no fundamental.
* **Algoritmos:** Desenvolver o passo a passo automatizado para a solução.

---

## ⚙️ 6. Fundamentos de Software e Hardware

### Unidades de Medida (Base $1024$)
* **1 Byte** = 8 bits
* **1 KB** = 1024 Bytes | **1 MB** = 1024 KB | **1 GB** = 1024 MB
* **1 TB** = 1024 GB | **1 PB** = 1024 TB

### Hardware e Imagem Digital
* **CPU:** Processador (cérebro do computador).
* **Pixel:** Menor unidade de uma imagem digital.
* **Megapixel:** 1.000.000 de pixels.
* **RGB / RGBA:** Red, Green, Blue (A = Alfa/Transparência).
* **PPI:** Pixels por polegada (densidade).

### Sistema Operacional (S.O.)
* **Kernel (Núcleo):** Gerencia hardware, memória e execução de tarefas.
* **Escalonador:** Define qual processo ganha tempo de CPU.
* **BIOS:** Primeiro software a rodar ao ligar o PC (inicia o S.O.).
* **Cálculo de Banda (Exemplo PCI):**
    $$33\text{ MHz} \times 32\text{ bits} / 8 = 132\text{ MB/s}$$
* **Tipos de S.O.:**
    * **Monoprogramável:** Um programa por vez.
    * **Multiprocessadores:** Múltiplos programas/processadores simultâneos.