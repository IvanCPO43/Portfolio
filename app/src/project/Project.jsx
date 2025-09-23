
import image from '../assets/diploma.svg'
import './Project.css'

function Project( {name, description, link} ) {

  return (
    <div>
      <img src={image} alt="Diploma image" />
      <h2><a href={link}>{name}</a></h2>
      <p>{description}</p>
      <span>{link}</span>
    </div>
  )
}

export default Project
