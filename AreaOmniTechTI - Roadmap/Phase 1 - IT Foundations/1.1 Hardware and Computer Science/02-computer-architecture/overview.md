# Arquitetura de Computadores

## PC Completo (Configuração Base)
- **Placa Mãe**: Componente principal que conecta todos os outros
- **CPU**: Unidade Central de Processamento – o “cérebro” do PC  
  Exemplo: Intel Core i9-9900K  
  – Núcleos: 8 – Threads: 16 – Turbo: 5.00 GHz – Base: 3.60 GHz  
  – Cache: 16 MB – TDP: 95 W – Memória suportada: DDR4-2666
- **RAM**: Memória volátil (perde dados ao desligar)
- **GPU**: Placa de vídeo – processamento gráfico e paralelo

## Gerações do Computador
1. Válvulas Termiônicas
2. Transistores
3. Circuitos Integrados (ICs)
4. Microprocessadores (atual)

## Hardware – Componentes Principais
- **CPU (Processador)**: Executa instruções
  - Núcleo → várias CPUs dentro de um chip
  - Clock → velocidade em Hz/GHz
  - Cache → memória ultrarrápida (L1, L2, L3)
  - Registradores → memória mais rápida e cara
  - Thread → unidade mínima de execução
- **Memória Principal (RAM)**: Volátil, ex: 3200 MHz DDR4
- **Memória Secundária**: HD, SSD, NVMe (não volátil)
- **Dispositivos de Entrada**: Teclado, mouse, touch
- **Dispositivos de Saída**: Monitor (GPU), som, impressora

## Barramentos
- **Dados**: Transporta a informação
- **Endereço**: Indica origem/destino
- **Controle**: Gerencia o uso dos outros dois

## Hierarquia de Memórias (da mais rápida para a mais lenta)
Registradores → Cache L1 → Cache L2 → Cache L3 → RAM → SSD/HD

## Representação de Dados e Bases Numéricas
- **Bit** → menor unidade (0 ou 1)
- **Byte** → 8 bits
- 256 bytes = 2048 bits · 2048 bits = 256 bytes
- Potências: 2¹⁰=1KB · 2²⁰=1MB · 2³⁰=1GB · 2⁴⁰=1TB

### Bases Numéricas
- Binário (base 2): 0–1
- Octal (base 8): 0–7
- Decimal (base 10): 0–9
- Hexadecimal (base 16): 0–9 + A–F

## Portas Lógicas
- AND (⋅) → só verdadeiro se todos forem verdadeiros
- OR (+) → verdadeiro se pelo menos um for verdadeiro
- NOT (¬) → inverte
- XOR → verdadeiro se quantidade ímpar de 1s
- NAND, NOR, XNOR

## Processamento Paralelo
- Superescarlar
- Multicore
- Hyper-Threading / SMT
- Coerência de cache

## Taxonomia de Flynn
- SISD · SIMD · MISD · MIMD

## CISC vs RISC
- **CISC**: Instruções complexas (x86)
- **RISC**: Instruções simples e rápidas (ARM, RISC-V)

---

## Versão SÓ HARDWARE (limpa e focada – ideal para revisar rápido)

```markdown
# Arquitetura de Computadores – Só Hardware (2025)

## Componentes Principais do PC
- Placa-mãe
- CPU (ex: i9-14900K, Ryzen 9 7950X3D)
- RAM (DDR4/DDR5)
- GPU (dedicada ou integrada)
- Armazenamento (SSD NVMe recomendado)
- Fonte, gabinete e cooler

## CPU – Detalhes Importantes
- Núcleos físicos e threads (ex: 16C/32T)
- Clock base e boost
- Cache L1 / L2 / L3 (quanto maior L3, melhor para jogos/trabalho pesado)
- TDP (consumo em Watts)
- Soquete (LGA1700, AM5, etc.)

## Hierarquia de Memória (velocidade ↓ | tamanho ↑)
1. Registradores
2. Cache L1 (dividida por núcleo)
3. Cache L2
4. Cache L3 (compartilhada)
5. RAM
6. SSD NVMe
7. HD/SSD SATA

## Barramentos
- Dados · Endereço · Controle
- PCIe 4.0/5.0 (GPU, NVMe)
- Largura de banda exemplo PCIe: 33 MHz × 32 bits ÷ 8 = 132 MB/s (antigo)