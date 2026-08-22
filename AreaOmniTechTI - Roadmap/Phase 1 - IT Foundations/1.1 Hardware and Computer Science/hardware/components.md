# Guia Completo dos Componentes de PC

## Placa-Mãe (Motherboard)

### Para que serve:
A placa-mãe é o componente central que interconecta todas as partes do computador, permitindo a comunicação entre elas.

### Como funciona:
- Utiliza **barramentos** (PCIe, SATA, USB) para transferência de dados
- O **chipset** gerencia o fluxo de informações entre CPU, RAM e periféricos
- A **BIOS/UEFI** fornece a interface básica para configuração do hardware
- Controla a distribuição de energia para componentes conectados

### Especificações técnicas:
- Soquetes: LGA (Intel) / PGA (AMD)
- Slots RAM: DDR4/DDR5 (dual/quad-channel)
- Barramentos: PCIe 3.0/4.0/5.0 (x1, x4, x8, x16)
- Clock base: 100MHz (com multiplicadores)

### Causas de travamento:
- Superaquecimento do VRM (Voltage Regulator Module)
- Capacitores eletrolíticos danificados
- Clock base instável
- Incompatibilidade com microcódigo da CPU

---

## Processador (CPU)

### Para que serve:
É o "cérebro" do computador, responsável por executar cálculos e instruções dos programas.

### Como funciona:
- Núcleos físicos processam tarefas em paralelo
- Threads lógicas (Hyper-Threading/SMT) melhoram eficiência
- Cache L1/L2/L3 acelera acesso a dados frequentes
- Frequência (GHz) determina velocidade de processamento

### Especificações técnicas:
- Arquitetura: x86-64
- Litografia: 7nm, 5nm
- TDP (Thermal Design Power): 65W, 105W, etc.
- Clock: Base/Turbo (ex: 3.5GHz/4.7GHz)

### Causas de travamento:
- Thermal throttling (atingiu temperatura máxima)
- Overclock instável
- Fonte de alimentação inadequada
- Microcódigo desatualizado

---

## Placa de Vídeo (GPU)

### Para que serve:
Processa gráficos e cálculos complexos, aliviando a carga da CPU.

### Como funciona:
- Pipeline gráfico com shaders e unidades de textura
- VRAM dedicada (GDDR6/GDDR6X) para buffers de imagem
- Clock core e memória operam em MHz/GHz
- CUDA cores/Stream processors aceleram processamento

### Especificações técnicas:
- Interface: PCIe x16
- Barramento memória: 128-bit, 256-bit
- Memória: 8GB, 12GB GDDR6
- Saídas: HDMI, DisplayPort

### Causas de travamento:
- Drivers desatualizados
- Superaquecimento
- Fonte insuficiente (conectores 6/8-pin)
- Bottleneck com CPU

---

## Memória RAM

### Para que serve:
Armazena dados temporários para acesso rápido pela CPU.

### Como funciona:
- DDR (Double Data Rate) transfere dados em ambas bordas do clock
- Timing CAS Latency (CL) afeta latência
- Frequência efetiva (ex: 3200MHz)
- Dual-channel melhora largura de banda

### Especificações técnicas:
- Capacidade: 8GB, 16GB, 32GB
- Voltagem: 1.2V, 1.35V
- Perfis XMP/DOCP para overclock

### Causas de travamento:
- Módulos defeituosos
- Configuração incorreta no BIOS
- Incompatibilidade entre pentes
- Frequência muito alta

---

## Armazenamento (HDD/SSD)

### Para que serve:
Armazena dados permanentes (sistema operacional, arquivos).

### Como funciona:
- **HDD**: Pratos magnéticos + cabeça de leitura
- **SSD**: Memória NAND Flash + controlador
- NVMe usa PCIe para maior velocidade
- TRIM mantém desempenho do SSD

### Especificações técnicas:
- HDD: RPM (5400/7200), cache (MB)
- SSD: TBW (Terabytes Written), IOPS
- Interfaces: SATA III (6Gbps), NVMe (PCIe)

### Causas de travamento:
- HDD: Bad sectors
- SSD: Fim da vida útil (TBW)
- Cabos soltos
- Superaquecimento

---

## Fonte de Alimentação (PSU)

### Para que serve:
Converte e distribui energia para todos componentes.

### Como funciona:
- Transforma AC 110V/220V em DC +12V, +5V, +3.3V
- PFC (Power Factor Correction) melhora eficiência
- Proteções contra sobretensão/curto-circuito

### Especificações técnicas:
- Potência: 500W, 750W, etc.
- Certificação 80 Plus (Bronze, Gold)
- Modularidade (cablos removíveis)

### Causas de travamento:
- Capacitores secos
- Wattage insuficiente
- Ripple excessivo
- Conectores mal encaixados

---

## Sistema de Refrigeração

### Para que serve:
Mantém componentes em temperaturas seguras.

### Como funciona:
- Dissipadores transferem calor
- Ventoinhas movimentam ar (CFM)
- Liquid cooling usa radiadores
- Pasta térmica melhora transferência

### Especificações técnicas:
- TDP suportado
- Nível de ruído (dB)
- Tamanho do radiador

### Causas de travamento:
- Poeira acumulada
- Pasta térmica seca
- Ventoinha travada
- Fluxo de ar obstruído

---

## Gabinete

### Para que serve:
Abriga e protege todos componentes.

### Como funciona:
- Design otimiza fluxo de ar
- Filtros reduzem poeira
- Espaço para cabos
- Suporta padrões (ATX, mATX)

### Especificações técnicas:
- Bays para drives
- Ventoinhas incluídas
- Espaço para GPUs longas

### Causas de travamento:
- Superaquecimento por má ventilação
- Cabos bloqueando airflow
- Problemas de aterramento

---

## Outros Componentes

### Placa de Rede:
- Wi-Fi 6/6E (2.4GHz/5GHz/6GHz)
- Ethernet Gigabit/2.5G

### Placa de Som:
- DAC/ADC de alta qualidade
- Suporte a 7.1 canais

### Placa de Captura:
- Gravação em 4K60
- Codecs H.264/H.265

---

## Dicas Gerais de Manutenção
1. Limpe poeira regularmente
2. Atualize drivers e BIOS
3. Monitore temperaturas
4. Use fontes de qualidade
5. Organize cabos internos