Understand Basic Electronics
Voltage, Current, Resistance, Ohm’s Law & Breadboards
(Phase 1.1 – Hardware & Embedded Systems)
Markdown# Entendendo Eletrônica Básica  
Da teoria até colocar a mão na massa (ou no protoboard)

## 1. Os 3 grandes: Tensão, Corrente e Resistência

| Conceito       | Nome em inglês       | Símbolo | Unidade      | Analogia da mangueira d’água                     |
|----------------|----------------------|---------|--------------|---------------------------------------------------|
| Tensão         | Voltage              | V ou U  | Volt (V)     | Pressão da água                                   |
| Corrente       | Current              | I       | Ampère (A)   | Quantidade de água que passa por segundo          |
| Resistência    | Resistance           | R       | Ohm (Ω)      | Grossura do cano (quanto mais grosso, menos resistência) |

### Exemplos do dia a dia
- 127 V ou 220 V da tomada → tensão
- 0,01 A (10 mA) que passa pelo seu corpo quando toma choque → corrente
- Um resistor de 1 kΩ (1000 Ω) → resistência

## 2. Lei de Ohm – a lei mais importante da eletrônica
### V = R × I     (ou    I = V/R    ou    R = V/I)

Memorize esse triângulo mágico:
V
R       I
text- Tampa o que quer descobrir → sobra a fórmula.
- Exemplo 1: Tenho 5 V e um resistor de 1000 Ω. Qual a corrente?
  → I = V/R = 5 / 1000 = 0,005 A = 5 mA
- Exemplo 2: Um LED precisa de 20 mA e a fonte é 5 V. Qual resistor usar?
  → R = V/I = (5 − 2) / 0,02 ≈ 150 Ω (usamos 220 Ω pra ficar seguro)

## 3. Potência Elétrica (só pra não queimar nada)
P = V × I    (unidade: Watt)

Exemplo: resistor de 1 kΩ com 5 V → I = 5 mA → P = 5 × 0,005 = 0,025 W  
→ resistor de ¼ W (250 mW) aguenta tranquilo.

## 4. Protoboard (Breadboard) – seu melhor amigo
Vista de cima (os furinhos que você usa)

------------------------------------------------- +
|     a b c d e   f g h i j                       |
| 1  •-•-•-•-•    •-•-•-•-•  1                    |
| 2  •-•-•-•-•    •-•-•-•-•  2                    |
|    .....................                        |
|    •-•-•-•-•    •-•-•-•-•                       |
|    ---------------------                       |
|    + + + + +   – – – – –   (barramentos vermelho e azul) |
------------------------------------------------- +

Regras de ouro do protoboard:

Todas as 5 cavidades da mesma letra (a–e ou f–j) na mesma linha → estão conectadas internamente.
Os barramentos laterais (+ vermelho e – azul) são contínuos de cima até embaixo.
Nunca conecte o + diretamente no – com fio → curto-circuito!

text## 5. Componentes básicos que você vai usar nos primeiros projetos

| Componente       | Símbolo | O que faz                              | Valor típico         |
|------------------|---------|----------------------------------------|----------------------|
| Resistor         | −−−−−   | Limita corrente                        | 220 Ω, 1 kΩ, 10 kΩ   |
| LED              | →|←    | Pisca (só conduz em um sentido)        | 2 V, 20 mA           |
| Push-button      | −] [−   | Liga/desliga quando aperta             | —                    |
| Capacitor        | −||−    | Armazena carga (filtra ruído)          | 100 nF, 10 µF        |
| Diodo            | −▶|−   | Deixa passar corrente só num sentido   | 1N4148, 1N4007       |

## 6. Seu primeiro circuito real (LED + resistor)
5 V ───► [220 Ω] ───► LED ►|───► GND
text- O resistor é obrigatório! Sem ele o LED queima em milissegundos.
- O lado mais longo do LED é o positivo (ânodo).
- O lado com a “marquinha” no corpo é o negativo (cátodo).

## 7. Exercícios práticos (faça e tire foto/vídeo)

1. [ ] Calcule e monte um circuito com LED vermelho em 9 V usando resistor correto.
2. [ ] Monte dois LEDs em paralelo (cada um com seu próprio resistor!).
3. [ ] Monte dois LEDs em série (só um resistor no final – calcule o valor).
4. [ ] Use o multímetro para medir tensão nos pontos do circuito.
5. [ ] Meça a corrente que passa pelo resistor.

## 8. Checklist final – só risca quando realmente souber

- [ ] Explico Lei de Ohm de cabeça
- [ ] Sei calcular resistor pra qualquer LED
- [ ] Entendo como o protoboard conecta por dentro
- [ ] Já montei circuito sem olhar tutorial
- [ ] Sei usar multímetro em modo voltímetro e amperímetro
- [ ] Nunca mais vou ligar + no – direto (curto-circuito)

## Recursos recomendados (2025)

- Vídeo 8 min perfeito: “Eletrônica para Iniciantes” – GreatScott! (YouTube)
- Simulador grátis e perfeito: https://wokwi.com (tem protoboard realista)
- Livro: Make: Electronics (Charles Platt) – capítulos 1 a 3
- Multímetro barato que aguenta tudo: UNI-T UT33D+ ou Minipa ET-2042D