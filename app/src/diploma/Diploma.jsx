
import image from '../assets/diploma.svg'
import './Diploma.css'

function Diploma( {name, description, date_init, date_finish} ) {

  return (
    <div>
      <img src={image} alt="Diploma image" />
      <h2>{name}</h2>
      <p>{description}</p>
      <span>{date_init} - {date_finish}</span>
    </div>
  )
}

export default Diploma
