cd "E:\USER\Documents\RIANMG\AreaTI\learn\AreaOmniTechTIRoadmap\AreaOmniTechTI"

mkdir ia
cd ia

$pastas = @(
"01-fundamentos-ia",
"02-matematica-para-ia",
"03-python-para-ia",
"04-machine-learning",
"05-preprocessamento-dados",
"06-avaliacao-de-modelos",
"07-redes-neurais",
"08-deep-learning",
"09-transformers",
"10-llm",
"11-nlp-e-langchain",
"12-vision-computer-vision",
"13-etica-e-ia-em-producao"
)

foreach ($pasta in $pastas) {
    mkdir $pasta
}


## Pastas e subpastas


📂 01-fundamentos-ia

Objetivo: entender IA sem código pesado.

teoria/
├── o-que-e-ia.md
├── tipos-de-ia.md
├── areas-da-ia.md

pratica/
├── exemplos-ia-no-dia-a-dia.md

projetos/
├── mapa-mental-ia.md

anotacoes/
├── resumo-pessoal.md

recursos/
├── links-artigos.md

📂 02-matematica-para-ia

Objetivo: base matemática (sem surtar).

teoria/
├── vetores-matrizes.md
├── probabilidade.md
├── estatistica.md

pratica/
├── exercicios-algebra.md

projetos/
├── visualizacao-vetores.md

anotacoes/
├── formulas-importantes.md

recursos/
├── videos-recomendados.md

📂 03-python-para-ia

Objetivo: Python aplicado a dados.

teoria/
├── python-basico.md
├── numpy.md
├── pandas.md

pratica/
├── manipulacao-dados.ipynb

projetos/
├── mini-analise-dados/

anotacoes/
├── comandos-uteis.md

recursos/
├── cheatsheets.md

📂 04-machine-learning

Objetivo: ML clássico.

teoria/
├── conceitos-ml.md
├── supervised-unsupervised.md

pratica/
├── regressao.ipynb
├── classificacao.ipynb

projetos/
├── classificador-simples/

anotacoes/
├── erros-comuns.md

recursos/
├── datasets.md

📂 05-preprocessamento-dados

Objetivo: preparar dados corretamente.

teoria/
├── limpeza.md
├── normalizacao.md

pratica/
├── preprocessing-dados.ipynb

projetos/
├── pipeline-dados/

anotacoes/
├── boas-praticas.md

recursos/
├── libs-uteis.md

📂 06-avaliacao-de-modelos

Objetivo: saber se o modelo presta.

teoria/
├── metricas.md
├── overfitting.md

pratica/
├── avaliacao-modelo.ipynb

projetos/
├── comparacao-modelos/

anotacoes/
├── quando-usar-metrica.md

recursos/
├── artigos.md

📂 07-redes-neurais

Objetivo: entender como redes aprendem.

teoria/
├── neuronio.md
├── backpropagation.md

pratica/
├── perceptron.ipynb

projetos/
├── rede-neural-simples/

anotacoes/
├── insights.md

recursos/
├── animacoes.md

📂 08-deep-learning

Objetivo: redes profundas na prática.

teoria/
├── cnn.md
├── rnn.md

pratica/
├── pytorch-basico.ipynb

projetos/
├── classificador-imagem/

anotacoes/
├── diferencas-frameworks.md

recursos/
├── docs-oficiais.md

📂 09-transformers

Objetivo: entender modelos modernos.

teoria/
├── self-attention.md
├── arquitetura-transformer.md

pratica/
├── transformer-basico.ipynb

projetos/
├── modelo-texto-simples/

anotacoes/
├── conceitos-chave.md

recursos/
├── papers.md

📂 10-llm

Objetivo: trabalhar com LLMs.

teoria/
├── llm-conceitos.md
├── rag.md

pratica/
├── embeddings.ipynb

projetos/
├── chatbot-simples/

anotacoes/
├── limites-llm.md

recursos/
├── apis.md

📂 11-nlp-e-langchain

Objetivo: IA conversacional.

teoria/
├── fundamentos-nlp.md
├── prompt-engineering.md

pratica/
├── langchain-basico.ipynb

projetos/
├── chatbot-rag/

anotacoes/
├── prompts-bons.md

recursos/
├── exemplos.md

📂 12-vision-computer-vision

Objetivo: visão computacional.

teoria/
├── processamento-imagem.md
├── cnn-vision.md

pratica/
├── classificacao-imagem.ipynb

projetos/
├── detector-objetos/

anotacoes/
├── aprendizados.md

recursos/
├── datasets-vision.md

📂 13-etica-e-ia-em-producao

Objetivo: virar profissional.

teoria/
├── etica.md
├── vies.md

pratica/
├── deploy-simples.md

projetos/
├── pipeline-mlops/

anotacoes/
├── riscos-e-cuidados.md

recursos/
├── guias.md
