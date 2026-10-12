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

// useState – O básico pra gerenciar estado no componente
// useState é o hook que permite que seu componente funcional "lembre" de valores entre renderizações (ex: valor de input, contador, tema etc.).
// Sintaxe básica:
// jsxconst [valor, setValor] = useState(valorInicial);

// valor → valor atual do estado
// setValor → função pra atualizar o estado (e causar re-render)

// Arquivo: usestate.jsx
// jsximport { useState } from 'react';

export default function UseStateExample() {
  // 1. Contador simples
  const [count, setCount] = useState(0);

  // 2. Input controlado
  const [nome, setNome] = useState('');

  // 3. Toggle (ligar/desligar)
  const [isOn, setIsOn] = useState(false);

  // 4. Objeto no estado
  const [user, setUser] = useState({ nome: 'Rian', idade: 20 });

  const incrementar = () => setCount(count + 1);
  const decrementar = () => setCount(count - 1);

  const toggle = () => setIsOn(!isOn);

  const atualizarIdade = () => {
    setUser(prev => ({ ...prev, idade: prev.idade + 1 }));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Exemplos de useState</h2>

      <section style={{ marginBottom: '30px' }}>
        <h3>1. Contador: {count}</h3>
        <button onClick={decrementar}>-1</button>
        <button onClick={incrementar} style={{ marginLeft: '10px' }}>+1</button>
      </section>

      <section style={{ marginBottom: '30px' }}>
        <h3>2. Input controlado</h3>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite seu nome"
        />
        <p>Olá, {nome || 'visitante'}!</p>
      </section>

      <section style={{ marginBottom: '30px' }}>
        <h3>3. Toggle</h3>
        <button onClick={toggle}>
          {isOn ? 'Desligar' : 'Ligar'}
        </button>
        <p>Status: {isOn ? 'LIGADO' : 'DESLIGADO'}</p>
      </section>

      <section>
        <h3>4. Objeto no estado</h3>
        <p>Nome: {user.nome}</p>
        <p>Idade: {user.idade}</p>
        <button onClick={atualizarIdade}>Fazer aniversário</button>
      </section>
    </div>
  );
}