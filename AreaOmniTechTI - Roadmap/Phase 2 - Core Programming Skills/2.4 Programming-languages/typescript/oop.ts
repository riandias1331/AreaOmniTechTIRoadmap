// OOP

// Classes and Interfaces in TypeScript
class User {
    name: string;
    age: number;
    isActive: boolean;
    hobbies: string[];

    constructor(name: string, age: number, isActive: boolean, hobbies: string[]) {
        this.name = name;
        this.age = age;
        this.isActive = isActive;
        this.hobbies = hobbies;
    }

    greet(): string {
        return `Hello, my name is ${this.name}`;
    }
}

// Creating an instance of the User class
const user1222 = new User("John Doe", 30, true, ["reading", "gaming", "coding"]);
console.log(user1222["name"]); // John Doe
console.log(user1222.greet()); // Hello, my name is John Doe

// Interfaces in TypeScript
interface IUser {
    name: string;
    age: number;
    isActive: boolean;
    hobbies: string[];
}

class Usuario {
    private nome: string;
    private idade: number;

    constructor(nome: string, idade: number) {
        this.nome = nome;
        this.idade = idade;
    }

    public getNome(): string {
        return this.nome;
    }

    public setNome(nome: string): void {
        this.nome = nome;
    }

    public getIdade(): number {
        return this.idade;
    }

    public setIdade(idade: number): void {
        this.idade = idade;
    }

    public apresentar(): string {
        return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
    }
}

// Exemplo de uso
const usuario = new Usuario("João", 25);
console.log(usuario.apresentar());

usuario.setNome("Maria");
usuario.setIdade(30);
console.log(usuario.apresentar());


//
// Objects typescript
//
const person: { name: string; age: number; lastname: string, adulto?: boolean } = {
    name: "Rian",
    age: 20,
    lastname: "undefined",
    adulto: true,
};
console.log(person.name); // Rian
console.log(person.age); // 20  
person.lastname = "Dias"; // OK
console.log(person.lastname); // Dias
console.log(person)// { name: 'Rian', age: 20, lastname: 'Dias', adulto: true }


//
let obj2: object = { key: "value" };
let pessoa4: object = { name: "John", age: 30 };
let pessoa22: { name: string; age: number } = { name: "John", age: 30 };
let pessoa32: { name: string; age: number } = { name: "John", age: 30 };

//
let pessoas1: { name: string; age: number, adulto?: boolean} = {
    name: "Rian",
    age: 20,
    adulto: true
}
console.log(pessoas1.name); // Rian




// Interface para reforçar tipagem
interface IPessoa {
  nome: string;
  idade: number;
  apresentar(): void;
}

// Classe base implementa a interface
class Pessoa implements IPessoa {
  constructor(public nome: string, public idade: number) {}

  apresentar(): void {
    console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`);
  }
}

// Subclasse Estudante
class Estudante extends Pessoa {
  constructor(nome: string, idade: number, public curso: string) {
    super(nome, idade);
  }

  apresentar(): void {
    console.log(`Olá, sou ${this.nome}, tenho ${this.idade} anos e estudo ${this.curso}.`);
  }
}

// Uso
const pessoas2: IPessoa[] = [
  new Pessoa("Ana", 30),
  new Estudante("Bruno", 22, "Engenharia")
];

pessoas2.forEach(p => p.apresentar());
