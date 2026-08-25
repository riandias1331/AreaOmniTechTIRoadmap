**AreaTI**
## 2º Semestre – Superfaculdade AreaTIOmnitech - Programação Orientada a Objetos (OOP)


Programação Orientada a Objetos (OOP) organiza o código em **objetos**, que combinam **atributos** (dados/propriedades) e **métodos** (funções/comportamentos). É o paradigma mais usado em desenvolvimento profissional.

### 🎯 Objetivos da OOP
- Modularidade: Código organizado e reutilizável
- Manutenibilidade: Fácil de atualizar e corrigir
- Escalabilidade: Crescimento estruturado
- Compreensibilidade: Código que faz sentido

---

## 🏛️ Os 4 Pilares da OOP

### 1️⃣ Encapsulamento
Proteger dados internos, expondo apenas o necessário através de getters/setters.

### 2️⃣ Herança
Classes derivadas herdam atributos e métodos de classes base (pai).

### 3️⃣ Polimorfismo
Métodos com mesmo nome, mas comportamentos diferentes em classes diferentes.

### 4️⃣ Abstração
Simplificar sistemas, focando em funcionalidades essenciais, escondendo complexidade.

---

## 📚 Índice

1. [Conceitos Fundamentais](#conceitos-fundamentais)
2. [Encapsulamento](#encapsulamento)
3. [Herança](#herança)
4. [Polimorfismo](#polimorfismo)
5. [Abstração](#abstração)
6. [Interfaces](#interfaces)
7. [Design Patterns](#design-patterns)
8. [Boas Práticas](#boas-práticas)
9. [Exercícios](#exercícios)

---

## Conceitos Fundamentais

### Classes e Objetos

Uma **classe** é um template/blueprint, um **objeto** é uma instância da classe.

#### JavaScript
```javascript
// Definição da classe
class Pessoa {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }
  
  // Método
  apresentar() {
    return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos`;
  }
  
  fazerAniversario() {
    this.idade++;
    return `${this.nome} agora tem ${this.idade} anos!`;
  }
}

// Criando objetos (instâncias)
const pessoa1 = new Pessoa("João", 25);
const pessoa2 = new Pessoa("Maria", 30);

console.log(pessoa1.apresentar()); // Olá, meu nome é João e tenho 25 anos
console.log(pessoa1.fazerAniversario()); // João agora tem 26 anos!
```

#### Python
```python
# Definição da classe
class Pessoa:
    def __init__(self, nome, idade):
        self.nome = nome
        self.idade = idade
    
    # Método
    def apresentar(self):
        return f"Olá, meu nome é {self.nome} e tenho {self.idade} anos"
    
    def fazer_aniversario(self):
        self.idade += 1
        return f"{self.nome} agora tem {self.idade} anos!"

# Criando objetos (instâncias)
pessoa1 = Pessoa("João", 25)
pessoa2 = Pessoa("Maria", 30)

print(pessoa1.apresentar()) # Olá, meu nome é João e tenho 25 anos
print(pessoa1.fazer_aniversario()) # João agora tem 26 anos!
```

#### Java
```java
class Pessoa {
    private String nome;
    private int idade;
    
    // Construtor
    public Pessoa(String nome, int idade) {
        this.nome = nome;
        this.idade = idade;
    }
    
    // Método
    public String apresentar() {
        return "Olá, meu nome é " + nome + " e tenho " + idade + " anos";
    }
    
    public String fazerAniversario() {
        idade++;
        return nome + " agora tem " + idade + " anos!";
    }
}

public class Main {
    public static void main(String[] args) {
        Pessoa pessoa1 = new Pessoa("João", 25);
        Pessoa pessoa2 = new Pessoa("Maria", 30);
        
        System.out.println(pessoa1.apresentar());        // Olá, meu nome é João e tenho 25 anos
        System.out.println(pessoa1.fazerAniversario());  // João agora tem 26 anos!
    }
}
```

#### C#
```csharp
using System;

class Pessoa {
    public string Nome { get; set; }
    public int Idade { get; set; }
    
    // Construtor
    public Pessoa(string nome, int idade) {
        Nome = nome;
        Idade = idade;
    }
    
    // Método
    public string Apresentar() {
        return $"Olá, meu nome é {Nome} e tenho {Idade} anos";
    }
    
    public string FazerAniversario() {
        Idade++;
        return $"{Nome} agora tem {Idade} anos!";
    }
}

class Program {
    static void Main() {
        Pessoa pessoa1 = new Pessoa("João", 25);
        Pessoa pessoa2 = new Pessoa("Maria", 30);
        
        Console.WriteLine(pessoa1.Apresentar());        // Olá, meu nome é João e tenho 25 anos
        Console.WriteLine(pessoa1.FazerAniversario());  // João agora tem 26 anos!
    }
}
```

---

## Encapsulamento

### 📌 Conceito
Proteger dados internos através de modificadores de acesso: `private`, `protected`, `public`.

### 🔐 Modificadores de Acesso
| Modificador | Acesso | Visibilidade |
|-------------|--------|--------------|
| `public` | Irrestrito | Qualquer lugar |
| `private` | Classe | Apenas a classe |
| `protected` | Herança | Classe e filhas |
| `internal` (C#) | Assembly | Mesmo assembly |

### 💻 Implementações

#### JavaScript
```javascript
class ContaBancaria {
  constructor(titular, saldo) {
    this.titular = titular;
    this._saldo = saldo; // Convenção: _ indica privado
  }
  
  // Getter
  get saldo() {
    return this._saldo;
  }
  
  // Setter com validação
  set saldo(valor) {
    if (valor >= 0) {
      this._saldo = valor;
    } else {
      console.log("Saldo não pode ser negativo!");
    }
  }
  
  depositar(valor) {
    if (valor > 0) {
      this._saldo += valor;
      return `Depósito de R$${valor} realizado. Saldo: R$${this._saldo}`;
    }
    return "Valor inválido!";
  }
  
  sacar(valor) {
    if (valor > 0 && valor <= this._saldo) {
      this._saldo -= valor;
      return `Saque de R$${valor} realizado. Saldo: R$${this._saldo}`;
    }
    return "Saque inválido!";
  }
}

const conta = new ContaBancaria("João", 1000);
console.log(conta.saldo);           // 1000
console.log(conta.depositar(500));  // Depósito de R$500 realizado. Saldo: R$1500
console.log(conta.sacar(200));      // Saque de R$200 realizado. Saldo: R$1300
```

#### Python
```python
class ContaBancaria:
    def __init__(self, titular, saldo):
        self.titular = titular
        self._saldo = saldo  # Convenção: _ indica privado
    
    # Getter
    @property
    def saldo(self):
        return self._saldo
    
    # Setter com validação
    @saldo.setter
    def saldo(self, valor):
        if valor >= 0:
            self._saldo = valor
        else:
            print("Saldo não pode ser negativo!")
    
    def depositar(self, valor):
        if valor > 0:
            self._saldo += valor
            return f"Depósito de R${valor} realizado. Saldo: R${self._saldo}"
        return "Valor inválido!"
    
    def sacar(self, valor):
        if valor > 0 and valor <= self._saldo:
            self._saldo -= valor
            return f"Saque de R${valor} realizado. Saldo: R${self._saldo}"
        return "Saque inválido!"

conta = ContaBancaria("João", 1000)
print(conta.saldo)           # 1000
print(conta.depositar(500))  # Depósito de R$500 realizado. Saldo: R$1500
print(conta.sacar(200))      # Saque de R$200 realizado. Saldo: R$1300
```

#### Java
```java
class ContaBancaria {
    private String titular;
    private double saldo;
    
    public ContaBancaria(String titular, double saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }
    
    // Getter
    public double getSaldo() {
        return saldo;
    }
    
    // Setter com validação
    public void setSaldo(double valor) {
        if (valor >= 0) {
            this.saldo = valor;
        } else {
            System.out.println("Saldo não pode ser negativo!");
        }
    }
    
    public String depositar(double valor) {
        if (valor > 0) {
            saldo += valor;
            return String.format("Depósito de R$%.2f realizado. Saldo: R$%.2f", valor, saldo);
        }
        return "Valor inválido!";
    }
    
    public String sacar(double valor) {
        if (valor > 0 && valor <= saldo) {
            saldo -= valor;
            return String.format("Saque de R$%.2f realizado. Saldo: R$%.2f", valor, saldo);
        }
        return "Saque inválido!";
    }
}

public class Main {
    public static void main(String[] args) {
        ContaBancaria conta = new ContaBancaria("João", 1000);
        System.out.println(conta.getSaldo());       // 1000.0
        System.out.println(conta.depositar(500));   // Depósito de R$500.00 realizado. Saldo: R$1500.00
        System.out.println(conta.sacar(200));       // Saque de R$200.00 realizado. Saldo: R$1300.00
    }
}
```

#### C#
```csharp
using System;

class ContaBancaria {
    public string Titular { get; set; }
    private double _saldo;
    
    public double Saldo {
        get { return _saldo; }
        set {
            if (value >= 0) {
                _saldo = value;
            } else {
                Console.WriteLine("Saldo não pode ser negativo!");
            }
        }
    }
    
    public ContaBancaria(string titular, double saldo) {
        Titular = titular;
        _saldo = saldo;
    }
    
    public string Depositar(double valor) {
        if (valor > 0) {
            _saldo += valor;
            return $"Depósito de R${valor:F2} realizado. Saldo: R${_saldo:F2}";
        }
        return "Valor inválido!";
    }
    
    public string Sacar(double valor) {
        if (valor > 0 && valor <= _saldo) {
            _saldo -= valor;
            return $"Saque de R${valor:F2} realizado. Saldo: R${_saldo:F2}";
        }
        return "Saque inválido!";
    }
}

class Program {
    static void Main() {
        ContaBancaria conta = new ContaBancaria("João", 1000);
        Console.WriteLine(conta.Saldo);             // 1000
        Console.WriteLine(conta.Depositar(500));    // Depósito de R$500.00 realizado. Saldo: R$1500.00
        Console.WriteLine(conta.Sacar(200));        // Saque de R$200.00 realizado. Saldo: R$1300.00
    }
}
```

---

## Herança

### 📌 Conceito
Permite que uma classe filha (derivada) herde atributos e métodos de uma classe pai (base).

### 🎯 Benefícios
- Reutilização de código
- Hierarquia lógica
- Extensibilidade

#### JavaScript
```javascript
// Classe base (pai)
class Animal {
    constructor(nome) {
        this.nome = nome;
    }
    
    fazer_som() {
        return `${this.nome} faz um som`;
    }
    
    apresentar() {
        return `Sou um animal chamado ${this.nome}`;
    }
}

// Classe derivada (filha)
class Cachorro extends Animal {
    constructor(nome, raca) {
        super(nome); // Chama construtor da classe pai
        this.raca = raca;
    }
    
    // Sobrescrita de método
    fazer_som() {
        return `${this.nome} late: Au au!`;
    }
    
    buscar() {
        return `${this.nome} foi buscar a bolinha`;
    }
}

const dog = new Cachorro("Rex", "Labrador");
console.log(dog.apresentar());  // Sou um animal chamado Rex
console.log(dog.fazer_som());   // Rex late: Au au!
console.log(dog.buscar());      // Rex foi buscar a bolinha
```

#### Python
```python
# Classe base (pai)
class Animal:
    def __init__(self, nome):
        self.nome = nome
    
    def fazer_som(self):
        return f"{self.nome} faz um som"
    
    def apresentar(self):
        return f"Sou um animal chamado {self.nome}"

# Classe derivada (filha)
class Cachorro(Animal):
    def __init__(self, nome, raca):
        super().__init__(nome)  # Chama construtor da classe pai
        self.raca = raca
    
    # Sobrescrita de método
    def fazer_som(self):
        return f"{self.nome} late: Au au!"
    
    def buscar(self):
        return f"{self.nome} foi buscar a bolinha"

dog = Cachorro("Rex", "Labrador")
print(dog.apresentar())  # Sou um animal chamado Rex
print(dog.fazer_som())   # Rex late: Au au!
print(dog.buscar())      # Rex foi buscar a bolinha
```

#### Java
```java
// Classe base (pai)
class Animal {
    protected String nome;
    
    public Animal(String nome) {
        this.nome = nome;
    }
    
    public String fazer_som() {
        return nome + " faz um som";
    }
    
    public String apresentar() {
        return "Sou um animal chamado " + nome;
    }
}

// Classe derivada (filha)
class Cachorro extends Animal {
    private String raca;
    
    public Cachorro(String nome, String raca) {
        super(nome); // Chama construtor da classe pai
        this.raca = raca;
    }
    
    // Sobrescrita de método
    @Override
    public String fazer_som() {
        return nome + " late: Au au!";
    }
    
    public String buscar() {
        return nome + " foi buscar a bolinha";
    }
}

public class Main {
    public static void main(String[] args) {
        Cachorro dog = new Cachorro("Rex", "Labrador");
        System.out.println(dog.apresentar());  // Sou um animal chamado Rex
        System.out.println(dog.fazer_som());   // Rex late: Au au!
        System.out.println(dog.buscar());      // Rex foi buscar a bolinha
    }
}
```

#### C#
```csharp
using System;

// Classe base (pai)
class Animal {
    protected string Nome;
    
    public Animal(string nome) {
        Nome = nome;
    }
    
    public virtual string FazerSom() {
        return $"{Nome} faz um som";
    }
    
    public string Apresentar() {
        return $"Sou um animal chamado {Nome}";
    }
}

// Classe derivada (filha)
class Cachorro : Animal {
    private string raca;
    
    public Cachorro(string nome, string raca) : base(nome) {
        this.raca = raca;
    }
    
    // Sobrescrita de método
    public override string FazerSom() {
        return $"{Nome} late: Au au!";
    }
    
    public string Buscar() {
        return $"{Nome} foi buscar a bolinha";
    }
}

class Program {
    static void Main() {
        Cachorro dog = new Cachorro("Rex", "Labrador");
        Console.WriteLine(dog.Apresentar());  // Sou um animal chamado Rex
        Console.WriteLine(dog.FazerSom());    // Rex late: Au au!
        Console.WriteLine(dog.Buscar());      // Rex foi buscar a bolinha
    }
}
```

---

## Polimorfismo

### 📌 Conceito
Métodos com mesmo nome podem ter comportamentos diferentes em classes diferentes.

### 📦 Tipos
- **Polimorfismo de Sobrescrita**: Override (herança)
- **Polimorfismo de Sobrecarga**: Overload (mesmo método, diferentes parâmetros)

#### JavaScript
```javascript
class Veiculo {
    constructor(marca) {
        this.marca = marca;
    }
    
    acelerar() {
        return `${this.marca} acelerou`;
    }
}

class Carro extends Veiculo {
    acelerar() {
        return `${this.marca} carro acelerou rápido!`;
    }
}

class Bicicleta extends Veiculo {
    acelerar() {
        return `${this.marca} bicicleta acelerou devagar`;
    }
}

// Polimorfismo: mesmo método, comportamentos diferentes
const veiculos = [
    new Carro("Ferrari"),
    new Bicicleta("Caloi")
];

veiculos.forEach(v => console.log(v.acelerar()));
// Ferrari carro acelerou rápido!
// Caloi bicicleta acelerou devagar
```

#### Python
```python
class Veiculo:
    def __init__(self, marca):
        self.marca = marca
    
    def acelerar(self):
        return f"{self.marca} acelerou"

class Carro(Veiculo):
    def acelerar(self):
        return f"{self.marca} carro acelerou rápido!"

class Bicicleta(Veiculo):
    def acelerar(self):
        return f"{self.marca} bicicleta acelerou devagar"

# Polimorfismo: mesmo método, comportamentos diferentes
veiculos = [Carro("Ferrari"), Bicicleta("Caloi")]

for v in veiculos:
    print(v.acelerar())
# Ferrari carro acelerou rápido!
# Caloi bicicleta acelerou devagar
```

#### Java
```java
class Veiculo {
    protected String marca;
    
    public Veiculo(String marca) {
        this.marca = marca;
    }
    
    public String acelerar() {
        return marca + " acelerou";
    }
}

class Carro extends Veiculo {
    public Carro(String marca) {
        super(marca);
    }
    
    @Override
    public String acelerar() {
        return marca + " carro acelerou rápido!";
    }
}

class Bicicleta extends Veiculo {
    public Bicicleta(String marca) {
        super(marca);
    }
    
    @Override
    public String acelerar() {
        return marca + " bicicleta acelerou devagar";
    }
}

public class Main {
    public static void main(String[] args) {
        Veiculo[] veiculos = {
            new Carro("Ferrari"),
            new Bicicleta("Caloi")
        };
        
        for (Veiculo v : veiculos) {
            System.out.println(v.acelerar());
        }
        // Ferrari carro acelerou rápido!
        // Caloi bicicleta acelerou devagar
    }
}
```

#### C#
```csharp
using System;

class Veiculo {
    protected string marca;
    
    public Veiculo(string marca) {
        this.marca = marca;
    }
    
    public virtual string Acelerar() {
        return $"{marca} acelerou";
    }
}

class Carro : Veiculo {
    public Carro(string marca) : base(marca) { }
    
    public override string Acelerar() {
        return $"{marca} carro acelerou rápido!";
    }
}

class Bicicleta : Veiculo {
    public Bicicleta(string marca) : base(marca) { }
    
    public override string Acelerar() {
        return $"{marca} bicicleta acelerou devagar";
    }
}

class Program {
    static void Main() {
        Veiculo[] veiculos = {
            new Carro("Ferrari"),
            new Bicicleta("Caloi")
        };
        
        foreach (Veiculo v in veiculos) {
            Console.WriteLine(v.Acelerar());
        }
        // Ferrari carro acelerou rápido!
        // Caloi bicicleta acelerou devagar
    }
}
```

---

## Abstração

### 📌 Conceito
Criar classes abstratas que não podem ser instanciadas, apenas servem como base para outras classes.

#### JavaScript
```javascript
// Classe abstrata simulada
class Funcionario {
    constructor(nome, salario) {
        if (new.target === Funcionario) {
            throw new Error("Não pode instanciar classe abstrata");
        }
        this.nome = nome;
        this.salario = salario;
    }
    
    // Método abstrato
    calcularBonus() {
        throw new Error("Método deve ser implementado");
    }
}

class Gerente extends Funcionario {
    calcularBonus() {
        return this.salario * 0.2;
    }
}

class Desenvolvedor extends Funcionario {
    calcularBonus() {
        return this.salario * 0.15;
    }
}

// const f = new Funcionario("João", 3000); // Erro!
const gerente = new Gerente("Maria", 5000);
const dev = new Desenvolvedor("Pedro", 4000);

console.log(`Bônus gerente: R$${gerente.calcularBonus()}`);      // Bônus gerente: R$1000
console.log(`Bônus desenvolvedor: R$${dev.calcularBonus()}`);    // Bônus desenvolvedor: R$600
```

#### Python
```python
from abc import ABC, abstractmethod

# Classe abstrata
class Funcionario(ABC):
    def __init__(self, nome, salario):
        self.nome = nome
        self.salario = salario
    
    @abstractmethod
    def calcular_bonus(self):
        pass

class Gerente(Funcionario):
    def calcular_bonus(self):
        return self.salario * 0.2

class Desenvolvedor(Funcionario):
    def calcular_bonus(self):
        return self.salario * 0.15

# f = Funcionario("João", 3000) # Erro!
gerente = Gerente("Maria", 5000)
dev = Desenvolvedor("Pedro", 4000)

print(f"Bônus gerente: R${gerente.calcular_bonus()}")      # Bônus gerente: R$1000.0
print(f"Bônus desenvolvedor: R${dev.calcular_bonus()}")    # Bônus desenvolvedor: R$600.0
```

#### Java
```java
// Classe abstrata
abstract class Funcionario {
    protected String nome;
    protected double salario;
    
    public Funcionario(String nome, double salario) {
        this.nome = nome;
        this.salario = salario;
    }
    
    // Método abstrato
    abstract double calcularBonus();
}

class Gerente extends Funcionario {
    public Gerente(String nome, double salario) {
        super(nome, salario);
    }
    
    @Override
    double calcularBonus() {
        return salario * 0.2;
    }
}

class Desenvolvedor extends Funcionario {
    public Desenvolvedor(String nome, double salario) {
        super(nome, salario);
    }
    
    @Override
    double calcularBonus() {
        return salario * 0.15;
    }
}

public class Main {
    public static void main(String[] args) {
        // Funcionario f = new Funcionario("João", 3000); // Erro!
        Gerente gerente = new Gerente("Maria", 5000);
        Desenvolvedor dev = new Desenvolvedor("Pedro", 4000);
        
        System.out.printf("Bônus gerente: R$%.2f%n", gerente.calcularBonus());      // Bônus gerente: R$1000.00
        System.out.printf("Bônus desenvolvedor: R$%.2f%n", dev.calcularBonus());    // Bônus desenvolvedor: R$600.00
    }
}
```

#### C#
```csharp
using System;

// Classe abstrata
abstract class Funcionario {
    protected string nome;
    protected double salario;
    
    public Funcionario(string nome, double salario) {
        this.nome = nome;
        this.salario = salario;
    }
    
    // Método abstrato
    abstract public double CalcularBonus();
}

class Gerente : Funcionario {
    public Gerente(string nome, double salario) : base(nome, salario) { }
    
    public override double CalcularBonus() {
        return salario * 0.2;
    }
}

class Desenvolvedor : Funcionario {
    public Desenvolvedor(string nome, double salario) : base(nome, salario) { }
    
    public override double CalcularBonus() {
        return salario * 0.15;
    }
}

class Program {
    static void Main() {
        // Funcionario f = new Funcionario("João", 3000); // Erro!
        Gerente gerente = new Gerente("Maria", 5000);
        Desenvolvedor dev = new Desenvolvedor("Pedro", 4000);
        
        Console.WriteLine($"Bônus gerente: R${gerente.CalcularBonus():F2}");      // Bônus gerente: R$1000.00
        Console.WriteLine($"Bônus desenvolvedor: R${dev.CalcularBonus():F2}");    // Bônus desenvolvedor: R$600.00
    }
}
```

---

## Interfaces

### 📌 Conceito
Contrato que define métodos que uma classe deve implementar. Mais flexível que herança.

#### JavaScript
```javascript
// Interface simulada
class IVeiculo {
    ligar() { throw new Error("Deve ser implementado"); }
    desligar() { throw new Error("Deve ser implementado"); }
}

class Moto {
    ligar() {
        return "Moto ligou: Vrum vrum!";
    }
    
    desligar() {
        return "Moto desligou";
    }
}

class Carro {
    ligar() {
        return "Carro ligou: Rum rum!";
    }
    
    desligar() {
        return "Carro desligou";
    }
}

// Polimorfismo com interface
function usarVeiculo(veiculo) {
    console.log(veiculo.ligar());
    console.log(veiculo.desligar());
}

usarVeiculo(new Moto());   // Moto ligou: Vrum vrum! / Moto desligou
usarVeiculo(new Carro());  // Carro ligou: Rum rum! / Carro desligou
```

#### Python
```python
from abc import ABC, abstractmethod

# Interface
class IVeiculo(ABC):
    @abstractmethod
    def ligar(self):
        pass
    
    @abstractmethod
    def desligar(self):
        pass

class Moto(IVeiculo):
    def ligar(self):
        return "Moto ligou: Vrum vrum!"
    
    def desligar(self):
        return "Moto desligou"

class Carro(IVeiculo):
    def ligar(self):
        return "Carro ligou: Rum rum!"
    
    def desligar(self):
        return "Carro desligou"

# Polimorfismo com interface
def usar_veiculo(veiculo):
    print(veiculo.ligar())
    print(veiculo.desligar())

usar_veiculo(Moto())   # Moto ligou: Vrum vrum! / Moto desligou
usar_veiculo(Carro())  # Carro ligou: Rum rum! / Carro desligou
```

#### Java
```java
// Interface
interface IVeiculo {
    String ligar();
    String desligar();
}

class Moto implements IVeiculo {
    public String ligar() {
        return "Moto ligou: Vrum vrum!";
    }
    
    public String desligar() {
        return "Moto desligou";
    }
}

class Carro implements IVeiculo {
    public String ligar() {
        return "Carro ligou: Rum rum!";
    }
    
    public String desligar() {
        return "Carro desligou";
    }
}

public class Main {
    static void usarVeiculo(IVeiculo veiculo) {
        System.out.println(veiculo.ligar());
        System.out.println(veiculo.desligar());
    }
    
    public static void main(String[] args) {
        usarVeiculo(new Moto());   // Moto ligou: Vrum vrum! / Moto desligou
        usarVeiculo(new Carro());  // Carro ligou: Rum rum! / Carro desligou
    }
}
```

#### C#
```csharp
using System;

// Interface
interface IVeiculo {
    string Ligar();
    string Desligar();
}

class Moto : IVeiculo {
    public string Ligar() {
        return "Moto ligou: Vrum vrum!";
    }
    
    public string Desligar() {
        return "Moto desligou";
    }
}

class Carro : IVeiculo {
    public string Ligar() {
        return "Carro ligou: Rum rum!";
    }
    
    public string Desligar() {
        return "Carro desligou";
    }
}

class Program {
    static void UsarVeiculo(IVeiculo veiculo) {
        Console.WriteLine(veiculo.Ligar());
        Console.WriteLine(veiculo.Desligar());
    }
    
    static void Main() {
        UsarVeiculo(new Moto());   // Moto ligou: Vrum vrum! / Moto desligou
        UsarVeiculo(new Carro());  // Carro ligou: Rum rum! / Carro desligou
    }
}
```

---

## Design Patterns

### Padrão Singleton

Garante que apenas uma instância de uma classe exista.

#### JavaScript
```javascript
class Database {
    constructor() {
        if (Database.instance) {
            return Database.instance;
        }
        this.conexao = "Conectado ao banco de dados";
        Database.instance = this;
    }
    
    getConexao() {
        return this.conexao;
    }
}

const db1 = new Database();
const db2 = new Database();

console.log(db1 === db2);           // true
console.log(db1.getConexao());      // Conectado ao banco de dados
```

#### Python
```python
class Database:
    _instance = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(Database, cls).__new__(cls)
            cls._instance.conexao = "Conectado ao banco de dados"
        return cls._instance
    
    def get_conexao(self):
        return self.conexao

db1 = Database()
db2 = Database()

print(db1 is db2)           # True
print(db1.get_conexao())    # Conectado ao banco de dados
```

#### Java
```java
class Database {
    private static Database instance;
    private String conexao;
    
    private Database() {
        this.conexao = "Conectado ao banco de dados";
    }
    
    public static Database getInstance() {
        if (instance == null) {
            instance = new Database();
        }
        return instance;
    }
    
    public String getConexao() {
        return conexao;
    }
}

public class Main {
    public static void main(String[] args) {
        Database db1 = Database.getInstance();
        Database db2 = Database.getInstance();
        
        System.out.println(db1 == db2);          // true
        System.out.println(db1.getConexao());    // Conectado ao banco de dados
    }
}
```

#### C#
```csharp
using System;

class Database {
    private static Database _instance;
    private string conexao;
    
    private Database() {
        conexao = "Conectado ao banco de dados";
    }
    
    public static Database GetInstance() {
        if (_instance == null) {
            _instance = new Database();
        }
        return _instance;
    }
    
    public string GetConexao() {
        return conexao;
    }
}

class Program {
    static void Main() {
        Database db1 = Database.GetInstance();
        Database db2 = Database.GetInstance();
        
        Console.WriteLine(db1 == db2);           // True
        Console.WriteLine(db1.GetConexao());     // Conectado ao banco de dados
    }
}
```

### Padrão Factory

Cria objetos sem especificar as classes exatas.

#### JavaScript
```javascript
// Factory Pattern
class Notificacao {}

class NotificacaoEmail extends Notificacao {
    enviar(mensagem) {
        return `Enviado email: ${mensagem}`;
    }
}

class NotificacaoSMS extends Notificacao {
    enviar(mensagem) {
        return `Enviado SMS: ${mensagem}`;
    }
}

class NotificacaoFactory {
    static criar(tipo) {
        switch (tipo) {
            case "email":
                return new NotificacaoEmail();
            case "sms":
                return new NotificacaoSMS();
            default:
                throw new Error("Tipo desconhecido");
        }
    }
}

const notif1 = NotificacaoFactory.criar("email");
const notif2 = NotificacaoFactory.criar("sms");

console.log(notif1.enviar("Bem vindo!"));  // Enviado email: Bem vindo!
console.log(notif2.enviar("Bem vindo!"));  // Enviado SMS: Bem vindo!
```

#### Python
```python
# Factory Pattern
class Notificacao:
    pass

class NotificacaoEmail(Notificacao):
    def enviar(self, mensagem):
        return f"Enviado email: {mensagem}"

class NotificacaoSMS(Notificacao):
    def enviar(self, mensagem):
        return f"Enviado SMS: {mensagem}"

class NotificacaoFactory:
    @staticmethod
    def criar(tipo):
        if tipo == "email":
            return NotificacaoEmail()
        elif tipo == "sms":
            return NotificacaoSMS()
        else:
            raise ValueError("Tipo desconhecido")

notif1 = NotificacaoFactory.criar("email")
notif2 = NotificacaoFactory.criar("sms")

print(notif1.enviar("Bem vindo!"))  # Enviado email: Bem vindo!
print(notif2.enviar("Bem vindo!"))  # Enviado SMS: Bem vindo!
```

#### Java
```java
// Factory Pattern
abstract class Notificacao {
    abstract String enviar(String mensagem);
}

class NotificacaoEmail extends Notificacao {
    @Override
    String enviar(String mensagem) {
        return "Enviado email: " + mensagem;
    }
}

class NotificacaoSMS extends Notificacao {
    @Override
    String enviar(String mensagem) {
        return "Enviado SMS: " + mensagem;
    }
}

class NotificacaoFactory {
    public static Notificacao criar(String tipo) {
        switch (tipo) {
            case "email":
                return new NotificacaoEmail();
            case "sms":
                return new NotificacaoSMS();
            default:
                throw new IllegalArgumentException("Tipo desconhecido");
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Notificacao notif1 = NotificacaoFactory.criar("email");
        Notificacao notif2 = NotificacaoFactory.criar("sms");
        
        System.out.println(notif1.enviar("Bem vindo!"));  // Enviado email: Bem vindo!
        System.out.println(notif2.enviar("Bem vindo!"));  // Enviado SMS: Bem vindo!
    }
}
```

#### C#
```csharp
using System;

// Factory Pattern
abstract class Notificacao {
    abstract public string Enviar(string mensagem);
}

class NotificacaoEmail : Notificacao {
    public override string Enviar(string mensagem) {
        return $"Enviado email: {mensagem}";
    }
}

class NotificacaoSMS : Notificacao {
    public override string Enviar(string mensagem) {
        return $"Enviado SMS: {mensagem}";
    }
}

class NotificacaoFactory {
    public static Notificacao Criar(string tipo) {
        switch (tipo) {
            case "email":
                return new NotificacaoEmail();
            case "sms":
                return new NotificacaoSMS();
            default:
                throw new ArgumentException("Tipo desconhecido");
        }
    }
}

class Program {
    static void Main() {
        Notificacao notif1 = NotificacaoFactory.Criar("email");
        Notificacao notif2 = NotificacaoFactory.Criar("sms");
        
        Console.WriteLine(notif1.Enviar("Bem vindo!"));  // Enviado email: Bem vindo!
        Console.WriteLine(notif2.Enviar("Bem vindo!"));  // Enviado SMS: Bem vindo!
    }
}
```

---

## Boas Práticas

### ✅ Princípios SOLID

| Princípio | Descrição |
|-----------|-----------|
| **S**ingle Responsibility | Uma classe deve ter uma única responsabilidade |
| **O**pen/Closed | Aberta para extensão, fechada para modificação |
| **L**iskov Substitution | Subclasses devem substituir superclasses |
| **I**nterface Segregation | Interfaces específicas > interfaces genéricas |
| **D**ependency Inversion | Depender de abstrações, não de implementações |

### 🎯 Dicas Gerais

1. **Nomeação**: Use nomes descritivos e significativos
2. **Coesão**: Agrupe funcionalidades relacionadas
3. **Acoplamento Baixo**: Minimize dependências
4. **DRY** (Don't Repeat Yourself): Reutilize código
5. **KISS** (Keep It Simple, Stupid): Mantenha simples
6. **Comentários**: Documente lógica complexa
7. **Testes**: Escreva testes unitários

---

## Exercícios

### Nível 1 - Básico

1. **Classe Carro**
   - Crie uma classe com atributos: marca, modelo, ano
   - Implemente método `info()` que retorna string formatada
   - Crie objetos e teste

2. **Conta Bancária**
   - Encapsule saldo como privado
   - Implemente getters/setters com validação
   - Crie métodos depositar e sacar

3. **Pessoa e Funcionário**
   - Crie classe Pessoa (nome, idade)
   - Crie classe Funcionário que herda de Pessoa (salário, departamento)
   - Implemente método apresentar() em ambas

### Nível 2 - Intermediário

1. **Sistema de Animais**
   - Crie classe abstrata Animal
   - Implemente Cachorro, Gato, Passaro
   - Cada um com método fazer_som() diferente
   - Use polimorfismo para iterar

2. **Veículos com Interface**
   - Crie interface IVeiculo
   - Implemente Carro, Moto, Bicicleta
   - Cada uma com método acelerar()
   - Simule tráfego

3. **Sistema de Notificação**
   - Implemente padrão Factory
   - Tipos: Email, SMS, Push
   - Crie diferentes notificações

### Nível 3 - Avançado

1. **Biblioteca**
   - Classes: Livro, Membro, Biblioteca
   - Encapsulação, herança, polimorfismo
   - Métodos: emprestar, devolver, listar

2. **Sistema Bancário Completo**
   - Classe abstrata Conta
   - Subclasses: ContaCorrente, ContaPoupança
   - Polimorfismo em calcularJuros()
   - Factory para criar contas

3. **Ecommerce**
   - Classes: Produto, Carrinho, Pedido
   - Interface Pagamento
   - Implementações: CartaoCredito, Boleto, PayPal
   - Use design patterns

---

## 📚 Recursos Adicionais

### Leitura Recomendada
- "Design Patterns: Elements of Reusable Object-Oriented Software"
- "Clean Code" (Robert C. Martin)
- "The Object-Oriented Thought Process"

### Plataformas
- LeetCode (Exercícios OOP)
- HackerRank (Problemas OOP)
- GeeksforGeeks (Tutoriais OOP)

### Ferramentas
- Miro/Lucidchart (Diagramas UML)
- Online UML Modeler

---

**Próximos Passos**: Domine os pilares, implemente os exercícios e estude Design Patterns! 🚀

## 2º Semestre – Superfaculdade AreaTIOmnitech - OOP

🔹 1. Programação Orientada a Objetos (OOP)
Conceito
Programação Orientada a Objetos (OOP) organiza o código em objetos, que combinam atributos (dados/propriedades) e métodos (funções/comportamentos). É amplamente usada para criar sistemas modulares, reutilizáveis e fáceis de manter.
Pilares da OOP:

Encapsulamento: Proteger dados, expondo apenas o necessário (ex.: getters/setters).
Herança: Classes derivadas herdam atributos e métodos de classes base.
Polimorfismo: Métodos com mesmo nome, mas comportamentos diferentes.
Abstração: Simplificar sistemas, focando em funcionalidades essenciais.

Exemplos
Abaixo, exemplos de uma classe Pessoa com um atributo nome e um método falar() nas linguagens solicitadas.

##
JavaScript
class Pessoa {
  constructor(nome) {
    this.nome = nome;
  }
  falar() {
    console.log(`Oi, eu sou ${this.nome}`);
  }
}
const rian = new Pessoa("Rian");
rian.falar(); // Saída: Oi, eu sou Rian

##
TypeScript
class Pessoa {
  nome: string;
  constructor(nome: string) {
    this.nome = nome;
  }
  falar() {
    console.log(`Oi, eu sou ${this.nome}`);
  }
}
const rian = new Pessoa("Rian");
rian.falar(); // Saída: Oi, eu sou Rian

##
C#
using System;

class Pessoa {
    public string Nome { get; set; }
    public Pessoa(string nome) {
        Nome = nome;
    }
    public void Falar() {
        Console.WriteLine($"Oi, eu sou {Nome}");
    }
}

class Program {
    static void Main() {
        Pessoa rian = new Pessoa("Rian");
        rian.Falar(); // Saída: Oi, eu sou Rian
    }
}

##
Python
class Pessoa:
    def __init__(self, nome):
        self.nome = nome
    def falar(self):
        print(f"Oi, eu sou {self.nome}")

rian = Pessoa("Rian")
rian.falar() # Saída: Oi, eu sou Rian

##
Java
class Pessoa {
    String nome;
    Pessoa(String nome) {
        this.nome = nome;
    }
    void falar() {
        System.out.println("Oi, eu sou " + nome);
    }
}

public class Main {
    public static void main(String[] args) {
        Pessoa rian = new Pessoa("Rian");
        rian.falar(); // Saída: Oi, eu sou Rian
    }
}

##
C
#include <stdio.h>
#include <string.h>

typedef struct {
    char nome[50];
} Pessoa;

void falar(Pessoa p) {
    printf("Oi, eu sou %s\n", p.nome);
}

int main() {
    Pessoa rian;
    strcpy(rian.nome, "Rian");
    falar(rian); // Saída: Oi, eu sou Rian
    return 0;
}

Mini Exercícios OOP

Crie uma classe Carro com atributos marca e ano e um método info() que imprime as informações do carro.
Instancie dois objetos da classe Carro (ex.: fusca e civic) e chame o método info().
Modifique o método info() para retornar uma string (ex.: "Fusca 1970") em vez de imprimir diretamente.

Exemplo de Solução (Python):
class Carro:
    def __init__(self, marca, ano):
        self.marca = marca
        self.ano = ano
    def info(self):
        return f"{self.marca} {self.ano}"

fusca = Carro("Fusca", 1970)
civic = Carro("Civic", 2020)
print(fusca.info()) # Saída: Fusca 1970
print(civic.info()) # Saída: Civic 2020

