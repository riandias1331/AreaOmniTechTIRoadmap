function dividir(a: number, b: number): number {
  if (b === 0) {
    throw new Error("Não pode dividir por zero!");
  }
  return a / b;
}

try {
  console.log(dividir(10, 0));
} catch (err) {
  if (err instanceof Error) {
    console.error("Erro:", err.message);
  }
}

//


class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotFoundError";
  }
}

function buscarUsuario(id: number) {
  if (id !== 1) throw new NotFoundError("Usuário não encontrado!");
  return { id, nome: "Rian" };
}

try {
  buscarUsuario(2);
} catch (err) {
  if (err instanceof NotFoundError) {
    console.error("Erro de negócio:", err.message);
  }
}
