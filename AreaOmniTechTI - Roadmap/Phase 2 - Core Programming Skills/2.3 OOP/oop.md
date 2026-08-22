# Explicação dos Pilares da OOP

## 1. Encapsulamento
- Oculta dados internos
- Permite acessar atributos via métodos (`getters` e `setters`)
- Reduz acoplamento

## 2. Herança
- Cria hierarquias de classes
- Evita duplicação de código
- Exemplo: `class Cachorro(Animal)`

## 3. Polimorfismo
- Objetos diferentes respondem de forma diferente ao mesmo método
- Exemplo: `som()` para `Cachorro` e `Gato` produz sons distintos

## 4. Abstração
- Define **o que o objeto faz**, não como faz
- Interfaces e classes abstratas são exemplos

## Conclusão
- Entender esses pilares é essencial para **escrever código limpo, modular e fácil de manter**.



##

# PROGRAMAÇÃO ORIENTADA A OBJETOS (OOP) — Guia Completo

> "Tudo é um objeto" — Alan Kay

## Os 4 Pilares do OOP (resumo)
- Encapsulamento — esconder detalhes internos; expor API mínima (getters/setters).  
- Herança — reaproveitar comportamento através de hierarquias.  
- Polimorfismo — mesma interface, comportamentos distintos.  
- Abstração — modelar apenas o essencial; usar interfaces/abstratas.

---

## 1. Encapsulamento — Exemplo: Classe ContaBancaria (6 linguagens)

```java
// JAVA
public class ContaBancaria {
    private String titular;
    private double saldo;

    public ContaBancaria(String titular) {
        this.titular = titular;
        this.saldo = 0.0;
    }

    public void depositar(double valor) {
        if (valor > 0) this.saldo += valor;
    }

    public boolean sacar(double valor) {
        if (valor <= saldo) {
            saldo -= valor;
            return true;
        }
        return false;
    }

    public double getSaldo() { return saldo; }
}
```

```javascript
// JAVASCRIPT (ES2022)
class ContaBancaria {
    #titular;  // privado
    #saldo = 0;

    constructor(titular) {
        this.#titular = titular;
    }

    depositar(valor) {
        if (valor > 0) this.#saldo += valor;
    }

    sacar(valor) {
        if (valor <= this.#saldo) {
            this.#saldo -= valor;
            return true;
        }
        return false;
    }

    get saldo() { return this.#saldo; }
}
```

```csharp
// C#
public class ContaBancaria
{
    private string Titular { get; set; }
    private decimal Saldo { get; set; } = 0;

    public ContaBancaria(string titular)
    {
        Titular = titular;
    }

    public void Depositar(decimal valor)
    {
        if (valor > 0) Saldo += valor;
    }

    public bool Sacar(decimal valor)
    {
        if (valor <= Saldo) {
            Saldo -= valor;
            return true;
        }
        return false;
    }

    public decimal GetSaldo() => Saldo;
}
```

```cpp
// C++
#include <string>

class ContaBancaria {
private:
    std::string titular;
    double saldo = 0;

public:
    ContaBancaria(std::string t) : titular(std::move(t)) {}

    void depositar(double valor) {
        if (valor > 0) saldo += valor;
    }

    bool sacar(double valor) {
        if (valor <= saldo) {
            saldo -= valor;
            return true;
        }
        return false;
    }

    double getSaldo() const { return saldo; }
};
```

```c
/* C (OOP simulado com struct + funções) */
#include <string.h>

typedef struct {
    char titular[50];
    double saldo;
} ContaBancaria;

void init_conta(ContaBancaria* c, const char* titular) {
    strncpy(c->titular, titular, sizeof(c->titular)-1);
    c->titular[sizeof(c->titular)-1] = '\0';
    c->saldo = 0.0;
}

void depositar(ContaBancaria* c, double valor) {
    if (valor > 0) c->saldo += valor;
}

int sacar(ContaBancaria* c, double valor) {
    if (valor <= c->saldo) {
        c->saldo -= valor;
        return 1;
    }
    return 0;
}
```

```python
# PYTHON
class ContaBancaria:
    def __init__(self, titular):
        self._titular = titular      # protegido
        self.__saldo = 0             # privado (name mangling)

    def depositar(self, valor):
        if valor > 0:
            self.__saldo += valor

    def sacar(self, valor):
        if valor <= self.__saldo:
            self.__saldo -= valor
            return True
        return False

    @property
    def saldo(self):
        return self.__saldo
```

---

## 2. Herança + Polimorfismo

```java
// JAVA
abstract class Funcionario {
    protected String nome;
    public Funcionario(String nome){ this.nome = nome; }
    public abstract double calcularSalario();
}

class Desenvolvedor extends Funcionario {
    public Desenvolvedor(String nome) { super(nome); }
    public double calcularSalario() { return 15000; }
}

class Gerente extends Funcionario {
    public Gerente(String nome) { super(nome); }
    public double calcularSalario() { return 25000 + 5000; } // bônus
}
```

```javascript
// JAVASCRIPT
class Funcionario {
    constructor(nome) { this.nome = nome; }
    calcularSalario() { throw new Error("Método abstrato"); }
}

class Desenvolvedor extends Funcionario {
    calcularSalario() { return 15000; }
}

class Gerente extends Funcionario {
    calcularSalario() { return 30000; }
}
```

```python
# PYTHON - Duck typing
class Desenvolvedor:
    def calcular_salario(self): return 15000

class Gerente:
    def calcular_salario(self): return 30000

def pagar_salarios(funcionarios):
    for f in funcionarios:
        print(f"Pagando R${f.calcular_salario()}")
```

---

## 3. Abstração + Interface

```java
// JAVA - Interface
public interface Pagavel {
    double calcularPagamento();
}

public class Freelancer implements Pagavel {
    public double calcularPagamento() { return 12000; }
}
```

```csharp
// C# - Interface
public interface IPagavel {
    decimal CalcularPagamento();
}

public record Estagiario(string Nome) : IPagavel {
    public decimal CalcularPagamento() => 2000;
}
```

---

## Resumo Rápido por Linguagem

| Linguagem | Encapsulamento | Herança | Polimorfismo | Abstração | Observação |
|---|---|---|---|---|---|
| Java | private, getters/setters | extends | sobrescrita, interfaces | abstract class, interface | Forte tipagem, verbose |
| JavaScript | #private (ES2022) | extends | sobrescrita | classes abstratas simuladas | Flexível, dinâmico |
| C# | private, properties | base/derived | override, interfaces | abstract, interface | Elegante, moderno |
| C++ | private/public | class inheritance | virtual/override | abstract base classes | Poderoso, manual memória |
| C | struct + funções (simulado) | — | — | — | OOP manual, sem suporte nativo |
| Python | _protected, __private | class Child(Parent) | duck typing | ABCs (abc module) | Muito dinâmico, produtivo |

---

## Dica de Ouro para Entrevistas (resposta curta e eficaz)
Pergunta: "Explique OOP com exemplo real."  
Resposta matadora:
"Imagine um carro.
- Encapsulamento: você acelera com o pedal, não precisa saber como o motor funciona.
- Herança: CarroElétrico herda de Carro.
- Polimorfismo: acelerar() funciona diferente em CarroCombustão e CarroElétrico.
- Abstração: você dirige um 'Veículo', não importa o tipo."

---

## Conclusão
OOP é sobre modelar domínio com objetos que encapsulam estado e comportamento, reutilizar via herança/composição, permitir flexibilidade com polimorfismo e simplificar com abstração. Domine padrões (Factory, Strategy, Observer) e práticas (SRP, SOLID) para código sênior.
