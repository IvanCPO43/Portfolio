
import './Project.css'

function Project( {name, description, link, picture} ) {

  return (
    <div className="cardProject">
      <img src={picture} alt="Imagen representativa del programa" />
      <div>
        <h2><a href={link} target='true'>{name}</a></h2>
        <p>{description}</p>
        <span>{link}</span>
      </div>
    </div>
  )
}

export default Project
