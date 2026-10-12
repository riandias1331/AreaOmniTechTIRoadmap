//App.jsx
import UseStateExample from './components/usestate.jsx';
import UseEffectExample from './components/useeffect.jsx';

function App() {
  return (
    <>
      <UseStateExample />
      <hr />
      <UseEffectExample />
    </>
  );
}

// useEffect – Executar código em momentos específicos
// useEffect roda código depois que o componente renderiza. Útil pra:

// Buscar dados da API
// Inscrever em eventos
// Atualizar título da página
// Limpar recursos

// Sintaxe:
jsxuseEffect(() => {
  // código que roda
  return () => {
    // cleanup (opcional – roda antes de desmontar ou antes da próxima execução)
  };
}, [dependencias]); // array de dependências

// [] → roda só na montagem (uma vez)
// [variavel] → roda quando essa variável mudar
// sem array → roda toda renderização

// Arquivo: useeffect.jsx
// jsximport { useState, useEffect } from 'react';

export default function UseEffectExample() {
  const [count, setCount] = useState(0);
  const [nome, setNome] = useState('Rian');

  // 1. Roda só na primeira renderização (montagem)
  useEffect(() => {
    console.log('Componente montado!');
    document.title = `Contador: ${count}`;

    // Cleanup (roda quando desmontar)
    return () => {
      console.log('Componente desmontado!');
      document.title = 'React App';
    };
  }, []); // array vazio

  // 2. Roda toda vez que 'count' mudar
  useEffect(() => {
    console.log('Count mudou para:', count);
    document.title = `Contador: ${count} | ${nome}`;
  }, [count]);

  // 3. Roda quando 'count' OU 'nome' mudar
  useEffect(() => {
    console.log('Alguma coisa mudou:', { count, nome });
  }, [count, nome]);

  // 4. Simulando fetch de API (roda uma vez)
  const [dados, setDados] = useState(null);
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users/1')
      .then(res => res.json())
      .then(data => setDados(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Exemplos de useEffect</h2>

      <p>Contador: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>

      <p style={{ marginTop: '20px' }}>
        Nome: 
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          style={{ marginLeft: '10px' }}
        />
      </p>

      <h3>Dados da API (jsonplaceholder):</h3>
      {dados ? (
        <pre>{JSON.stringify(dados, null, 2)}</pre>
      ) : (
        <p>Carregando...</p>
      )}

      <p>Abra o console do navegador pra ver os logs do useEffect!</p>
    </div>
  );
}
// Como testar esses arquivos