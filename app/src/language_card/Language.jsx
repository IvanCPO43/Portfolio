
import './style.css'

function Language({ title, description, valoration }) {

  var ancho = "bg-primary h-1.5 w-["+ valoration * 10+"%]";


  return (
    <>
      <div class="language_card flex flex-col p-2 border-2">
        <div>
          <h5 class="font-bold ">{title}</h5>
          <p class="font-bold ">{description}</p>
        </div>
        <div>
          <div class="bg-gray-300 h-1.5">
            <div class={ancho}></div>
          </div>
        </div>
        
      </div>
    </>
  )
}

export default Language
