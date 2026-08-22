-- As constraints são utilizadas para garantir a integridade dos dados:
ALTER TABLE clientes ADD CONSTRAINT unique_email UNIQUE (email);