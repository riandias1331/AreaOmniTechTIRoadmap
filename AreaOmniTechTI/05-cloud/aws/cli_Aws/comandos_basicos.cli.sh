# Login na AWS CLI
aws configure

# Verificar identidade do usuário
aws sts get-caller-identity

# Listar buckets S3
aws s3 ls

# Criar bucket
aws s3 mb s3://meu-bucket-exemplo

# Enviar arquivo
aws s3 cp arquivo.txt s3://meu-bucket-exemplo/
