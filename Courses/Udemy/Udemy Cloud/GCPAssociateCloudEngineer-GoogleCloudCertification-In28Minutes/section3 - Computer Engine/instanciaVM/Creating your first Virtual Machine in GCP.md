# Criando sua Primeira Virtual Machine no Google Cloud Platform (GCP)

Este guia passo a passo ajudará você a criar sua primeira Virtual Machine (VM) no GCP. Vamos abordar o processo de forma simples para iniciantes.

---

## Passo 1: Acesse o Console do Google Cloud
1. Acesse [Google Cloud Console](https://console.cloud.google.com/).
2. Faça login com sua conta do Google.

---

## Passo 2: Crie um Projeto
1. No menu superior, clique em **Selecionar Projeto**.
2. Clique em **Novo Projeto**.
3. Dê um nome ao projeto (ex.: "PrimeiraVM").
4. Clique em **Criar**.

---

## Passo 3: Ative o Faturamento
1. No menu lateral, vá para **Faturamento**.
2. Vincule uma conta de faturamento ao seu projeto (necessário para usar recursos do GCP).
3. Caso seja sua primeira vez, você pode aproveitar o crédito gratuito inicial do GCP.

---

## Passo 4: Acesse o Compute Engine
1. No menu lateral, vá para **Compute Engine** > **Instâncias de VM**.
2. Clique em **Criar Instância**.

---

## Passo 5: Configure sua VM
1. **Nome da Instância**: Escolha um nome (ex.: "minha-primeira-vm").
2. **Região e Zona**: Escolha a região mais próxima de você (ex.: "us-central1").
3. **Tipo de Máquina**: Escolha o tipo de máquina (ex.: `e2-micro` para algo básico e econômico).
4. **Sistema Operacional**:
    - Clique em **Alterar** na seção de disco.
    - Escolha o sistema operacional (ex.: Ubuntu, Debian, etc.).
5. **Rede**: Use as configurações padrão.

---

## Passo 6: Crie a Instância
1. Clique em **Criar**.
2. Aguarde alguns segundos enquanto o GCP provisiona sua VM.

---

## Passo 7: Conecte-se à VM
1. Após a criação, clique em **SSH** ao lado da sua instância.
2. Uma nova janela será aberta, permitindo que você acesse sua VM.

---

## Passo 8: Teste sua VM
1. Execute comandos básicos no terminal para verificar o funcionamento (ex.: `ls`, `pwd`).
2. Instale pacotes ou configure sua aplicação conforme necessário.

---

## Passo 9: Limpeza (Opcional)
1. Para evitar custos, exclua a VM quando não estiver mais usando.
2. No painel do Compute Engine, selecione a VM e clique em **Excluir**.

---

Pronto! Você criou e acessou sua primeira Virtual Machine no GCP. 


## Configuração da Máquina

    ### Nome
    **instance-in28minutes**

    ### Região
    **us-central1 (Iowa)**  
    A região é permanente.

    ### Zona
    **Tudo**  
    O Google escolherá automaticamente uma zona para você, ampliando a capacidade de acesso da VM. A zona é permanente.

    ---

    ## Tipos de Máquinas

    Os tipos de máquinas no GCP são otimizados para diferentes cargas de trabalho, oferecendo flexibilidade e custo-benefício. Abaixo estão as principais séries disponíveis:

    | **Série** | **Descrição**                              | **vCPUs** | **Memória**       | **Plataforma de CPU**       |
    |-----------|--------------------------------------------|-----------|-------------------|-----------------------------|
    | **C4**    | Desempenho consistente e constante         | 2 - 192   | 4 a 1.488 GB      | Intel Emerald Rapids        |
    | **C4A**   | Alto desempenho consistente baseado em ARM | 1 - 72    | 2 a 576 GB        | Google Axion               |
    | **C4D**   | Pré-visualização, alto desempenho          | 2 - 384   | 3 a 3.024 GB      | AMD Turin                  |
    | **N4**    | Flexível e econômico                       | 2 - 80    | 4 a 640 GB        | Intel Emerald Rapids        |
    | **C3**    | Desempenho consistente e constante         | 4 - 192   | 8 a 1.536 GB      | Intel Sapphire Rapids       |
    | **C3D**   | Desempenho consistente e constante         | 4 - 360   | 8 a 2.880 GB      | AMD Genoa                  |
    | **E2**    | Computação diária de baixo custo           | 0.25 - 32 | 1 a 128 GB        | Intel Broadwell            |
    | **N2**    | Equilíbrio entre preço e desempenho        | 2 - 128   | 2 a 864 GB        | Intel Cascade Lake         |
    | **N2D**   | Equilíbrio entre preço e desempenho        | 2 - 224   | 2 a 896 GB        | AMD Milan                  |
    | **T2A**   | Cargas de trabalho de escalonamento        | 1 - 48    | 4 a 192 GB        | Ampere Altra               |
    | **T2D**   | Cargas de trabalho de escalonamento        | 1 - 60    | 4 a 240 GB        | AMD Milan                  |
    | **N1**    | Equilíbrio entre preço e desempenho        | 0.25 - 96 | 0.6 a 624 GB      | Intel Haswell              |

    ---

    ### Tipo de Máquina
    Escolha um tipo de máquina com configurações predefinidas de vCPUs e memória que atendam à maioria das cargas de trabalho. Caso necessário, você pode criar uma máquina personalizada para atender às necessidades específicas da sua aplicação.  

    Exemplo de configuração básica:  
    **e2-medium**  
    - **vCPU**: 2 (1 núcleo compartilhado)  
    - **Memória**: 4 GB  

    Para mais informações, consulte a [documentação oficial do GCP](https://cloud.google.com/compute/docs/machine-types).
    ## máquina
    ## Configurações Recomendadas

    ### Iniciante
    Ideal para quem está começando e deseja explorar o GCP com custos mínimos.

    - **Tipo de Máquina**: `e2-micro`
    - **vCPU**: 0.25 (compartilhada)
    - **Memória**: 1 GB
    - **Uso**: Testes básicos, aprendizado e pequenas aplicações.

    ---

    ### Médio
    Adequado para projetos intermediários ou aplicações de pequeno a médio porte.

    - **Tipo de Máquina**: `e2-medium`
    - **vCPU**: 2 (1 núcleo compartilhado)
    - **Memória**: 4 GB
    - **Uso**: Aplicações web simples, bancos de dados pequenos e ambientes de desenvolvimento.

    ---

    ### Avançado
    Recomendado para cargas de trabalho mais intensas ou aplicações em produção.

    - **Tipo de Máquina**: `n2-standard-4`
    - **vCPU**: 4
    - **Memória**: 16 GB
    - **Uso**: Aplicações de médio a grande porte, bancos de dados maiores e processamento de dados.

    Para mais detalhes sobre as configurações, consulte a [documentação oficial do GCP](https://cloud.google.com/compute/docs/machine-types).



## SO e armazenamento
    jj

##Debian GNU/Linux 12 (bookworm)
    kakaoak

##Proteção de dados
###Programações de snapshot
Rede
1 interface de rede
Observabilidade
Instalar o Agente de operações
Segurança
Avançado