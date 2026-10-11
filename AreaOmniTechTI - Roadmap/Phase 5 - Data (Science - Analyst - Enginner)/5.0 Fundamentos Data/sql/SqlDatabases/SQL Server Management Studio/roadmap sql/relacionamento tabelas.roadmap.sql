-- Para criar um relacionamento entre tabelas, vamos utilizar o comando FOREIGN KEY:
CREATE TABLE pedidos (
  id INT PRIMARY KEY,
  cliente_id INT,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);