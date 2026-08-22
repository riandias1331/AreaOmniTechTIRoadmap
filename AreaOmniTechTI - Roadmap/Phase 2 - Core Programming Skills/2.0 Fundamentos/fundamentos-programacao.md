# Programação Geral — Guia Rápido (foco: JS, Python, C#, Java, C, C++)

Resumo: visão prática e concisa dos conceitos essenciais de programação, com exemplos curtos nas seis linguagens.

---

// ...existing code...

## 1. Variáveis e Tipos de Dados
Definição: armazenamento nomeado de valores. Tipagem: dinâmica (JS, Python) vs estática (C#, Java, C, C++).  
Tipos comuns: inteiro, ponto flutuante, string, boolean, nulo (null/None), array/list, objeto/dicionário.

- JS: let/const/var
```javascript
let x = 10;           // number (inteiro/float)
const name = "Ana";   // string
let flag = true;      // boolean
let arr = [1,2,3];    // array
let obj = {a:1};      // object
```
- Python:
```python
x = 10                # int
pi = 3.14             # float
name = "Ana"          # str
flag = True           # bool
arr = [1,2,3]         # list
obj = {"a":1}         # dict
```
- C#:
```csharp
int x = 10;
double pi = 3.14;
string name = "Ana";
bool flag = true;
int[] arr = {1,2,3};
```
- Java:
```java
int x = 10;
double pi = 3.14;
String name = "Ana";
boolean flag = true;
int[] arr = {1,2,3};
```
- C:
```c
int x = 10;
double pi = 3.14;
char name[] = "Ana";
_Bool flag = 1;
int arr[] = {1,2,3};
```
- C++:
```cpp
int x = 10;
double pi = 3.14;
std::string name = "Ana";
bool flag = true;
std::vector<int> arr = {1,2,3};
```

---

## 1. Variáveis e Tipos de Dados
Definição: armazenamento nomeado de valores. Tipagem: dinâmica (JS, Python) vs estática (C#, Java, C, C++).  
Tipos comuns: inteiro, ponto flutuante, string, boolean, nulo (null/None), array/list, objeto/dicionário.

- JS: let/const/var
```javascript
let x = 10;           // number (inteiro/float)
const name = "Ana";   // string
let flag = true;      // boolean
let arr = [1,2,3];    // array
let obj = {a:1};      // object
```
- Python:
```python
x = 10                # int
pi = 3.14             # float
name = "Ana"          # str
flag = True           # bool
arr = [1,2,3]         # list
obj = {"a":1}         # dict
```
- C#:
```csharp
int x = 10;
double pi = 3.14;
string name = "Ana";
bool flag = true;
int[] arr = {1,2,3};
```
- Java:
```java
int x = 10;
double pi = 3.14;
String name = "Ana";
boolean flag = true;
int[] arr = {1,2,3};
```
- C:
```c
int x = 10;
double pi = 3.14;
char name[] = "Ana";
_Bool flag = 1;
int arr[] = {1,2,3};
```
- C++:
```cpp
int x = 10;
double pi = 3.14;
std::string name = "Ana";
bool flag = true;
std::vector<int> arr = {1,2,3};
```


## 2. Estruturas de controle (condicionais)
If / else / switch — direcionam fluxo conforme condições.

- JS:
```javascript
if (x > 0) console.log("positivo");
else console.log("não positivo");
```
- Python:
```python
if x > 0:
    print("positivo")
else:
    print("não positivo")
```
- C#/Java/C/C++ sintaxe similar usando if/else; switch variável por igualdade.

---

## 3. Operações matemáticas e lógicas
Operadores aritméticos (+ - * / %), operadores lógicos (&&, ||, ! / and, or, not).

Exemplo (JS):
```javascript
let soma = a + b;
let ok = (a > 0) && (b > 0);
```

---

## 4. Loops (repetição)
For, while, do-while e loops específicos (for..of, for..in em JS).

- JS:
```javascript
for (let i=0;i<5;i++) console.log(i);
```
- Python:
```python
for i in range(5):
    print(i)
```
- C#/Java/C/C++ usam for/while/do-while com sintaxe C-like.

---

## 5. Funções / Métodos
Encapsulam lógica reutilizável. Funções de primeira classe em JS/Python.

- JS:
```javascript
function soma(a,b){ return a+b; }
const f = (x)=>x*x;
```
- Python:
```python
def soma(a,b): return a+b
```
- C#/Java/C++: métodos em classes; C: funções livres.

---

## 6. Async / Await & Concorrência
Modelos: async/await (JS, C#, Python), threads/processos (Java, C#, C++, C).

- JS (async/await):
```javascript
async function fetchData(){ 
  const r = await fetch(url);
  return await r.json();
}
```
- Python (asyncio):
```python
import asyncio
async def main(): await asyncio.sleep(1)
```
- C#: async Task, await
- Java/C/C++: threads (Thread, std::thread, pthreads) e concorrência com locks/async libs.

Observação: async/await trata operações I/O assíncronas; threads lidam com paralelismo.

---

## 7. Tratamento de erros (try / catch / finally)
Captura exceções/erros para evitar crash.

- JS:
```javascript
try { risky(); } catch(e) { console.error(e); } finally { cleanup(); }
```
- Python:
```python
try:
    risky()
except Exception as e:
    print(e)
finally:
    cleanup()
```
- C#/Java/C++: try/catch/finally (C++ usa RAII e try/catch; finally em C++ não existe — usar destructors).

---

## 8. Programação Orientada a Objetos (OOP)
Conceitos: encapsulamento, herança, polimorfismo, abstração. Sintaxe por linguagem:

- JS (classes ES6):
```javascript
class Pessoa { constructor(nome){ this.nome = nome } }
```
- Python:
```python
class Pessoa:
    def __init__(self, nome): self.nome = nome
```
- C#/Java/C++: classes com membros privados/properties e métodos; C com structs e funções (simulação).

---

## 9. Estruturas de dados comuns
Array/list, set, map/dict, stack, queue, linked list, tree, hash table.

- JS: Array, Map, Set
- Python: list, dict, set, deque (collections)
- C#: List<>, Dictionary<>
- Java: ArrayList, HashMap, HashSet
- C/C++: arrays, std::vector, std::map, std::unordered_map, listas ligadas manuais

---

## 10. Entrada e saída (I/O) e arquivos
Leitura/gravação de arquivos e streams; APIs específicas por linguagem.

- JS (Node):
```javascript
const fs = require('fs');
fs.readFileSync('file.txt','utf8');
```
- Python:
```python
with open('file.txt') as f: data = f.read()
```
- C#: File.ReadAllText(...)
- Java: Files.readAllBytes(Paths.get(...))
- C: fopen/fread/fwrite
- C++: std::ifstream/std::ofstream

---

## 11. Memória e gerenciamento (importante em C/C++)
- C: malloc/free — manual; cuidado com leaks e buffer overflow.
- C++: new/delete, RAII, smart pointers (unique_ptr, shared_ptr).
- Linguagens gerenciadas (JS, Python, C#, Java) têm garbage collector.

---

## 12. Compilação, ambiente e ferramentas
- C/C++: gcc/clang, g++, make, CMake.
- Java: javac, javapackager, Maven/Gradle.
- C#: dotnet build, MSBuild.
- JS: node/npm, bundlers (webpack).
- Python: interpretado (python3), pip, venv.

---

## 13. Testes, depuração e qualidade
- Unit tests: Jest (JS), unittest/pytest (Python), NUnit/xUnit (C#), JUnit (Java), gtest (C++).
- Debuggers: Chrome DevTools, pdb, Visual Studio, gdb/lldb.
- Linters/formatadores: ESLint, Black (Python), StyleCop, Checkstyle, clang-format.

---

## 14. Boas práticas resumidas
- Nomeie variáveis claras; siga convenções da linguagem.  
- Modularize código (funções pequenas, single responsibility).  
- Evite duplicação (DRY).  
- Valide entradas e trate erros.  
- Use controle de versão (git).  
- Escreva testes automatizados.  
- Proteja dados e evite vulnerabilidades (injeção, buffer overflow).  

---

## 15. Próximos passos sugeridos
- Aprenda depuração e profiling (identificar gargalos).  
- Estude estruturas de dados e algoritmos (complexidade O(n)).  
- Pratique construção de pequenos projetos completos (CLI, API, app).  
- Entenda deploy/CI-CD e containers (Docker).

---

Arquivo: `programacao-geral.md` — localização: 01-programming-languages/01-fundamentos.  
```// filepath: e:\USER\Documents\RIANMG\AreaTI\learn\AreaOmniTechTIRoadmap\AreaOmniTechTI\01-programming-languages\01-fundamentos\programacao-geral.md

# Programação Geral — Guia Rápido (foco: JS, Python, C#, Java, C, C++)

Resumo: visão prática e concisa dos conceitos essenciais de programação, com exemplos curtos nas seis linguagens.

---

## 1. Variáveis
Definição: armazenamento nomeado de valores. Tipagem: dinâmica (JS, Python) vs estática (C#, Java, C, C++).

- JS: let/const/var
```javascript
let x = 10;
const name = "Ana";
```
- Python:
```python
x = 10
name = "Ana"
```
- C#:
```csharp
int x = 10;
string name = "Ana";
```
- Java:
```java
int x = 10;
String name = "Ana";
```
- C:
```c
int x = 10;
char name[] = "Ana";
```
- C++:
```cpp
int x = 10;
std::string name = "Ana";
```

---

## 2. Estruturas de controle (condicionais)
If / else / switch — direcionam fluxo conforme condições.

- JS:
```javascript
if (x > 0) console.log("positivo");
else console.log("não positivo");
```
- Python:
```python
if x > 0:
    print("positivo")
else:
    print("não positivo")
```
- C#/Java/C/C++ sintaxe similar usando if/else; switch variável por igualdade.

---

## 3. Operações matemáticas e lógicas
Operadores aritméticos (+ - * / %), operadores lógicos (&&, ||, ! / and, or, not).

Exemplo (JS):
```javascript
let soma = a + b;
let ok = (a > 0) && (b > 0);
```

---

## 4. Loops (repetição)
For, while, do-while e loops específicos (for..of, for..in em JS).

- JS:
```javascript
for (let i=0;i<5;i++) console.log(i);
```
- Python:
```python
for i in range(5):
    print(i)
```
- C#/Java/C/C++ usam for/while/do-while com sintaxe C-like.

---

## 5. Funções / Métodos
Encapsulam lógica reutilizável. Funções de primeira classe em JS/Python.

- JS:
```javascript
function soma(a,b){ return a+b; }
const f = (x)=>x*x;
```
- Python:
```python
def soma(a,b): return a+b
```
- C#/Java/C++: métodos em classes; C: funções livres.

---

## 6. Async / Await & Concorrência
Modelos: async/await (JS, C#, Python), threads/processos (Java, C#, C++, C).

- JS (async/await):
```javascript
async function fetchData(){ 
  const r = await fetch(url);
  return await r.json();
}
```
- Python (asyncio):
```python
import asyncio
async def main(): await asyncio.sleep(1)
```
- C#: async Task, await
- Java/C/C++: threads (Thread, std::thread, pthreads) e concorrência com locks/async libs.

Observação: async/await trata operações I/O assíncronas; threads lidam com paralelismo.

---

## 7. Tratamento de erros (try / catch / finally)
Captura exceções/erros para evitar crash.

- JS:
```javascript
try { risky(); } catch(e) { console.error(e); } finally { cleanup(); }


mongoose.connect()
    .then(() => {

    })
    .catch(() => console.log())

app.listen(port () => {
    console.log('server is running')
})


```
- Python:
```python
try:
    risky()
except Exception as e:
    print(e)
finally:
    cleanup()
```
- C#/Java/C++: try/catch/finally (C++ usa RAII e try/catch; finally em C++ não existe — usar destructors).

---

## 8. Programação Orientada a Objetos (OOP)
Conceitos: encapsulamento, herança, polimorfismo, abstração. Sintaxe por linguagem:

- JS (classes ES6):
```javascript
class Pessoa { constructor(nome){ this.nome = nome } }
```
- Python:
```python
class Pessoa:
    def __init__(self, nome): self.nome = nome
```
- C#/Java/C++: classes com membros privados/properties e métodos; C com structs e funções (simulação).

---

## 9. Estruturas de dados comuns
Array/list, set, map/dict, stack, queue, linked list, tree, hash table.

- JS: Array, Map, Set
- Python: list, dict, set, deque (collections)
- C#: List<>, Dictionary<>
- Java: ArrayList, HashMap, HashSet
- C/C++: arrays, std::vector, std::map, std::unordered_map, listas ligadas manuais

---

## 10. Entrada e saída (I/O) e arquivos
Leitura/gravação de arquivos e streams; APIs específicas por linguagem.

- JS (Node):
```javascript
const fs = require('fs');
fs.readFileSync('file.txt','utf8');
```
- Python:
```python
with open('file.txt') as f: data = f.read()
```
- C#: File.ReadAllText(...)
- Java: Files.readAllBytes(Paths.get(...))
- C: fopen/fread/fwrite
- C++: std::ifstream/std::ofstream

---

## 11. Memória e gerenciamento (importante em C/C++)
- C: malloc/free — manual; cuidado com leaks e buffer overflow.
- C++: new/delete, RAII, smart pointers (unique_ptr, shared_ptr).
- Linguagens gerenciadas (JS, Python, C#, Java) têm garbage collector.

---

## 12. Compilação, ambiente e ferramentas
- C/C++: gcc/clang, g++, make, CMake.
- Java: javac, javapackager, Maven/Gradle.
- C#: dotnet build, MSBuild.
- JS: node/npm, bundlers (webpack).
- Python: interpretado (python3), pip, venv.

---

## 13. Testes, depuração e qualidade
- Unit tests: Jest (JS), unittest/pytest (Python), NUnit/xUnit (C#), JUnit (Java), gtest (C++).
- Debuggers: Chrome DevTools, pdb, Visual Studio, gdb/lldb.
- Linters/formatadores: ESLint, Black (Python), StyleCop, Checkstyle, clang-format.

---

## 14. Boas práticas resumidas
- Nomeie variáveis claras; siga convenções da linguagem.  
- Modularize código (funções pequenas, single responsibility).  
- Evite duplicação (DRY).  
- Valide entradas e trate erros.  
- Use controle de versão (git).  
- Escreva testes automatizados.  
- Proteja dados e evite vulnerabilidades (injeção, buffer overflow).  

---

## 15. Próximos passos sugeridos
- Aprenda depuração e profiling (identificar gargalos).  
- Estude estruturas de dados e algoritmos (complexidade O(n)).  
- Pratique construção de pequenos projetos completos (CLI, API, app).  
- Entenda deploy/CI-CD e containers (Docker).

---

Arquivo: `programacao-geral.md` — localização: 01-programming-languages/01-fundamentos.  