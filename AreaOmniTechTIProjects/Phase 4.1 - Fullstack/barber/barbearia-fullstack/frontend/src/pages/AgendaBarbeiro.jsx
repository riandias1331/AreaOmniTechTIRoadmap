import ListaAgendamentos from '../components/ListaAgendamentos.jsx'

export default function AgendaBarbeiro() {
  return (
    <>
      <h1>Minha agenda</h1>
      <ListaAgendamentos papel="BARBEIRO" />
    </>
  )
}
