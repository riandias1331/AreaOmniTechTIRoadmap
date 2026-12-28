✅ Passo a Passo: Criar Instância SQL Server no Google Cloud SQL
1. Acessar o Console
Vá para o Google Cloud Console.

No menu lateral, clique em SQL (Cloud SQL).

2. Criar Instância
Clique no botão "CREATE INSTANCE".

Escolha "SQL Server" como o tipo de banco de dados.

3. Escolher a Edição
Na tela "Choose a Cloud SQL edition", selecione:

✅ Enterprise (não o Enterprise Plus).

SLA de 99,95%.

Até 7 dias de Point-in-Time Recovery.

Clique em "Next".

4. Configurar Instância
a) Edition Preset
✅ Selecione "Production" (pode customizar depois se quiser).

5. Informações da Instância
a) Database Version
✅ Escolha SQL Server 2022 Standard.

b) Instance ID
✅ Coloque um ID, exemplo: sqlserver-prod-us.

Apenas letras minúsculas, números e hífens.

Comece com uma letra.

c) Password
✅ Defina a senha para o usuário padrão: sqlserver.

Guarde bem essa senha.

6. Configurar Região e Disponibilidade
a) Region
✅ Selecione us-central1 (Iowa).

b) Zonal Availability
✅ Marque "Multiple zones (Highly available)".

Isso garante failover automático.

c) Primary zone:
Pode deixar como "Any" ou especificar.

d) Secondary zone:
Pode deixar como "Any" ou especificar outra zona diferente da primária.

7. Personalizar Instância
a) vCPU e Memória
✅ Defina:

4 vCPU.

26 GB RAM.

b) Data Cache
✅ Deixe desativado (se não precisar de cache para leitura otimizada).

c) Storage
✅ Defina 250 GB SSD.

8. Configurar Rede e Conexão
a) Connections
✅ Ative Public IP (se quiser acessar de fora da VPC).

Recomendo também configurar uma VPC para acesso mais seguro.

9. Backup e Recuperação
a) Automated Backups
✅ Deixe ativado (boa prática).

b) Point-in-time recovery
✅ Está desativado por padrão.

Pode ativar se quiser fazer recuperação no tempo.

10. Revisar Resumo
Cloud SQL Edition: Enterprise

Region: us-central1 (Iowa)

DB Version: SQL Server 2022 Standard

vCPU: 4

RAM: 26 GB

Storage: 250 GB SSD

Availability: Multiple zones

Backup: Automated

Public IP: ativado

11. Preço Estimado
Será mostrado com:

Custo por vCPU.

Memória.

Armazenamento.

Licença SQL Server.

VM Standby (pela alta disponibilidade).

💡 Dica: Preço pode variar bastante. Sempre revise!

12. Criar Instância
Clique em "Create Instance".

Aguarde alguns minutos para a instância ser provisionada.

✅ Passos após a criação:
1. Anotar IP e detalhes de conexão.
2. Configurar regras de firewall:
Abrir porta 1433 para SQL Server, conforme a necessidade.

3. Conectar:
Pode usar ferramentas como SQL Server Management Studio (SSMS), Azure Data Studio ou via linha de comando.

Use:

IP público.

Usuário: sqlserver.

Senha: a que você configurou.