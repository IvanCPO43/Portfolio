
import './style.css'

function Programmer({ title, valoration, icon }) {

  const valoration_view = []
  for (let i = 1; i <= 5; i++) {
    if (valoration >= i*2) {
      valoration_view.push(<div class="bg-primary h-3"/>)
    }else {
      valoration_view.push(<div class="bg-gray-300 h-3"/>)
    }
    
  }


  return (
    <>
      <div class="program_languaje flex flex-col p-3">
        <div>
          <i class="devicon-dotnetcore-plain"/>
          <h5 class="font-bold ">{title}</h5>
        </div>
        <div class="justify-between">
          <div class="flex-1 grid grid-cols-5 gap-3">
            {valoration_view}
          </div>
          <p class="font-bold ">{valoration}</p>
        </div>
        
      </div>
    </>
  )
}

export default Programmer
