import { Link } from 'react-router-dom'

export default function Card({ title, description, icon, to, color = 'accent' }) {
  return (
    <Link to={to} className={`card card--${color}`}>
      <div className="card-icon">
        <i className={`fas ${icon}`} />
      </div>
      <h2>{title}</h2>
      <p>{description}</p>
      <span className="card-arrow">
        Entrar <i className="fas fa-arrow-right" />
      </span>
    </Link>
  )
}
