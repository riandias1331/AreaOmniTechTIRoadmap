Uma interface é um elemento que possibilita a conexão entre dois sistemas de natureza distintas que não se conectam diretamente.
A interface é uma das formas que Java contorna a restrição à herança múltipla. Enquanto as classes em Java não admitem essa situação, as interfaces aceitam herança múltipla


public interface Identificador {
    final int tamanho_max = 21;
    void validarID (String id);
    void formatarID (int tipo);
    void atualizarID (String id);
    String recuperarID ();
}


public interface iPessoa {
    void atualizarNome ( String nome );
    String recuperarNome ( );
    String recuperarNacionalidade ( );
    String recuperarNaturalidade ( );
    void atualizarIdade ( Calendar data_inicio_existencia );
    int recuperarIdade ( );
    int retornaTipo ( );
    int calcularIdade ( Calendar data_inicio_existencia );
}