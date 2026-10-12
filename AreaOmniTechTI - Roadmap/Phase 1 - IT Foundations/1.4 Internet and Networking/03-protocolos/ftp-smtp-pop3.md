## FTP
- O que é: File Transfer Protocol — transferência de arquivos.
- Portas: 21 (controle), portas dinâmicas para dados (active/passive).
- Características: texto claro (credenciais em plaintext).
- Alternativas seguras: FTPS (FTP+TLS) ou SFTP (SSH File Transfer).
- Uso: migração de arquivos, servidores legados — preferir SFTP/FTPS.

## SMTP
- O que é: Simple Mail Transfer Protocol — envio de e-mails entre servidores.
- Portas: 25 (SMTP), 587 (submission, STARTTLS), 465 (smtps/implicit TLS).
- Características: encaminhamento de email; usa MX records no DNS.
- Segurança: usar STARTTLS/SMTPS, SPF/DKIM/DMARC para autenticidade e deliverability.