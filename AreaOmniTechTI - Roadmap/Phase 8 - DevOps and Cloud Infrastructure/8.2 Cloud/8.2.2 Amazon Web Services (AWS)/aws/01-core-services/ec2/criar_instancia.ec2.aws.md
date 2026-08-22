## Criar uma Instância EC2 via CLI

```bash
aws ec2 run-instances \
  --image-id ami-0c55b159cbfafe1f0 \
  --count 1 \
  --instance-type t2.micro \
  --key-name minha-chave \
  --security-groups default


# Certifique-se de ter criado a key-pair minha-chave antes.


---

### 📄 `aws/lambda/funcoes_exemplo.py`
```python
def lambda_handler(event, context):
    nome = event.get("nome", "mundo")
    return {
        'statusCode': 200,
        'body': f'Olá, {nome}!'
    }
