
import './style.css'
import didoseg from '../assets/didoseg_logo.png';

function Curriculum() {

  return (
    <>

      <div class="flex gap-3">
        <div class="flex-1 ">
          <h2 class="text-5xl">CURRICULUM<span class="text-primary">.LOG</span></h2>
          <p>Registro actualizado donde demuestro mi vida laboral y mi trayectoria academica progresivamente, avanzando en el tiempo.</p>
        </div>
        <div class="flex flex-col text-xl">
          <button class="bg-primary p-2 w-1/1">DESCARGAR_CV.PDF</button>
          <label class="bg-tertiary p-2 w-max"><strong>ESTADO LABORAL:</strong> ACTIVO</label>
        </div>
      </div>

      <hr class="bg-primary h-2"/>

      <div id='progress_life' class="flex flex-col text-black mt-5">
        
        <div class="card card-work 
                    flex flex-col p-2 bg-neutral border-l-4 border-primary">
          <div class="card-header">
            <img src={didoseg} alt='Logo de Didoseg'/>
            <h3 class="text-2xl">DIDOSEG CERTIFICA</h3>
            <p class="flex-1">Developer Full-Stack</p>
            <span>NOV_2025 - PRESENTE</span>
          </div>
          <div class="card-body">
            <p>Descripción del puesto ocupado</p>
            <ul>
              <li></li>
              <li></li>
            </ul>
          </div>
          <div class="card-footer">
            <h5>HABILIDADES:</h5>
            <ul>
              <li></li>
              <li></li>
            </ul>
          </div>
        </div>

        <div class="card card-work 
                    flex flex-col p-2 bg-neutral">
          <div class="card-header">
            <img src={didoseg} alt='Logo de Didoseg'/>
            <h3 class="text-2xl">DIDOSEG CERTIFICA</h3>
            <p class="flex-1">Developer Full-Stack</p>
            <span>NOV_2025 - PRESENTE</span>
          </div>
          <div class="card-body">
            <p>Descripción del puesto ocupado</p>
            <ul>
              <li></li>
              <li></li>
            </ul>
          </div>
          <div class="card-footer">
            <h5>HABILIDADES:</h5>
            <ul>
              <li></li>
              <li></li>
            </ul>
          </div>
        </div>

        <div class="card card-carrier 
                    flex flex-col p-2 bg-neutral">
          <div class="card-header">
            <img src={didoseg} alt='Logo de Didoseg'/>
            <h3 class="text-2xl">DIDOSEG CERTIFICA</h3>
            <p class="flex-1">Developer Full-Stack</p>
            <span>NOV_2025 - PRESENTE</span>
          </div>
          <div class="card-body">
            <p>Descripción del puesto ocupado</p>
            <ul>
              <li></li>
              <li></li>
            </ul>
          </div>
          <div class="card-footer">
            <h5>HABILIDADES:</h5>
            <ul>
              <li></li>
              <li></li>
            </ul>
          </div>
        </div>

      </div>
    </>
  )
}

export default Curriculum
