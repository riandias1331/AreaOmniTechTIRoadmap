//imports
2. import java.util.ArrayList;
3. import java.util.Comparator;
4. import java.util.List;
5.
6. public class Principal implements Comparator<String> {
7.     public static void main ( String args [ ] ) {
8.     List<String> lista_cores = new ArrayList<>();
9.         lista_cores.add ( "Branco" );
10.         lista_cores.add ( "azul" );
11.         lista_cores.add ( "vermelho" );
12.         lista_cores.add ( "Laranja" );
13.         lista_cores.add ( "Verde" );
14.         lista_cores.add ( "branco" );
15.         lista_cores.add ( "Amarelo" );
16.         lista_cores.add ( "Preto" );
17.         System.out.println ( lista_cores );
18.     }
19.     @Override
20.     public int compare ( String obj1 , String obj2 )
21.     {
22.         int cmp;
23.         if ( ( cmp = obj1.compareTo ( obj2 ) ) < 0 )
24.             return 1;
25.         else if ( cmp > 0 )
26.             return -1;
27.         else
28.             return 0;
29.     }
30. }
31.