function dividir(a, b) {
  try {
    if (b === 0) throw new Error("Não pode dividir por zero!");
    return a / b;
  } catch (err) {
    console.error("Erro:", err.message);
  }
}

console.log(dividir(10, 0)); // Erro: Não pode dividir por zero!




async function buscarUsuario(id) {
  try {
    const res = await fetch(`https://api.exemplo.com/users/${id}`);
    if (!res.ok) throw new Error("Usuário não encontrado!");
    return await res.json();
  } catch (err) {
    console.error("Erro ao buscar usuário:", err.message);
  }
}

buscarUsuario(1);


//promises
fetch("https://api.exemplo.com/users/1")
  .then(res => res.json())
  .catch(err => console.error("Erro:", err.message));
