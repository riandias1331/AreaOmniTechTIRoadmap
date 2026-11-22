Trigonometry and Analytic Geometry
plane
Trigoinometry
Analytic
vectors in 2d and 3d
coordinate transformations


# 0.9 — Trigonometry and Analytic Geometry
**Trigonometria e Geometria Analítica**

> **Objetivo:** dominar os fundamentos da geometria plana, trigonometria, geometria analítica, vetores em duas e três dimensões e transformações de coordenadas, aplicando esses conceitos à programação, computação gráfica, engenharia e inteligência artificial.

---

# 1. Estrutura de Pastas

```text
0.9 Trigonometry and Analytic Geometry/
│
├── trigonometry-and-analytic-geometry.md
│
├── 0.9.1 Plane Geometry/
│   ├── plane-geometry-fundamentals.md
│   ├── points-lines-and-planes.md
│   ├── angles-and-angle-measurement.md
│   ├── parallel-and-perpendicular-lines.md
│   ├── triangles.md
│   ├── triangle-congruence-and-similarity.md
│   ├── polygons.md
│   ├── quadrilaterals.md
│   ├── circles-and-circumference.md
│   ├── perimeter-and-area.md
│   ├── geometric-theorems.md
│   └── plane-geometry-exercises.py
│
├── 0.9.2 Trigonometry/
│   ├── trigonometry-fundamentals.md
│   ├── degrees-and-radians.md
│   ├── right-triangle-trigonometry.md
│   ├── sine-cosine-and-tangent.md
│   ├── unit-circle.md
│   ├── trigonometric-identities.md
│   ├── inverse-trigonometric-functions.md
│   ├── sine-and-cosine-laws.md
│   ├── trigonometric-equations.md
│   ├── trigonometric-graphs.md
│   ├── periodic-functions.md
│   ├── trigonometric-applications.md
│   └── trigonometry-exercises.py
│
├── 0.9.3 Analytic Geometry/
│   ├── analytic-geometry-fundamentals.md
│   ├── cartesian-coordinate-system.md
│   ├── distance-between-points.md
│   ├── midpoint-and-section-formula.md
│   ├── slope-and-line-equations.md
│   ├── parallel-and-perpendicular-lines.md
│   ├── distance-from-point-to-line.md
│   ├── circle-equations.md
│   ├── parabola.md
│   ├── ellipse.md
│   ├── hyperbola.md
│   ├── conic-sections.md
│   ├── polar-coordinates.md
│   └── analytic-geometry-exercises.py
│
├── 0.9.4 Vectors in 2D and 3D/
│   ├── vectors-fundamentals.md
│   ├── vectors-in-two-dimensions.md
│   ├── vectors-in-three-dimensions.md
│   ├── vector-magnitude-and-direction.md
│   ├── vector-addition-and-subtraction.md
│   ├── scalar-multiplication.md
│   ├── unit-vectors.md
│   ├── dot-product.md
│   ├── cross-product.md
│   ├── vector-projections.md
│   ├── angles-between-vectors.md
│   ├── lines-and-planes-in-3d.md
│   ├── vector-spaces-introduction.md
│   └── vectors-exercises.py
│
├── 0.9.5 Coordinate Transformations/
│   ├── coordinate-systems.md
│   ├── cartesian-and-polar-coordinates.md
│   ├── cartesian-and-cylindrical-coordinates.md
│   ├── spherical-coordinates.md
│   ├── coordinate-transformations-fundamentals.md
│   ├── translation.md
│   ├── rotation.md
│   ├── scaling.md
│   ├── reflection.md
│   ├── shear-transformation.md
│   ├── transformation-matrices.md
│   ├── homogeneous-coordinates.md
│   ├── affine-transformations.md
│   ├── coordinate-frames-2d-and-3d.md
│   └── coordinate-transformations-exercises.py
│
├── 0.9.6 Geometry in Programming/
│   ├── geometry-with-python.md
│   ├── trigonometry-with-python.md
│   ├── vectors-with-numpy.md
│   ├── geometry-visualization.md
│   ├── collision-detection-fundamentals.md
│   ├── geometric-algorithms.md
│   └── computational-geometry.md
│
├── 0.9.7 Practical Projects/
│   ├── project-trigonometric-calculator.py
│   ├── project-geometry-calculator.py
│   ├── project-vector-calculator.py
│   ├── project-coordinate-transformer.py
│   ├── project-2d-geometry-visualizer.py
│   ├── project-3d-vector-visualizer.py
│   └── projects.md
│
└── 0.9.8 Exercises/
    ├── plane-geometry-exercises.py
    ├── trigonometry-exercises.py
    ├── analytic-geometry-exercises.py
    ├── vectors-exercises.py
    ├── coordinate-transformations-exercises.py
    └── exercises.md
```

---

# 2. Plane Geometry (Geometria Plana)

## Objetivo

Compreender figuras geométricas, medidas, propriedades, relações entre retas, ângulos, polígonos e círculos.

### 2.1 Fundamentals of Plane Geometry

- Conceitos primitivos: ponto, reta e plano.
- Segmentos de reta.
- Semirretas.
- Distância entre pontos.
- Posições relativas entre retas.
- Retas paralelas.
- Retas perpendiculares.
- Retas concorrentes.
- Planos e interseções.

### 2.2 Angles and Angle Measurement

- Ângulos agudos.
- Ângulos retos.
- Ângulos obtusos.
- Ângulos rasos.
- Ângulos complementares.
- Ângulos suplementares.
- Ângulos adjacentes.
- Ângulos opostos pelo vértice.
- Bissetriz de um ângulo.
- Medição de ângulos.

### 2.3 Triangles (Triângulos)

Classificação:

- Equilátero.
- Isósceles.
- Escaleno.
- Retângulo.
- Acutângulo.
- Obtusângulo.

Elementos:

- Lados.
- Vértices.
- Altura.
- Mediana.
- Bissetriz.
- Mediatriz.
- Área.
- Perímetro.

Teorema de Pitágoras:

\[
a^2+b^2=c^2
\]

### 2.4 Triangle Congruence and Similarity

- Congruência de triângulos.
- Semelhança de triângulos.
- Razão de semelhança.
- Proporcionalidade dos lados.
- Teorema de Tales.
- Aplicações de escala.

### 2.5 Polygons (Polígonos)

- Triângulos.
- Quadriláteros.
- Pentágonos.
- Hexágonos.
- Polígonos regulares.
- Polígonos irregulares.
- Ângulos internos e externos.
- Diagonais.
- Perímetro.
- Área.

Soma dos ângulos internos:

\[
S=(n-2)\cdot180^\circ
\]

Número de diagonais:

\[
D=\frac{n(n-3)}{2}
\]

### 2.6 Quadrilaterals (Quadriláteros)

- Quadrado.
- Retângulo.
- Losango.
- Paralelogramo.
- Trapézio.
- Propriedades dos lados e ângulos.
- Áreas e perímetros.

### 2.7 Circles and Circumference (Círculos e Circunferências)

- Centro.
- Raio.
- Diâmetro.
- Corda.
- Arco.
- Setor circular.
- Segmento circular.
- Circunferência.
- Área do círculo.
- Comprimento da circunferência.

Fórmulas:

\[
C=2\pi r
\]

\[
A=\pi r^2
\]

### 2.8 Perimeter and Area

Estudar:

- Área de triângulos.
- Área de quadrados.
- Área de retângulos.
- Área de paralelogramos.
- Área de trapézios.
- Área de losangos.
- Área de círculos.
- Figuras compostas.

### 2.9 Geometric Theorems

- Teorema de Pitágoras.
- Teorema de Tales.
- Relações métricas no triângulo retângulo.
- Teorema da soma dos ângulos.
- Propriedades dos polígonos.
- Propriedades das circunferências.

---

# 3. Trigonometry (Trigonometria)

## Objetivo

Estudar as relações entre ângulos e lados de triângulos, funções periódicas e representações trigonométricas.

### 3.1 Degrees and Radians (Graus e Radianos)

- Medidas em graus.
- Medidas em radianos.
- Conversão de graus para radianos.
- Conversão de radianos para graus.
- Comprimento de arco.
- Ângulo central.

Conversão:

\[
180^\circ=\pi\text{ rad}
\]

\[
\text{Radianos}=\text{Graus}\cdot\frac{\pi}{180}
\]

### 3.2 Right Triangle Trigonometry

- Hipotenusa.
- Cateto oposto.
- Cateto adjacente.
- Ângulos internos.
- Relações trigonométricas.

### 3.3 Sine, Cosine and Tangent

<LearningViz type_id="TRIG_RATIO" locale_override="pt-BR">
\sin(\theta)=\frac{\text{opposite}}{\text{hypotenuse}}
</LearningViz>

<LearningViz type_id="TRIG_RATIO" locale_override="pt-BR">
\cos(\theta)=\frac{\text{adjacent}}{\text{hypotenuse}}
</LearningViz>

<LearningViz type_id="TRIG_RATIO" locale_override="pt-BR">
\tan(\theta)=\frac{\text{opposite}}{\text{adjacent}}
</LearningViz>

Memorização:

- SOH: Sine = Opposite / Hypotenuse.
- CAH: Cosine = Adjacent / Hypotenuse.
- TOA: Tangent = Opposite / Adjacent.

### 3.4 Unit Circle (Círculo Trigonométrico)

- Círculo unitário.
- Quadrantes.
- Coordenadas de pontos.
- Seno como coordenada vertical.
- Cosseno como coordenada horizontal.
- Ângulos notáveis.
- Sinais das funções por quadrante.
- Periodicidade.

<LearningViz type_id="UNIT_CIRCLE" locale_override="pt-BR"/>

### 3.5 Trigonometric Identities (Identidades Trigonométricas)

Identidade fundamental:

<LearningViz type_id="TRIG_IDENTITY_PYTHAGOREAN" locale_override="pt-BR"/>

Outras identidades:

- Identidades recíprocas.
- Identidades de quociente.
- Identidades de soma e diferença.
- Ângulo duplo.
- Ângulo metade.
- Identidades de produto e soma.

### 3.6 Inverse Trigonometric Functions

- Arcsin.
- Arccos.
- Arctan.
- Domínio e imagem.
- Determinação de ângulos.
- Aplicações em geometria e programação.

### 3.7 Sine and Cosine Laws

Lei dos senos:

\[
\frac{a}{\sin A}=
\frac{b}{\sin B}=
\frac{c}{\sin C}
\]

Lei dos cossenos:

\[
c^2=a^2+b^2-2ab\cos C
\]

Aplicações:

- Triângulos não retângulos.
- Distâncias.
- Navegação.
- Topografia.
- Problemas geométricos.

### 3.8 Trigonometric Equations

- Equações com seno.
- Equações com cosseno.
- Equações com tangente.
- Soluções gerais.
- Ângulos notáveis.
- Identidades para simplificação.

### 3.9 Trigonometric Graphs

- Gráfico de seno.
- Gráfico de cosseno.
- Gráfico de tangente.
- Amplitude.
- Período.
- Frequência.
- Deslocamento horizontal.
- Deslocamento vertical.
- Transformações de funções.

### 3.10 Periodic Functions

- Fenômenos periódicos.
- Oscilações.
- Ondas.
- Movimento circular.
- Frequência angular.
- Aplicações em sinais e processamento de áudio.

---

# 4. Analytic Geometry (Geometria Analítica)

## Objetivo

Representar objetos geométricos por meio de coordenadas e equações matemáticas.

### 4.1 Cartesian Coordinate System

- Plano cartesiano.
- Eixo X.
- Eixo Y.
- Origem.
- Quadrantes.
- Pares ordenados.
- Coordenadas.
- Representação de pontos.
- Gráficos de equações.

### 4.2 Distance Between Points

Distância entre dois pontos:

\[
d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}
\]

Exemplo:

\[
A=(1,2),\quad B=(4,6)
\]

\[
d=\sqrt{(4-1)^2+(6-2)^2}=5
\]

### 4.3 Midpoint and Section Formula

Ponto médio:

\[
M=\left(
\frac{x_1+x_2}{2},
\frac{y_1+y_2}{2}
\right)
\]

Divisão de segmentos em uma razão:

- Divisão interna.
- Divisão externa.
- Interpolação linear.

### 4.4 Slope and Line Equations

Coeficiente angular:

\[
m=\frac{y_2-y_1}{x_2-x_1}
\]

Equação reduzida da reta:

\[
y=mx+b
\]

Equação geral:

\[
Ax+By+C=0
\]

Equação ponto-inclinação:

\[
y-y_1=m(x-x_1)
\]

### 4.5 Parallel and Perpendicular Lines

- Retas paralelas.
- Retas perpendiculares.
- Retas coincidentes.
- Interseção entre retas.
- Sistemas de equações lineares.
- Ângulo entre duas retas.

### 4.6 Distance from Point to Line

Distância de um ponto \((x_0,y_0)\) à reta \(Ax+By+C=0\):

\[
d=
\frac{|Ax_0+By_0+C|}
{\sqrt{A^2+B^2}}
\]

### 4.7 Circle Equations

Equação reduzida:

\[
(x-a)^2+(y-b)^2=r^2
\]

Onde:

- \(a,b\): coordenadas do centro.
- \(r\): raio.

### 4.8 Conic Sections (Cônicas)

Estudar:

**Parábola**
- Foco.
- Diretriz.
- Vértice.
- Eixo de simetria.
- Equações.

**Elipse**
- Centro.
- Focos.
- Eixo maior.
- Eixo menor.
- Excentricidade.

**Hipérbole**
- Centro.
- Focos.
- Assíntotas.
- Ramos.
- Excentricidade.

### 4.9 Polar Coordinates (Coordenadas Polares)

- Coordenadas cartesianas.
- Coordenadas polares.
- Raio.
- Ângulo.
- Conversão entre sistemas.

\[
x=r\cos\theta
\]

\[
y=r\sin\theta
\]

\[
r=\sqrt{x^2+y^2}
\]

---

# 5. Vectors in 2D and 3D (Vetores em 2D e 3D)

## Objetivo

Representar grandezas com magnitude e direção e compreender operações vetoriais fundamentais para geometria computacional, gráficos 3D e Machine Learning.

### 5.1 Vector Fundamentals

- Escalares e vetores.
- Magnitude.
- Direção.
- Sentido.
- Componentes.
- Representação geométrica.
- Vetores equivalentes.
- Vetor nulo.
- Vetor oposto.

### 5.2 Vectors in 2D

Representação:

\[
\vec{v}=(v_x,v_y)
\]

Magnitude:

\[
|\vec{v}|=\sqrt{v_x^2+v_y^2}
\]

### 5.3 Vectors in 3D

Representação:

\[
\vec{v}=(v_x,v_y,v_z)
\]

Magnitude:

\[
|\vec{v}|=
\sqrt{v_x^2+v_y^2+v_z^2}
\]

Aplicações:

- Posição espacial.
- Movimento.
- Velocidade.
- Direção.
- Computação gráfica.
- Simulações tridimensionais.

### 5.4 Vector Operations

- Adição.
- Subtração.
- Multiplicação por escalar.
- Normalização.
- Distância entre vetores.
- Combinação linear.

### 5.5 Unit Vectors

- Vetores unitários.
- Eixos cartesianos.
- Base canônica.
- Componentes direcionais.

### 5.6 Dot Product (Produto Escalar)

\[
\vec{a}\cdot\vec{b}
=
a_xb_x+a_yb_y+a_zb_z
\]

Também:

\[
\vec{a}\cdot\vec{b}
=
|\vec{a}||\vec{b}|\cos\theta
\]

Aplicações:

- Ângulo entre vetores.
- Similaridade.
- Projeção.
- Iluminação em computação gráfica.
- Similaridade vetorial em IA.

### 5.7 Cross Product (Produto Vetorial)

\[
\vec{a}\times\vec{b}
\]

- Produto vetorial em 3D.
- Vetor perpendicular.
- Regra da mão direita.
- Área de paralelogramos.
- Aplicações em física e computação gráfica.

### 5.8 Vector Projections

- Projeção escalar.
- Projeção vetorial.
- Componentes paralelas.
- Componentes perpendiculares.
- Aplicações geométricas.

### 5.9 Angles Between Vectors

- Produto escalar.
- Cosseno do ângulo.
- Vetores paralelos.
- Vetores perpendiculares.
- Vetores ortogonais.

### 5.10 Lines and Planes in 3D

- Retas no espaço.
- Equações paramétricas.
- Equações vetoriais.
- Planos.
- Vetor normal.
- Interseção entre retas e planos.
- Distâncias no espaço.

---

# 6. Coordinate Transformations (Transformações de Coordenadas)

## Objetivo

Compreender como representar um mesmo ponto ou objeto em diferentes sistemas de coordenadas e como modificar sua posição, orientação e escala.

### 6.1 Coordinate Systems

- Sistema cartesiano 2D.
- Sistema cartesiano 3D.
- Sistema polar.
- Sistema cilíndrico.
- Sistema esférico.
- Sistemas locais e globais.
- Referenciais e origem.

### 6.2 Cartesian and Polar Transformations

Conversão cartesiana para polar:

\[
r=\sqrt{x^2+y^2}
\]

\[
\theta=\operatorname{atan2}(y,x)
\]

Conversão polar para cartesiana:

\[
x=r\cos\theta
\]

\[
y=r\sin\theta
\]

### 6.3 Cylindrical and Spherical Coordinates

Coordenadas cilíndricas:

\[
x=r\cos\theta,\quad
y=r\sin\theta,\quad z=z
\]

Coordenadas esféricas:

\[
x=\rho\sin\phi\cos\theta
\]

\[
y=\rho\sin\phi\sin\theta
\]

\[
z=\rho\cos\phi
\]

Convenção utilizada: \(\phi\) é o ângulo medido a partir do eixo positivo Z; \(\theta\) é o ângulo azimutal no plano XY.

### 6.4 Translation (Translação)

- Deslocamento de pontos.
- Deslocamento de objetos.
- Vetores de translação.
- Transformações 2D e 3D.

### 6.5 Rotation (Rotação)

- Rotação em torno da origem.
- Rotação em torno de um ponto.
- Rotação 2D.
- Rotação 3D.
- Ângulos de rotação.
- Eixos de rotação.

Matriz de rotação 2D:

\[
R(\theta)=
\begin{bmatrix}
\cos\theta&-\sin\theta\\
\sin\theta&\cos\theta
\end{bmatrix}
\]

### 6.6 Scaling (Escalonamento)

- Ampliação.
- Redução.
- Escala uniforme.
- Escala não uniforme.
- Transformações de tamanho.

\[
S=
\begin{bmatrix}
s_x&0\\
0&s_y
\end{bmatrix}
\]

### 6.7 Reflection (Reflexão)

- Reflexão no eixo X.
- Reflexão no eixo Y.
- Reflexão na origem.
- Reflexão em retas.
- Reflexão em planos.

### 6.8 Shear Transformation (Cisalhamento)

- Cisalhamento horizontal.
- Cisalhamento vertical.
- Matrizes de cisalhamento.
- Alteração de formas geométricas.

### 6.9 Transformation Matrices

- Matrizes de transformação.
- Composição de transformações.
- Ordem das operações.
- Transformações lineares.
- Aplicação de matrizes a vetores.

### 6.10 Homogeneous Coordinates

- Coordenadas homogêneas.
- Representação matricial.
- Translação usando matrizes.
- Rotação e escala combinadas.
- Composição de transformações.
- Aplicações em gráficos 2D e 3D.

### 6.11 Affine Transformations

- Transformações afins.
- Preservação de retas.
- Preservação de paralelismo.
- Combinação de translação, rotação, escala e cisalhamento.

### 6.12 Coordinate Frames 2D and 3D

- Referencial global.
- Referencial local.
- Mudança de referencial.
- Orientação de objetos.
- Transformações entre câmeras e mundo.
- Fundamentos de robótica.

---

# 7. Geometry in Programming (Geometria na Programação)

## Objetivo

Aplicar conceitos geométricos e trigonométricos em algoritmos e aplicações computacionais.

### 7.1 Python Geometry

- Operações geométricas.
- Distâncias.
- Ângulos.
- Áreas.
- Perímetros.
- Coordenadas.
- Cálculo de posições.

### 7.2 Trigonometry with Python

- Funções matemáticas.
- Conversão de graus e radianos.
- Seno, cosseno e tangente.
- Cálculo de ângulos.
- Funções periódicas.
- Visualização de ondas.

### 7.3 Vectors with NumPy

- Criação de vetores.
- Operações vetoriais.
- Magnitude.
- Normalização.
- Produto escalar.
- Produto vetorial.
- Projeções.

### 7.4 Geometry Visualization

- Gráficos 2D.
- Gráficos 3D.
- Representação de vetores.
- Transformações geométricas.
- Superfícies.
- Curvas paramétricas.

### 7.5 Collision Detection Fundamentals

- Colisão entre pontos.
- Colisão entre círculos.
- Colisão entre retângulos.
- Bounding boxes.
- Distâncias entre objetos.
- Interseções geométricas.

### 7.6 Computational Geometry

- Orientação de pontos.
- Interseção entre segmentos.
- Convex hull.
- Point-in-polygon.
- Triangulação.
- Busca geométrica.
- Algoritmos espaciais.

---

# 8. Python Mathematical Tools

## Bibliotecas

| Biblioteca | Aplicação |
|---|---|
| NumPy | Vetores e matrizes |
| Matplotlib | Visualização 2D e 3D |
| SymPy | Cálculo simbólico |
| SciPy | Computação científica |
| Plotly | Visualização interativa |
| Shapely | Geometria computacional 2D |

### 8.1 Trigonometry with Python

```python
import math

angle_degrees = 45

angle_radians = math.radians(angle_degrees)

sine = math.sin(angle_radians)
cosine = math.cos(angle_radians)
tangent = math.tan(angle_radians)

print("Sine:", sine)
print("Cosine:", cosine)
print("Tangent:", tangent)
```

### 8.2 Distance Between Points

```python
import math

A = (2, 3)
B = (6, 6)

distance = math.dist(A, B)

print("Distance:", distance)
```

### 8.3 Vector Operations

```python
import numpy as np

a = np.array([2, 3, 4])
b = np.array([1, 5, 2])

print("Addition:", a + b)
print("Subtraction:", a - b)

print("Magnitude:", np.linalg.norm(a))

print("Dot product:", np.dot(a, b))

print("Cross product:", np.cross(a, b))
```

### 8.4 Coordinate Transformation

```python
import numpy as np

angle = np.radians(45)

rotation_matrix = np.array([
    [np.cos(angle), -np.sin(angle)],
    [np.sin(angle),  np.cos(angle)]
])

point = np.array([1, 0])

rotated_point = rotation_matrix @ point

print(rotated_point)
```

### 8.5 Polar to Cartesian

```python
import math

r = 5
theta = math.radians(30)

x = r * math.cos(theta)
y = r * math.sin(theta)

print("X:", x)
print("Y:", y)
```

---

# 9. Practical Projects (Projetos Práticos)

## Project 1 — Trigonometric Calculator

Criar uma calculadora trigonométrica.

Funcionalidades:
- Entrada de ângulos.
- Conversão graus/radianos.
- Seno, cosseno e tangente.
- Funções trigonométricas inversas.
- Resolução de triângulos.
- Tratamento de erros de domínio.

Tecnologias: Python e Math.

## Project 2 — Geometry Calculator

Criar uma calculadora geométrica.

Funcionalidades:
- Áreas.
- Perímetros.
- Distâncias.
- Circunferências.
- Triângulos.
- Polígonos.
- Círculos.

Tecnologias: Python.

## Project 3 — Vector Calculator

Criar um sistema de operações vetoriais.

Funcionalidades:
- Vetores 2D e 3D.
- Soma e subtração.
- Magnitude.
- Normalização.
- Produto escalar.
- Produto vetorial.
- Ângulo entre vetores.

Tecnologias: Python e NumPy.

## Project 4 — Coordinate Transformer

Criar um sistema de transformação de coordenadas.

Funcionalidades:
- Cartesiano para polar.
- Polar para cartesiano.
- Translação.
- Rotação.
- Escala.
- Reflexão.
- Matrizes de transformação.

Tecnologias: Python e NumPy.

## Project 5 — 2D Geometry Visualizer

Criar uma aplicação para visualizar figuras geométricas.

Funcionalidades:
- Pontos e retas.
- Triângulos e polígonos.
- Círculos.
- Vetores.
- Ângulos.
- Distâncias.
- Transformações em tempo real.

Tecnologias: Python e Matplotlib.

## Project 6 — 3D Vector Visualizer

Criar um visualizador tridimensional.

Funcionalidades:
- Vetores 3D.
- Eixos X, Y e Z.
- Planos.
- Produto vetorial.
- Rotação de vetores.
- Projeções.
- Visualização 3D.

Tecnologias: Python, NumPy e Matplotlib.

---

# 10. Exercises (Exercícios)

## Plane Geometry

1. Calcule áreas e perímetros.
2. Resolva problemas com triângulos.
3. Aplique o Teorema de Pitágoras.
4. Determine ângulos internos de polígonos.
5. Calcule áreas de figuras compostas.
6. Resolva problemas com circunferências.

## Trigonometry

1. Converta graus em radianos.
2. Calcule seno, cosseno e tangente.
3. Identifique ângulos no círculo trigonométrico.
4. Resolva triângulos retângulos.
5. Aplique a lei dos senos.
6. Aplique a lei dos cossenos.
7. Resolva identidades trigonométricas.
8. Construa gráficos de funções trigonométricas.

## Analytic Geometry

1. Determine distâncias entre pontos.
2. Calcule pontos médios.
3. Determine o coeficiente angular de retas.
4. Construa equações de retas.
5. Determine interseções.
6. Construa equações de circunferências.
7. Identifique cônicas.

## Vectors

1. Represente vetores em 2D.
2. Represente vetores em 3D.
3. Calcule magnitudes.
4. Normalize vetores.
5. Calcule produtos escalares.
6. Calcule produtos vetoriais.
7. Determine ângulos entre vetores.
8. Calcule projeções.

## Coordinate Transformations

1. Converta coordenadas cartesianas em polares.
2. Converta coordenadas polares em cartesianas.
3. Aplique translações.
4. Aplique rotações.
5. Aplique escalas.
6. Aplique reflexões.
7. Combine transformações matriciais.
8. Converta coordenadas entre referenciais.

---

# 11. Cheat Sheet — Fórmulas Essenciais

## Plane Geometry

\[
A_{\text{triângulo}}=\frac{b\cdot h}{2}
\]

\[
A_{\text{círculo}}=\pi r^2
\]

\[
C=2\pi r
\]

\[
a^2+b^2=c^2
\]

## Trigonometry

\[
\sin\theta=\frac{\text{oposto}}{\text{hipotenusa}}
\]

\[
\cos\theta=\frac{\text{adjacente}}{\text{hipotenusa}}
\]

\[
\tan\theta=\frac{\text{oposto}}{\text{adjacente}}
\]

\[
\sin^2\theta+\cos^2\theta=1
\]

## Analytic Geometry

\[
d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}
\]

\[
m=\frac{y_2-y_1}{x_2-x_1}
\]

\[
y=mx+b
\]

## Vectors

\[
|\vec{v}|=\sqrt{v_x^2+v_y^2+v_z^2}
\]

\[
\vec{a}\cdot\vec{b}=|\vec{a}||\vec{b}|\cos\theta
\]

\[
\vec{a}\times\vec{b}
\]

## Coordinate Transformations

\[
x=r\cos\theta
\]

\[
y=r\sin\theta
\]

\[
R(\theta)=
\begin{bmatrix}
\cos\theta&-\sin\theta\\
\sin\theta&\cos\theta
\end{bmatrix}
\]

---

# 12. Study Order (Ordem de Estudo)

| Ordem | Conteúdo | Prioridade |
|---|---|---|
| 1 | Plane Geometry | Alta |
| 2 | Trigonometry | Essencial |
| 3 | Analytic Geometry | Essencial |
| 4 | Vectors in 2D and 3D | Essencial |
| 5 | Coordinate Transformations | Alta |
| 6 | Geometry in Programming | Alta |
| 7 | Practical Projects | Alta |

**Pré-requisito:** álgebra básica, funções e conceitos fundamentais do módulo 0.8 — Precalculus.

---

# 13. Estimated Study Time (Tempo Estimado)

| Módulo | Horas |
|---|---:|
| Plane Geometry | 8–12h |
| Trigonometry | 12–18h |
| Analytic Geometry | 12–16h |
| Vectors in 2D and 3D | 12–18h |
| Coordinate Transformations | 12–16h |
| Geometry in Programming | 6–10h |
| Practical Projects | 10–15h |
| **Total** | **72–105h** |

Estimativa para nível introdutório a intermediário, incluindo exercícios e projetos.

---

# 14. Resources (Recursos de Estudo)

## Cursos e plataformas

- Khan Academy — [Geometry](https://www.khanacademy.org/math/geometry)
- Khan Academy — [Trigonometry](https://www.khanacademy.org/math/trigonometry)
- Khan Academy — [Analytic Geometry](https://www.khanacademy.org/math/geometry/hs-geo-analytic-geometry)
- MIT OpenCourseWare — [Mathematics](https://ocw.mit.edu/search/?q=geometry)
- 3Blue1Brown — [Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra)
- Paul's Online Math Notes — [Trigonometry](https://tutorial.math.lamar.edu/)

## Documentação

- [Python Math](https://docs.python.org/3/library/math.html)
- [NumPy](https://numpy.org/doc/)
- [Matplotlib](https://matplotlib.org/stable/)
- [SymPy](https://docs.sympy.org/)
- [Shapely](https://shapely.readthedocs.io/)

---

# 15. Completion Checklist

## Plane Geometry
- [ ] Compreender pontos, retas e planos.
- [ ] Dominar ângulos.
- [ ] Resolver problemas com triângulos.
- [ ] Calcular áreas e perímetros.
- [ ] Compreender círculos e polígonos.

## Trigonometry
- [ ] Converter graus e radianos.
- [ ] Dominar seno, cosseno e tangente.
- [ ] Compreender o círculo trigonométrico.
- [ ] Aplicar identidades trigonométricas.
- [ ] Resolver triângulos.
- [ ] Compreender gráficos trigonométricos.

## Analytic Geometry
- [ ] Dominar o plano cartesiano.
- [ ] Calcular distâncias.
- [ ] Construir equações de retas.
- [ ] Compreender circunferências.
- [ ] Identificar parábolas, elipses e hipérboles.
- [ ] Trabalhar com coordenadas polares.

## Vectors
- [ ] Compreender vetores 2D.
- [ ] Compreender vetores 3D.
- [ ] Calcular magnitudes.
- [ ] Aplicar produto escalar.
- [ ] Aplicar produto vetorial.
- [ ] Calcular projeções e ângulos.

## Coordinate Transformations
- [ ] Converter sistemas de coordenadas.
- [ ] Aplicar translação.
- [ ] Aplicar rotação.
- [ ] Aplicar escala.
- [ ] Aplicar reflexão.
- [ ] Trabalhar com matrizes de transformação.
- [ ] Compreender coordenadas homogêneas.

## Programming
- [ ] Implementar operações geométricas em Python.
- [ ] Utilizar NumPy para vetores.
- [ ] Criar visualizações 2D.
- [ ] Criar visualizações 3D.
- [ ] Construir projetos práticos.

---

# 16. Next Modules — Próximas Etapas

Após concluir o módulo 0.9:

- **1.0 — Linear Algebra:** vetores, espaços vetoriais, matrizes, transformações lineares e autovalores.
- **1.1 — Discrete Mathematics:** lógica, conjuntos, relações, combinatória e grafos.
- **1.2 — Probability and Statistics:** probabilidade, estatística e inferência.
- **1.3 — Numerical Methods:** métodos numéricos, aproximações e soluções computacionais.
- **1.4 — Computational Geometry:** algoritmos geométricos e problemas espaciais.
- **1.5 — Computer Graphics Mathematics:** geometria 3D, câmeras, projeções e renderização.

> **Meta final:** dominar trigonometria, geometria analítica, vetores e transformações de coordenadas, conseguindo implementar cálculos e visualizações geométricas em Python e compreender a matemática por trás de gráficos 2D/3D, jogos, robótica e aplicações de IA.