//Pacotes
package com.mycompany.GereEscola;

//Importações
import java.util.UUID;

//Classe
public class Aluno extends Pessoa {

//Atributos
    private String matricula;
    
//Métodos
    public Aluno ( String nome , String nacionalidade , String naturalidade ) {
        super ( nome , nacionalidade , naturalidade );
        matricula = UUID.randomUUID( ).toString( );
    }  
}