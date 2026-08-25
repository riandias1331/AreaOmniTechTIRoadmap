Classes e métodos abstratos.
Métodos e classes Final.
Atribuições permitidas entre variáveis da superclasse e subclasse.
Polimorfismo.
Interfaces – conceito e uso.
Aninhamento de interfaces e classes.
Herança e interfaces aninhadas.
Programação funcional e interface funcional.
Emprego avançado de Interfaces.

O tratamento de exceção é feito pela Máquina Virtual Java.

try {
//bloco de código monitorado
} 
catch ( ExcecaoTipo1 Obj) {
//tratador de exceção para o tipo 1
}
catch ( ExcecaoTipo2 Obj) {
//tratador de exceção para o tipo 2
}
...//“n” blocos catch
finally {
// bloco de código a ser executado após o fim da execução do bloco “try”




error
excepition


public class Principal {
        public static void main ( String args [ ] ) throws InterruptedException {
            int divisor , dividendo , quociente = 0;
            String controle = "s";
	        
            Scanner s = new Scanner ( System.in );
            do {    
                System.out.println ( "Entre com o dividendo." );
                dividendo = s.nextInt();
                System.out.println ( "Entre com o divisor." );
                divisor = s.nextInt();
                quociente = dividendo / divisor;
                System.out.println ( "O quociente é: " + quociente );
                System.out.println ( "Repetir?" );
                controle = s.next().toString();
            } while ( controle.equals( "s" ) );
            s.close();
    }    
} 

    try {
        quociente = dividendo / divisor;
    } catch (Exception e)
	   { 
        System.out.println( "ERRO: Divisão por zero!" );
    }