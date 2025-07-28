public class TiposDados {
    public static void main(String[] args) {
        // Tipos primitivos
        byte meuByte = 127;
        short meuShort = 32767;
        int meuInt = 2147483647;
        long meuLong = 9223372036854775807L;
        float meuFloat = 3.4028235E38f;
        double meuDouble = 1.7976931348623157E308;
        char meuChar = 'A';
        boolean meuBoolean = true;
        
        // Tipos de referência (objetos)
        String minhaString = "Hello, Java!";
        Integer meuInteger = 100;
        Double meuDoubleObj = 3.14;
        
        System.out.println("byte: " + meuByte);
        System.out.println("short: " + meuShort);
        System.out.println("int: " + meuInt);
        System.out.println("long: " + meuLong);
        System.out.println("float: " + meuFloat);
        System.out.println("double: " + meuDouble);
        System.out.println("char: " + meuChar);
        System.out.println("boolean: " + meuBoolean);
        System.out.println("String: " + minhaString);
        System.out.println("Integer: " + meuInteger);
        System.out.println("Double: " + meuDoubleObj);
    }
}

public class TiposPrimitivos {
    public static void main(String[] args) {
        // Tipos inteiros
        byte byteVar = 127;               // 8 bits (-128 a 127)
        short shortVar = 32767;            // 16 bits (-32,768 a 32,767)
        int intVar = 2147483647;           // 32 bits (-2^31 a 2^31-1)
        long longVar = 9223372036854775807L; // 64 bits (sufixo L)

        // Tipos de ponto flutuante
        float floatVar = 3.4028235e38f;    // 32 bits (sufixo f)
        double doubleVar = 1.7976931348623157e308; // 64 bits

        // Outros tipos
        char charVar = 'A';               // 16 bits (unicode)
        boolean booleanVar = true;         // true ou false

        System.out.println("byte: " + byteVar);
        System.out.println("short: " + shortVar);
        System.out.println("int: " + intVar);
        System.out.println("long: " + longVar);
        System.out.println("float: " + floatVar);
        System.out.println("double: " + doubleVar);
        System.out.println("char: " + charVar);
        System.out.println("boolean: " + booleanVar);
    }
}

public class ConversaoTipos {
    public static void main(String[] args) {
        // String para números
        String strNum = "123";
        int numInt = Integer.parseInt(strNum);
        double numDouble = Double.parseDouble("123.45");
        
        System.out.println("Inteiro: " + numInt);
        System.out.println("Double: " + numDouble);
        
        // Números para String
        String intStr = Integer.toString(456);
        String doubleStr = Double.toString(456.78);
        
        System.out.println("String do int: " + intStr);
        System.out.println("String do double: " + doubleStr);
        
        // Conversão entre tipos numéricos
        int i = 100;
        long l = i; // conversão implícita (widening)
        double d = i; // conversão implícita
        
        double d2 = 100.04;
        long l2 = (long) d2; // conversão explícita (narrowing) com cast
        int i2 = (int) d2; // conversão explícita
        
        System.out.println("long: " + l);
        System.out.println("double: " + d);
        System.out.println("long2: " + l2);
        System.out.println("int2: " + i2);
    }
}