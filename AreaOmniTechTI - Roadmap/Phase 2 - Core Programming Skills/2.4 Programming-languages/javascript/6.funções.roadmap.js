function soma(a, b) {
    return a+b
}
console.log(soma(1, 2))




const arrowFunction = () => {
    
}

// funçoes declarativas


//funçoes assíncronas
async function processarDados() {
    try {
      // Simula uma operação assíncrona (ex: uma requisição a uma API)
      const dados = await fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then(resposta => resposta.json());
      
      console.log("Dados recebidos:", dados);
      
      // Simula um processamento adicional com os dados
      await esperar(1000);
      console.log("Processamento concluído.");
      
    } catch (erro) {
      console.error("Erro ao processar dados:", erro);
    }
  }
  
  processarDados();