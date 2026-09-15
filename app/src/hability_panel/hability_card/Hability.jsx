
import './style.css'

function Hability({ title, description }) {

  return (
    <>
      <div class="border-2 flex flex-col p-3">
        <h5 class="font-bold ">{title}</h5>
        <p><small>{description}</small></p>
      </div>
    </>
  )
}

export default Hability
