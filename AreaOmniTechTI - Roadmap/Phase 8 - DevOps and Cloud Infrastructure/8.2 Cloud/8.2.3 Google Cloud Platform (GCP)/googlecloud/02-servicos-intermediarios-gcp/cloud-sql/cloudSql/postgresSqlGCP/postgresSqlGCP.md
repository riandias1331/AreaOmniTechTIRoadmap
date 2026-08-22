Criar uma instância do PostgreSQL
Escolher uma edição do Cloud SQL
A edição do Cloud SQL determina características importantes da instância. Escolha a opção com melhor preço e desempenho para você.Saiba mais 


Enterprise Plus
SLA com 99,99% de disponibilidade
Subsegundos de inatividade em manutenções planejadas
Escalonamento de instância com tempo de inatividade quase zero
Máquinas de desempenho otimizado
Janela de recuperação pontual de até 35 dias
Capacidade de processamento com leitura 3x mais rápida com o cache de dados
Recuperação de desastres avançada com switchback fácil
Suporte para pool de conexões gerenciado

Enterprise
SLA com 99,95% de disponibilidade
Menos de 60 segundos de tempo de inatividade planejado para manutenção
Máquinas de uso geral
Janela de recuperação pontual de até 7 dias
Escolha uma predefinição para esta edição. Ela poderá ser personalizada depois se necessário.

Predefinições da edição
Produção
Informações da instância
Versão do banco de dados 
PostgreSQL 17
ID da instância 
instance123456
Use letras minúsculas, números e hifens. Comece com uma letra.
Senha 
@Galoucura321
Defina uma senha para o usuário administrador padrão "postgres". Saiba mais 
  O elemento precisa conter uma letra maiúscula, uma letra minúscula, um número e um caractere que não seja alfanumérico

  Não pode conter o nome de usuário

  É preciso haver pelo menos 8 caracteres



Escolher a disponibilidade por região e zona
Para melhorar o desempenho, mantenha seus dados próximos dos serviços que precisam deles. A região é permanente, mas é possível alterar a zona a qualquer momento.
Região
us-central1 (Iowa)
Disponibilidade por zona

Única zona
Em caso de interrupção, não há failover. Não é recomendado para produção.

Várias zonas (altamente disponível)
Failover automático para outra zona na sua região selecionada. Recomendado para instâncias de produção. Aumenta o custo.
Zona principal
Tudo
Zona secundária
Qualquer uma (diferente da primária)
Personalizar sua instância
Também é possível personalizar as configurações da instância posteriormente


Configuração da máquina
O tipo da máquina é db-perf-optimized-N-8.




Armazenamento
O tipo de armazenamento é SSD. O tamanho do armazenamento é 250 GB e será automaticamente ampliado quando necessário. Chave gerenciada pelo Google ativada (mais comum).




Conexões
IP público ativado




Segurança
O modo de autoridade certificadora do servidor escolhido é Autoridade certificadora interna gerenciada pelo Google.



Proteção de dados
Backups automáticos: ativado. Recuperação pontual (por registros do write-ahead): ativado. Exclusão da instância prevenção: ativado. A instância mantém backups na exclusão.




Manutenção
A manutenção vai acontecer durante a "Semana 2". As atualizações podem ocorrer em qualquer dia da semana.



Sinalizações e parâmetros
Nenhuma flag configurada.




Insights de consulta
Insights de consulta desativados


Marcadores
Nenhum marcador definido


