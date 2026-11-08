export default function Card({ title, description, icon, href, color = 'accent', disabled = false }) {
  return (
    <a
      href={disabled ? undefined : href}
      className={`card card--${color}${disabled ? ' card--wip' : ''}`}
      aria-disabled={disabled}
    >
      <div className="card-icon">
        <i className={`fas ${icon}`} />
      </div>
      <h2>{title}</h2>
      <p>{description}</p>
      <span className="card-arrow">
        {disabled ? 'Em breve' : 'Entrar'} <i className="fas fa-arrow-right" />
      </span>
    </a>
  )
}
