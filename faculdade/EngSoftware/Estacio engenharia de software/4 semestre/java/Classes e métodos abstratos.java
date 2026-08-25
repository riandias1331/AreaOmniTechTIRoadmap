//Classe
public class Pessoa {
    ...
    private String identificador;
    ...
    protected void atualizarID ( String identificador ) {
        this.identificador = identificador;
    }
    protected String recuperarID ( ) {
        return this.identificador;
    }
    ...
}


Uma classe abstrata não permite a instanciação, mas não altera as regras de herança. Assim, ela pode tanto estender uma classe concreta quanto ser estendida por uma.


//Pacotes
package com.mycompany.GereEscola;

//Classe
public class Pessoa {
    //Atributos
    protected String nome , nacionalidade , naturalidade;
    //Métodos
    public Pessoa ( String nome , String nacionalidade , String naturalidade ) {
        this.nome = nome;
        this.nacionalidade = nacionalidade;
        this.naturalidade = naturalidade;
    }
    protected void atualizarNome ( String nome ) {
        this.nome = nome;
    }
    protected String recuperarNome ( ) {
        return this.nome;
    }
    protected String recuperarNacionalidade ( ) {
        return this.nacionalidade;
    }
    protected String recuperarNaturalidade ( ) {
        return this.naturalidade;
    }
}