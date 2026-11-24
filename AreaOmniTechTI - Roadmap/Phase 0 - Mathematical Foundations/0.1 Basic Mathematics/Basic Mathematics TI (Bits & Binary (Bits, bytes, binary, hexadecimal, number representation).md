# Basic Mathematics for IT — Bits, Binary, Hexadecimal and Bitwise Operations

- [ ] **Bits & Binary**
- [ ] **Bytes and Number Representation**
- [ ] **Binary and Hexadecimal Conversions**
- [ ] **Bitwise Operations**
- [ ] **Practical Applications in Programming and Embedded Systems**

---

## 1. Bits, Bytes and Number Representation

**topic:** Bits, Bytes and Number Representation

**description:** >
  Computers represent and process information using binary digits (bits), which can have only two values: 0 and 1. Bytes group 8 bits together and are fundamental units for representing data, memory and storage.

**status:** "[ ] Concluído | [ ] Em andamento | [ ] Não iniciado"

**priority:** Alto (fundamental para programação, arquitetura de computadores, redes, sistemas operacionais e cybersecurity).

**fundamentals:**
  - Bit: smallest unit of digital information (0 or 1).
  - Nibble: group of 4 bits.
  - Byte: group of 8 bits.
  - Word: processor-dependent unit of data (commonly 16, 32 or 64 bits).
  - 1 Byte = 8 bits.
  - 1 KB = 1,000 bytes (decimal standard).
  - 1 KiB = 1,024 bytes (binary standard).
  - 1 MB = 1,000,000 bytes.
  - 1 MiB = 1,048,576 bytes.
  - 1 GB = 1,000,000,000 bytes.
  - 1 GiB = 1,073,741,824 bytes.

**binary_number_representation:**
  - Base: 2.
  - Digits: 0 and 1.
  - Each position represents a power of 2.
  - Examples:
    - "1₂ = 1₁₀"
    - "10₂ = 2₁₀"
    - "1010₂ = 10₁₀"
    - "1111₂ = 15₁₀"
    - "1111_1111₂ = 255₁₀"

**bit_capacity:**
  - "1 bit: 2 possible values"
  - "2 bits: 4 possible values"
  - "4 bits: 16 possible values"
  - "8 bits: 256 possible values"
  - "16 bits: 65,536 possible values"
  - "32 bits: 4,294,967,296 possible values"

**number_ranges:**
  - "Unsigned 8-bit: 0 to 255"
  - "Unsigned 16-bit: 0 to 65,535"
  - "Unsigned 32-bit: 0 to 4,294,967,295"
  - "Signed 8-bit (two's complement): -128 to 127"
  - "Signed 16-bit (two's complement): -32,768 to 32,767"
  - "Signed 32-bit (two's complement): -2,147,483,648 to 2,147,483,647"

**important_concepts:**
  - MSB (Most Significant Bit): leftmost bit.
  - LSB (Least Significant Bit): rightmost bit.
  - Bit order: position counting usually starts at 0 from the right.
  - Endianness: byte ordering used to represent multibyte values.
  - Two's complement: common representation of signed integers.

---

## 2. Binary and Hexadecimal

**topic:** Binary and Hexadecimal

**description:** >
  Computers use binary (0s and 1s) to represent data. Hexadecimal (base-16) is a compact representation often used in programming, memory addresses, debugging, colors and hardware registers.

**binary:**
  - Base: 2.
  - Digits: 0 and 1.
  - Example: "1010₂ = 10 in decimal".
  - Powers:
    - "2⁰ = 1"
    - "2¹ = 2"
    - "2² = 4"
    - "2³ = 8"
    - "2⁴ = 16"
    - "2⁵ = 32"
    - "2⁶ = 64"
    - "2⁷ = 128"

**hexadecimal:**
  - Base: 16.
  - Digits: "0–9, A=10, B=11, C=12, D=13, E=14, F=15".
  - Why used: "Each hexadecimal digit represents exactly 4 bits".
  - Prefix:
    - C/C++/Arduino: "0xFF".
    - Python: "0xFF".
    - Assembly: syntax varies by architecture and assembler.
  - Examples:
    - "0x1A = 26₁₀ = 0001_1010₂".
    - "0xFF = 255₁₀ = 1111_1111₂".
    - "0xDEAD = 57,005₁₀".
    - "0xBEEF = 48,879₁₀".
    - "0x00FF = 255₁₀ (useful in 16-bit masks)".

**octal:**
  - Base: 8.
  - Digits: "0–7".
  - Example: "17₈ = 15₁₀".
  - Application: Unix/Linux file permissions, such as "755".

**conversions:**
  - decimal_to_binary:
    - Method: "Repeated division by 2; read the remainders from bottom to top".
    - Example: "26₁₀ = 11010₂".
  - binary_to_decimal:
    - Method: "Multiply each bit by its corresponding power of 2 and add the results".
    - Example: "11010₂ = 16 + 8 + 2 = 26₁₀".
  - binary_to_hex:
    - Method: "Group bits into sets of 4, starting from the right; convert each group".
    - Example: "1101_1010₂ = 0xDA".
  - hex_to_binary:
    - Method: "Convert each hexadecimal digit into 4 bits".
    - Example: "0x3F = 0011_1111₂".
  - decimal_to_hex:
    - Method: "Repeated division by 16; read remainders from bottom to top".
    - Example: "255₁₀ = 0xFF".
  - hex_to_decimal:
    - Method: "Multiply each digit by its corresponding power of 16 and add the results".
    - Example: "0x2A = 2 × 16 + 10 = 42₁₀".

---

## 3. Master Binary, Hexadecimal and Bitwise Operations

**topic:** Master Binary, Hexadecimal and Bitwise Operations

**description:** >
  Dominar representação de números e operações bit-a-bit é essencial para programação, arquitetura de computadores, microcontroladores, entender memória, protocolos (I2C/SPI), flags de registradores e otimização em C/C++ e sistemas embarcados.

**status:** "[ ] Concluído | [ ] Em andamento | [ ] Não iniciado"

**priority:** Alto (obrigatório para aprofundamento em Arduino/AVR/ARM, sistemas embarcados e programação de baixo nível).

**binary:**
  - base: 2
  - digits: "0 and 1"
  - examples:
    - "1010₂ = 10₁₀"
    - "1111_1111₂ = 255₁₀"
    - "1111_1111_1111_1111₂ = 65,535₁₀ (16 bits)"
    - "0b11001010 = 202 em decimal (prefixo Python/C)"

**hexadecimal:**
  - base: 16
  - digits: "0–9, A=10, B=11, C=12, D=13, E=14, F=15"
  - why_used: "Cada dígito hexadecimal representa exatamente 4 bits."
  - prefix:
    - C/C++/Arduino: "0xFF"
    - Python: "0xFF"
    - Assembly: varia conforme arquitetura e assembler.
  - examples:
    - "0x1A = 26₁₀ = 0001_1010₂"
    - "0xFF = 255₁₀ = 1111_1111₂"
    - "0xDEAD = 57,005₁₀"
    - "0xBEEF = 48,879₁₀"
    - "0x00FF = 255₁₀ (máscara de 16 bits)"

**conversions:**
  - decimal_to_binary:
    - method: "Divisão sucessiva por 2, lendo os restos de baixo para cima."
    - example: "26 → 11010₂"
  - binary_to_hex:
    - method: "Agrupar 4 bits da direita para a esquerda e converter cada grupo."
    - example: "1101_1010₂ → 0xDA"
  - hex_to_binary:
    - method: "Cada dígito hexadecimal representa 4 bits."
    - example: "0x3F → 0011_1111₂"

**bitwise_operators:**
  - "&" (AND): "1 somente quando os dois bits são 1."
  - "|" (OR): "1 quando pelo menos um dos bits é 1."
  - "^" (XOR): "1 quando os bits são diferentes."
  - "~" (NOT): "Inverte os bits conforme a largura e a representação do tipo."
  - "<<" (Left Shift): "Desloca os bits para a esquerda."
  - ">>" (Right Shift): "Desloca os bits para a direita; o comportamento com números negativos depende da linguagem e do tipo."

**truth_table:**

| A | B | A AND B | A OR B | A XOR B |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |

**practical_examples:**
  - "value & 0x01 → verifica o bit 0 (LSB)."
  - "value & 0xFF → mantém os 8 bits menos significativos."
  - "value | (1 << 3) → força o bit 3 para 1."
  - "value & ~(1 << 3) → força o bit 3 para 0 (em uma largura de bits adequada)."
  - "value ^= (1 << n) → inverte o bit n (toggle)."
  - "byte >> 4 → desloca os quatro bits superiores para a posição inferior."
  - "(high << 8) | low → combina dois bytes em um inteiro de 16 bits, supondo high e low limitados a 8 bits."

**real_world_programming:**
  - "PORTB |= (1 << PB5) → define o bit PB5 no registrador PORTB."
  - "PINB & (1 << PB2) → testa o estado do bit PB2 no registrador PINB."
  - "DDRB |= (1 << DDB5) → configura PB5 como saída em microcontroladores AVR compatíveis."
  - "i2c_address << 1 → em alguns protocolos e APIs I2C, converte um endereço de 7 bits para o formato de endereço de 8 bits; depende da API utilizada."
  - "0xFF0000 → exemplo de máscara hexadecimal usada para selecionar bits específicos de uma palavra."

---

## 4. Signed Numbers, Two's Complement and Overflow

**topic:** Signed Number Representation

**description:** >
  Integers podem ser representados com ou sem sinal. Entender complemento de dois, overflow e largura de bits é essencial para evitar erros em programação de baixo nível.

**two_complement:**
  - "É a representação mais comum de inteiros negativos em computadores."
  - "Para obter o negativo de um número: inverter os bits e somar 1."
  - "Em 8 bits: +5 = 00000101."
  - "Em 8 bits: -5 = 11111011."
  - "O intervalo de um inteiro com sinal de n bits é -2^(n-1) até 2^(n-1)-1."

**overflow:**
  - "Ocorre quando o resultado ultrapassa a faixa representável pelo tipo."
  - "Em 8 bits sem sinal: 255 + 1 resulta em 0 quando ocorre wraparound."
  - "Em C/C++, overflow de inteiros sem sinal é definido modularmente; overflow de inteiros com sinal tem comportamento indefinido."
  - "Em Python, inteiros têm precisão arbitrária e não sofrem overflow fixo de 8, 16 ou 32 bits."

**endianness:**
  - Big-endian: "O byte mais significativo vem primeiro."
  - Little-endian: "O byte menos significativo vem primeiro."
  - Example:
    - Valor: "0x12345678".
    - Big-endian: "12 34 56 78".
    - Little-endian: "78 56 34 12".

---

## 5. Python Examples

**topic:** Binary and Bitwise Operations with Python

**description:** >
  Utilizar Python para converter bases numéricas, manipular bits, criar máscaras e compreender operações binárias.

**examples:**

```python
# Decimal to binary, octal and hexadecimal
number = 255

print(bin(number))  # 0b11111111
print(oct(number))  # 0o377
print(hex(number))  # 0xff

# Binary and hexadecimal to decimal
print(int("1010", 2))  # 10
print(int("FF", 16))   # 255

# Bitwise operations
a = 0b1100
b = 0b1010

print(bin(a & b))  # 0b1000
print(bin(a | b))  # 0b1110
print(bin(a ^ b))  # 0b110
print(bin(a << 1)) # 0b11000
print(bin(a >> 1)) # 0b110

# Set, clear, toggle and test a bit
value = 0b00000000
n = 3

value |= (1 << n)       # Set bit 3
value &= ~(1 << n)      # Clear bit 3
value ^= (1 << n)       # Toggle bit 3
is_set = (value & (1 << n)) != 0

print(value, is_set)

# Restrict an integer to 8 bits
value = 300
byte_value = value & 0xFF

print(byte_value)  # 44
```

**useful_functions:**

```python
def set_bit(value, n):
    return value | (1 << n)

def clear_bit(value, n):
    return value & ~(1 << n)

def toggle_bit(value, n):
    return value ^ (1 << n)

def test_bit(value, n):
    return (value & (1 << n)) != 0

def to_binary(value, width=8):
    return format(value, f"0{width}b")

def to_hex(value):
    return hex(value)

number = 10

print(to_binary(number))       # 00001010
print(to_hex(number))          # 0xa
print(set_bit(number, 0))      # 11
print(clear_bit(number, 1))    # 8
print(toggle_bit(number, 2))   # 14
print(test_bit(number, 1))     # True
```

---

## 6. Practical Applications

**topic:** Real-World Applications of Binary and Bitwise Operations

**description:** >
  Aplicar operações binárias em situações reais de programação, memória, redes, protocolos, hardware e sistemas embarcados.

**applications:**
  - Memory addresses: endereçamento e organização de memória.
  - Networking: máscaras de sub-rede, endereços IP e protocolos.
  - Embedded systems: controle de registradores e periféricos.
  - Microcontrollers: manipulação de pinos e configurações.
  - I2C and SPI: comunicação entre dispositivos.
  - File formats: leitura e interpretação de dados binários.
  - Image processing: representação de cores RGB e canais de imagem.
  - Cybersecurity: análise de bytes, protocolos e estruturas de arquivos.
  - Operating systems: permissões, flags e operações de baixo nível.

**arduino_examples:**

```cpp
// Define PB5 as output (AVR microcontrollers)
DDRB |= (1 << DDB5);

// Set PB5 high
PORTB |= (1 << PORTB5);

// Set PB5 low
PORTB &= ~(1 << PORTB5);

// Toggle PB5
PORTB ^= (1 << PORTB5);

// Test PB2
bool state = (PINB & (1 << PINB2)) != 0;
```

**important_note:**
  - Os exemplos acima são específicos para microcontroladores AVR compatíveis, como alguns modelos de Arduino.
  - Registradores, nomes de bits e comportamento variam conforme o microcontrolador.
  - O endereço I2C de 7 bits não deve ser deslocado manualmente quando a biblioteca já faz essa conversão.

---

## 7. Exercises

**topic:** Binary, Hexadecimal and Bitwise Exercises

**exercises:**
  - [ ] Converter 42, 255, 1024 e 4096 de decimal para binário e hexadecimal.
  - [ ] Converter 0xCAFE para decimal e binário.
  - [ ] Converter 0b10101010 para decimal e hexadecimal.
  - [ ] Converter 1111_0000_1010_1010₂ para hexadecimal.
  - [ ] Identificar quantos valores diferentes podem ser representados por 8, 16 e 32 bits.
  - [ ] Representar -5 em complemento de dois usando 8 bits.
  - [ ] Calcular manualmente: 0b1010_1010 & 0xF0.
  - [ ] Calcular manualmente: 0b1100 | 0b1010.
  - [ ] Calcular manualmente: 0b1100 ^ 0b1010.
  - [ ] Implementar a função setBit(value, n).
  - [ ] Implementar a função clearBit(value, n).
  - [ ] Implementar a função toggleBit(value, n).
  - [ ] Implementar a função testBit(value, n).
  - [ ] Criar uma máscara para ler apenas os bits 4–7 de um registrador.
  - [ ] Combinar dois bytes em um inteiro de 16 bits.
  - [ ] Separar um inteiro de 16 bits em dois bytes.
  - [ ] Identificar a diferença entre Big-endian e Little-endian.
  - [ ] Criar um programa que exiba um número em decimal, binário, octal e hexadecimal.
  - [ ] Simular a ativação e desativação de flags usando operações bitwise.

**challenge:**
  - [ ] Criar um programa Python que receba um número e permita selecionar operações AND, OR, XOR, NOT, LEFT SHIFT e RIGHT SHIFT.
  - [ ] Criar um simulador de registrador de 8 bits que permita ativar, desativar, testar e inverter bits.
  - [ ] Criar um decodificador que receba uma sequência de bytes e exiba seus valores em binário, decimal e hexadecimal.

---

## 8. Resources

**resources:**
  - Vídeo: "Bitwise Operations" – Ben Eater (YouTube).
  - Interativo: https://bitwise.playground.javidx9.net/
  - Calculadora: https://brianstorti.com/bitwise-operations/
  - Artigo: https://graphics.stanford.edu/~seander/bithacks.html
  - Documentação Python: https://docs.python.org/3/library/stdtypes.html#bitwise-operations-on-integer-types
  - Documentação Arduino: https://docs.arduino.cc/
  - Referência C: https://en.cppreference.com/w/c/language/operator_arithmetic.html
  - Referência C++: https://en.cppreference.com/w/cpp/language/operator_arithmetic.html

---

## 9. Progress Checklist

**progress:**
  - [ ] Entendo a diferença entre bits, nibbles, bytes e words.
  - [ ] Entendo como computadores representam números em binário.
  - [ ] Consigo converter binário ↔ decimal ↔ hexadecimal.
  - [ ] Consigo converter hexadecimal ↔ binário sem calculadora.
  - [ ] Entendo números com e sem sinal.
  - [ ] Compreendo complemento de dois e overflow.
  - [ ] Entendo Big-endian e Little-endian.
  - [ ] Faço operações &, |, ^, ~, << e >>.
  - [ ] Consigo criar e utilizar máscaras de bits.
  - [ ] Consigo manipular registradores em um microcontrolador compatível.
  - [ ] Completei os exercícios e desafios práticos.

**deadline_sugerido:** 1 semana (máximo 10 horas totais).

**estimated_time:**
  - Teoria: 2 horas.
  - Conversões e exercícios: 2 horas.
  - Operações bitwise: 2 horas.
  - Python e aplicações: 2 horas.
  - Revisão e desafios: 2 horas.

**completion_criteria:**
  - Converter números entre binário, decimal e hexadecimal.
  - Explicar a representação de números em 8, 16 e 32 bits.
  - Manipular bits utilizando operações bitwise.
  - Criar máscaras e modificar bits específicos.
  - Desenvolver um pequeno simulador de registrador de 8 bits.