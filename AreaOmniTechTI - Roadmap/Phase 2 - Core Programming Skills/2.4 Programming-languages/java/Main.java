public class Main {
    public static void main(String[] args) {


         // Método principal (entry point) do programa Java.
        // public: acessível pela JVM
        // static: executa sem precisar criar objeto
        // void: não retorna valor
        // main: nome obrigatório reconhecido pelo Java
        // String[] args: argumentos passados via linha de comando

        byte minhaVarByte = 127;

        short minhaVarShort = 255;
        System.out.println("Short: " + minhaVarShort);

        int age = 13;
        System.out.println("Idade: " + age);
        

        long minhaVarLong = 1111111L;
        long soma = minhaVarLong + 10;

        System.out.println(soma);

        float minhaVarFloat = 1.2f;
        System.out.println("Float: " + minhaVarFloat);


        double minhaVarDouble = 3.4434;
        System.out.println("Double: " + minhaVarDouble);

        String name = "Rian";
        char minhaVarChar = '1';
        boolean isAtivo = true;
        System.out.println("Nome: " + name + ", Char: " + minhaVarChar + ", Ativo? " + isAtivo);

        System.out.println("Código do Rian corrigido e rodando!");

        if (minhaVarByte > 100) {
            System.out.println("aa");
        } else {
            System.out.println("bb");
        }
    }
}
