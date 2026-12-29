Página 1 — Resumo Rápido (Só o que importa para TI)
Operações inteiras e módulo -> Evitar bug em paginação, IDs, ciclos e checagem de par/ímpar (%).

Decimais e BigDecimal -> Impedir erro de arredondamento em dinheiro, impostos e faturamento.

Porcentagem e regra de três -> Calcular descontos, comissões, taxas, SLA e escalonamento de recursos.

Conjuntos numéricos e tipos -> Escolher o tipo certo (int, long, double, BigDecimal) e evitar desperdício ou estouro.

Variáveis, constantes e inequações -> Base de estado, configurações (final) e regras de controle (if, limites, validações).

Equações e sistemas -> Modelar regras de negócio, preços, capacidade e dependências entre variáveis.

Funções e gráficos -> Traduzir regras em métodos/APIs e ler métricas, latência e picos em dashboards.

Exponencial e logaritmo -> Entender crescimento de dados, juros compostos e complexidade O(log n) (ex.: busca binária).

Binário e operações bit a bit -> Base de flags, permissões, máscaras e otimização de baixo nível.

Hexadecimal -> Leitura de cores (#RRGGBB), endereços de memória, dumps e protocolos de rede.

Bits, bytes e unidades -> Dimensionar RAM, disco, banda e payloads (1 byte = 8 bits).

Complemento de dois e overflow -> Prevenir bugs silenciosos de sinal, limites de inteiros e falhas de segurança.

Números primos e divisibilidade -> Base de hashes, distribuição (ex.: tabelas) e criptografia.

Página 2 — Exemplos Práticos para TI
1. Módulo e conjuntos numéricos (paginação e filas)
Cenário: 47 itens divididos em páginas de 10.

Conta: 47 / 10 = 4 páginas cheias; 47 % 10 = 7 itens na última página.

Risco: usar int pequeno ou sem validação de zero gera exceção ou truncamento.

2. Decimais financeiros (checkout e cobrança)
Cenário: somar 19.90 + 5.10 em um sistema de pagamento.

Prática: evitar double solto em moeda; usar BigDecimal (ou centavos em long / int).

3. Logaritmo e exponencial (performance e capacidade)
Cenário: busca binária em 1.000.000 de registros.

Conta: log₂(1.000.000) ≈ 20 comparações no pior caso (vs. até 1 milhão na busca linear).

4. Sistemas numéricos e flags (rede, UI e memória)
Cor web: #1E90FF em hexadecimal representa canais R, G e B em 1 byte cada.

Permissões/flags: máscaras em binário permitem combinar estados (READ, WRITE, EXEC) em um único inteiro.

5. Overflow e complemento de dois (estabilidade de backend)
Cenário: contador ou timestamp somando além do teto do tipo (Integer.MAX_VALUE + 1).

Efeito: dá a volta (wrap-around) e pode virar negativo, quebrando ordenação, expiração de token ou cálculo de tempo.

6. Exemplo prático em Java (foco em TI)
Java
import java.math.BigDecimal;

public class MatematicaTI {
    public static void main(String[] args) {
        int totalItens = 47;
        int tamanhoPagina = 10;
        int paginasCompletas = totalItens / tamanhoPagina;
        int itensUltimaPagina = totalItens % tamanhoPagina;

        BigDecimal subtotal = new BigDecimal("19.90");
        BigDecimal frete = new BigDecimal("5.10");
        BigDecimal total = subtotal.add(frete);

        int flagsPermissao = 0b101; // ex.: leitura (4) + execução (1)
        int maxBuscaBinaria = (int) Math.ceil(Math.log(1_000_000) / Math.log(2));

        System.out.println("Paginas: " + paginasCompletas + ", resto: " + itensUltimaPagina);
        System.out.println("Total: " + total);
        System.out.println("Flags hex: 0x" + Integer.toHexString(flagsPermissao));
        System.out.println("Passos maximos (1M): " + maxBuscaBinaria);
    }
}