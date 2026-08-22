// Classes: Definem tipos de objetos com propriedades e métodos.
// Herança: Permite criar novas classes baseadas em classes existentes.
// Métodos Estáticos: São chamados diretamente na classe e não em uma instância.
// Getters e Setters: Permitem acesso controlado às propriedades de um objeto.

class pessoa{
    nome;
    jogador = true;
    alpha = true;
}
//indentificar
let Pessoa1 = new pessoa()


//criar
class CriarPessoa{
    constructor(nome, sobrenome){ //iniciar a propriedade da classe com valores personalizados
         this.nome = nome
         this.sobrenome = sobrenome
    }
    falar(){
        console.log(`${this.nome} ${this.sobrenome}esta falando`)
    }
}

const p1 = new CriarPessoa('Rian', 'Dias')
console.log(p1)


// exemplos métodos estáticos
    class Matematica {
        static soma(a, b) {
            return a + b;
        }

        static multiplicacao(a, b) {
            return a * b;
        }
    }

    console.log(Matematica.soma(5, 3)); // Saída: 8
    console.log(Matematica.multiplicacao(5, 3)); // Saída: 15

    //getters e setters
        class Pessoa {
            constructor(nome, idade) {
                this._nome = nome; // Usando _ para indicar propriedade privada
                this._idade = idade;
            }
        
            get nome() {
                return this._nome;
            }
        
            set nome(novoNome) {
                this._nome = novoNome;
            }
        
            get idade() {
                return this._idade;
            }
        
            set idade(novaIdade) {
                if (novaIdade > 0) {
                    this._idade = novaIdade;
                } else {
                    console.log('Idade deve ser maior que 0');
                }
            }
        }
        
        const pessoa2 = new Pessoa('Ana', 25);
        console.log(pessoa2.nome); // Saída: Ana
        pessoa2.nome = 'Maria';
        console.log(pessoa2.nome); // Saída: Maria
        pessoa2.idade = -5; // Saída: Idade deve ser maior que 0
        