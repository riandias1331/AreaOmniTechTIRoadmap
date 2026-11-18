export default function Card({ title, description, icon, href, color }) {
  // `icon` pode ser uma classe FA ("fa-code") ou um emoji ("🎯").
  // O HTML original usa emoji nos cards do Hub.
  const isEmoji = !icon || !icon.startsWith('fa-')

  return (
    <a href={href} className={`card ${color || ''}`}>
      <div className="card-icon">
        {isEmoji ? <span>{icon}</span> : <i className={`fas ${icon}`} />}
      </div>
      <h2>{title}</h2>
      <p>{description}</p>
      <span className="card-arrow">
        Entrar <i className="fas fa-arrow-right" />
      </span>
    </a>
  )
}