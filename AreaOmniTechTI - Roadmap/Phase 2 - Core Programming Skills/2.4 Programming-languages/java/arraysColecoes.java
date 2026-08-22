import java.util.List;
import java.util.ArrayList;
import java.util.Map;
import java.util.HashMap;

public class arraysColecoes {
    public static void main(String[] args) {

        // Array
        int[] numeros = {1, 2, 3, 4, 5};
        System.out.println("Array de números:");
        for (int num : numeros) {
            System.out.println(num);
        }

        // List (ArrayList)
        List<String> frutas = new ArrayList<>();
        frutas.add("Maçã");
        frutas.add("Banana");
        frutas.add("Laranja");

        System.out.println("\nLista de frutas:");
        for (String fruta : frutas) {
            System.out.println(fruta);
        }

        // Map (HashMap)
        Map<String, Integer> idades = new HashMap<>();
        idades.put("Alice", 25);
        idades.put("Bob", 30);
        idades.put("Charlie", 35);

        System.out.println("\nMapa de idades:");
        for (Map.Entry<String, Integer> entry : idades.entrySet()) {
            System.out.println(entry.getKey() + ": " + entry.getValue());
        }
    }
}
