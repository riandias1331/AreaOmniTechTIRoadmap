import ListaAgendamentos from '../components/ListaAgendamentos.jsx'

export default function MeusAgendamentos() {
  return (
    <>
      <h1>Meus horários</h1>
      <p className="ajuda">Cancelamentos são aceitos com pelo menos 2 horas de antecedência.</p>
      <ListaAgendamentos papel="CLIENTE" />
    </>
  )
}
