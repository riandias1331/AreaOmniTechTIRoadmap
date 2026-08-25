## 1º Semestre – Superfaculdade AreaTIOmnitech: Hardware e Arquitetura – AreaTI

## 🖥️ 1. Configuração de Hardware (Exemplo Base)
**Modelo de Referência:** Intel Core i9-9900K

* **CPU:** Intel Core i9-9900K
    * **Núcleos/Threads:** 8 Cores / 16 Threads.
    * **Frequência:** Base 3.60 GHz | Turbo 5.00 GHz.
    * **Cache:** 16 MB Intel® Smart Cache.
    * **Barramento:** 8 GT/s | **TDP:** 95 W.
* **Placa-Mãe:** Central de conexão de todos os componentes.
* **RAM:** Suporte DDR4-2666 (Memória volátil).
* **GPU:** Unidade de Processamento Gráfico (Renderização e IA).

---

## ⚙️ 2. Componentes Principais do Sistema

### 🔹 CPU (Unidade Central de Processamento)
O "cérebro" do computador. Composto por:
1.  **ULA (Unidade Lógica e Aritmética):** Realiza cálculos matemáticos e lógicos.
2.  **UC (Unidade de Controle):** Gerencia e coordena as operações.
3.  **Registradores:** Memória ultrarrápida de nível interno.

### 🔹 Memória e Armazenamento
* **RAM (Memória Principal):** Volátil (perde dados ao desligar). Evolução: DDR1 → DDR5.
* **HD (Disco Rígido):** Mecânico, lento, alta capacidade.
* **SSD (Solid State Drive):** Sem partes móveis, muito mais rápido que o HD.

### 🔹 Outros Componentes
* **Placa-Mãe:** Interconecta CPU, RAM, GPU e periféricos.
* **Fonte de Energia:** Converte e distribui eletricidade.
* **Periféricos:**
    * **Entrada:** Teclado, Mouse, Tela Touch.
    * **Saída:** Monitor, Impressora, Alto-falantes (GPU é processamento de saída).

---

## 🏛️ 3. Base Computacional e Gerações

### Evolução do Hardware
1.  **Válvulas Termiônicas:** 1ª Geração.
2.  **Transistores:** Amplificadores de sinais eletrônicos.
3.  **Chips/Circuitos Integrados:** Miniaturização de componentes (resistores, diodos).
4.  **Microprocessadores:** Gerenciamento centralizado em um único chip.

### Conceitos de Processamento
* **Clock:** Velocidade da CPU medida em Hertz (Hz).
* **Thread:** Menor unidade de processamento que pode ser executada de forma independente.
* **Ciclo de Instrução:** Sequência de operações que a CPU realiza para processar cada comando.

---

## 🚍 4. Sistema e Barramentos
* **Barramento de Dados:** Transporta a informação real.
* **Barramento de Endereço:** Indica para onde o dado deve ir (origem/destino).
* **Barramento de Controle:** Gerencia o fluxo e a prioridade dos outros barramentos.

**Fluxo de Dados:**
`Dados (Bruto)` → `Processamento (Data Processing)` → `Informação (Extraída)`

---

## 📶 5. Hierarquia de Memórias
*Quanto mais alto na pirâmide, mais rápido e mais caro é o bit.*



1.  **Registradores** (Topo - Interno à CPU)
2.  **Cache** (L1 → L2 → L3 → L4)
3.  **Memória Principal** (RAM)
4.  **Memória Secundária** (SSD/HD)

---

## 🚀 6. Processamento Avançado e Arquitetura

### Estruturas de Performance
* **Superescalar:** Executa várias instruções em um único ciclo de clock.
* **Hyper-threading:** Simulação de núcleos lógicos extras para melhor uso da CPU.
* **Coerência de Cache:** Garante que todos os núcleos vejam a informação mais recente.

### CISC vs. RISC
* **RISC (Reduced Instruction Set Computer):** Instruções simples e rápidas (Ex: ARM/Apple M1).
* **CISC (Complex Instruction Set Computer):** Instruções complexas e abrangentes (Ex: Intel/AMD x86).

### Taxonomia de Flynn (Fluxo de Dados/Instruções)
* **SISD:** Uma instrução, um dado.
* **SIMD:** Uma instrução, múltiplos dados (usado em GPUs).
* **MIMD:** Múltiplas instruções, múltiplos dados (usado em servidores multicore).

PC Completo (Configuração Base):
Placa Mãe: Placa principal que conecta todos os componentes do computador.
CPU: Unidade Central de Processamento, o cérebro do computador. Exemplo: Intel Core i9-9900K com 8 núcleos e 16 threads.
RAM: Memória Volátil usada para armazenar dados temporários enquanto o computador está ligado.
GPU: Unidade de Processamento Gráfico responsável pelo processamento de gráficos e imagens.

Placa Mãe: (Especificar modelo e fabricante aqui)
CPU: Intel Core i9-9900K 
Número de núcleos: 8
Total de threads: 16
Frequência turbo máxima: 5.00 GHz
Frequência base: 3.60 GHz
Cache: 16 MB Intel® Smart Cache
Velocidade do barramento: 8 GT/s
TDP: 95 W
Suporte a memória: DDR4-2666
RAM: Kingston (Especificar modelo e quantidade aqui)
GPU: (Especificar modelo e fabricante aqui)

//

Componentes de um Computador

Um computador moderno (PC, notebook, celular, servidor ou console) é formado por várias partes que trabalham juntas. Vamos ver os principais componentes:

🔹 1. CPU (Processador)

É o “cérebro” do computador.

Executa instruções e cálculos.

Tem 3 partes principais:

ULA (Unidade Lógica e Aritmética) → faz contas.

UC (Unidade de Controle) → coordena as operações.

Registradores → memória ultrarrápida usada pela CPU.

👉 Exemplo: quando você abre um jogo, a CPU processa os cálculos de física e lógica.

🔹 2. Memória RAM

Memória temporária e volátil.

Guarda dados enquanto o computador está ligado.

Quanto mais RAM, mais programas você consegue rodar ao mesmo tempo.

👉 Exemplo: ao abrir várias abas do navegador, cada aba usa um pedaço da RAM.

ddr1:
ddr2
ddr3
ddr4
ddr5



🔹 3. HD / SSD (Armazenamento)

HD (disco rígido): mais lento, usa partes mecânicas.

SSD (solid state drive): muito mais rápido, não tem partes móveis.

Guarda dados de forma permanente (mesmo desligado).

👉 Exemplo: seus jogos, documentos e fotos ficam aqui.

🔹 4. Placa-mãe

É a “central” que conecta todos os componentes.

Tem slots para processador, RAM, armazenamento, placa de vídeo, etc.

👉 Exemplo: sem a placa-mãe, os componentes não teriam como se comunicar.

🔹 5. GPU (Placa de Vídeo)

Processa gráficos, imagens, vídeos e cálculos paralelos.

Essencial para games, IA e edição de vídeo.

Hoje, GPUs também são usadas em machine learning.

👉 Exemplo: no GTA ou Fortnite, a GPU renderiza os gráficos 3D em tempo real.

🔹 6. Outros componentes

Fonte de energia: alimenta o computador.

Periféricos de entrada: teclado, mouse, câmera.

Periféricos de saída: monitor, impressora, caixas de som.

Placa de rede/Wi-Fi: conecta à internet.

//

Base Computacional (Gerações, Hardware, Software, Internet e S.O.)
Gerações do Computador:
Válvulas Termiônicas
Transistores: Amplificador de sinais eletrônicos.
Chip / Circuito Integrado: Integra miniaturas de vários componentes eletrônicos, como resistores, transistores, capacitores e diodos.
Microprocessador: Executa instruções e gerencia o processamento central.
Hardware:
CPU: Cérebro do computador, executa instruções e operações.
Núcleo: Representa várias CPUs (ex.: quad-core, octa-core).
Clock: Determina a velocidade da CPU em Hertz (Hz).
Cache: Memória de acesso rápido para dados temporários.
Registradores: Memórias rápidas, de alto custo.
Thread: Menor unidade de processamento executável de forma independente, permitindo tarefas simultâneas.
Memória Principal / RAM: Armazena temporariamente os softwares em execução (ex.: 3200 MHz).
MHz:
Memória Secundária: Armazenamento permanente, como HD e SSD.
Dispositivos de Entrada: Tela touch, teclado, mouse.
Dispositivos de Saída: GPU, alto-falante, impressora.


//
Sistema Computacional: Dispositivos capazes de processar informações.
Barramentos:
Dados: Transporta informações entre dispositivos.
Endereço: Designa a origem/destino dos dados.
Controle: Gerencia o uso dos barramentos.
Ciclo de Instrução: Sequência de operações da CPU.
dados = material bruto
info = o que se extrai dos dados
data processing = série de atividades ordenadamente realizadas com o objetivos de produzir um arranjo de informaçoes 


Hierarquia de Memórias: Registradores → Cache → Memória Principal → Memória Secundária   //   Hierarquia de Memórias: Registro → Cache L1 → Cache L2 → RAM → Memória Secundária.


//

Processamento Paralelo e Estruturas Avançadas
Superescalar: Executa múltiplas instruções em paralelo.
Multicore: Vários núcleos executando tarefas simultâneas.
Hyper-threading: Melhor uso dos recursos do processador.
Multitheading: executar mais de um thereading simultaneamente.	
Coerência de Cache: Garantia de sincronização entre caches.
Taxonomia de Flynn:
UC, IS, SISD, SIMD, MIMD.
Niveis cache -> 
L1 =  mais proxima da cpu;mais rapida; menor
l1 compartilhada
L2 
L3
L4


			

CISC vs. RISC
RISC: Design simplificado, menor número de instruções.
CISC: Arquitetura complexa com endereçamento múltiplo.


