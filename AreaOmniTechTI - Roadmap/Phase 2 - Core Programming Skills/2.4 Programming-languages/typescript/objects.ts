// Objects typescript

let person13: { name: string; age: number; lastname: string, adulto?: boolean } = {
    name: "Rian",
    age: 20,
    lastname: "Dias",
    adulto: true,
};
console.log(person13.name); // Rian


// classes objects
class Person {
    name: string;
    age: number;   
    lastname: string;
    adulto?: boolean;
    constructor(name: string, age: number, lastname: string, adulto?: boolean) {
        this.name = name;
        this.age = age;
        this.lastname = lastname;
        this.adulto = adulto;
    }
}

        // Udemy Web - Otávio Miranda
        const person2: { name: string; age: number; lastname: string, adulto?: boolean } = {
            name: "Rian",
            age: 20,
            lastname: "undefined",
            adulto: true,
        };
        console.log(person2.name); // Rian
        console.log(person2.age); // 20  
        person.lastname = "Dias"; // OK
        console.log(person2.lastname); // Dias
        console.log(person2)// { name: 'Rian', age: 20, lastname: 'Dias', adulto: true }


        //
        let obj1: object = { key: "value" };
        let pessoa41: object = { name: "John", age: 30 };
        let pessoa21: { name: string; age: number } = { name: "John", age: 30 };
        let pessoa31: { name: string; age: number } = { name: "John", age: 30 };

        //
        let pessoas11: { name: string; age: number, adulto?: boolean} = {
            name: "Rian",
            age: 20,
            adulto: true
        }
        console.log(pessoas11.name); // Rian

        //
        // let pessoa: Pessoa = {
        //     idade: 20,
        //     nome: "Rian",
        //     profissao: "Programador",
        // }

        //
        const objectA = {
            key: 'value',
            key2: 'value2',
        }
        objectA.key = 'new value' // OK
        objectA.key2 = 'new value' // OK
        // objectA.key3 = 'new value' // Error: Property 'key3' does not exist on type '{ key: string; key2: string; }'.


        // // 
        // const objectB: object = {
        //     keyA: 'value',
        //     keyB: 'value2',
        // }
        // objectB.keyA= 'new value' // Error: Property 'key' does not exist on type 'object'.
        // objectB.keyB = 'new value' // Error: Property 'key2' does not exist on type 'object'.

        // // 
        // const objectC: Record<string, unknown> = {
        //     key: 'value',
        //     key2: 'value2',
        // }

        //
        const objectD: {
            chave: string;
            chave2: string;
            chave3?: string;
        }
        = {
            chave: 'value',
            chave2: 'value2',
        }
        // objectD.chave = 'new value' // OK