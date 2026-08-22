public class condicionais{
    public static void main(String[] args) {
    // Estruturas de controle
        // if-else
        int a = 19;
        int b = 50;
        if (a > b) {
            System.out.println("a é maior que b");
        } else {
            System.out.println("a não é maior que b");
        }
        
        // switch-case
        int dia = 3;
        switch (dia) {
            case 1:
                System.out.println("Domingo");
                break;
            case 2:
                System.out.println("Segunda");
                break;
            case 3:
                System.out.println("Terça");
                break;
            default:
                System.out.println("Dia inválido");
        }
        
        // loops
        // for
        System.out.println("Contagem com for:");
        for (int i = 0; i < 5; i++) {
            System.out.println(i);
        }
        
        // while
        System.out.println("Contagem com while:");
        int j = 0;
        while (j < 5) {
            System.out.println(j);
            j++;
        }
        
        // do-while
        System.out.println("Contagem com do-while:");
        int k = 0;
        do {
            System.out.println(k);
            k++;
        } while (k < 5);
    }
}