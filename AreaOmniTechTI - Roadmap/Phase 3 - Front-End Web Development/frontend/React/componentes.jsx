//  Componentes sempre tem letras maiúsculas no início
//  e são escritos em PascalCase (ex: MeuComponente)


// Criar um componente React simples
    // // src/components/Hello.jsx
    // function Hello({ name }) {
    //   return <h1>Hello, {name}!</h1>
    // }
    // export default Hello


// // exemplo de como usar o componente Hello
    // // src/App.jsx
    // import Hello from './components/Hello'

    // function App() {
    //   return (
    //     <div>
    //       <Hello name="World" />
    //     </div>
    //   )
    // }

    // export default App





// // Componente simples que exibe um texto
export function Text1() {
    return (
        <>
            <div>
                <h1>Hello World!</h1>
            </div>
        </>
    )
}


// Importando o componente Text1
import { Text1 } from './componets/text.tsx'

function App() {
  

  return (
    <div>
      <main>
        <Text1 />
      </main>
    </div>
  )
}

export default App
