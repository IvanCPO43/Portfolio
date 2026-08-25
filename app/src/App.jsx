
import './App.css'
import profile from './assets/profile.png';

function App() {
  
  return (
    <header>
      <nav class="p-7 flex">
        <h3 class="font-black text-2xl text-primary">DEV_PORTFOLIO</h3>
        <ul class="flex gap-10">
          <li>GAL/</li>
          <li>ESP/</li>
          <li>ENG/</li>
        </ul>
      </nav>
      <div class="bg-secondary text-neutral p-10 flex flex-md-col items-center">
        <div class="flex-1 flex-col">
          <label class="bg-green-600 p-2 text-xl"><strong>ESTADO LABORAL:</strong> ACTIVO</label>
          <h1 class="text-5xl">&gt; HELLO WORLD!!</h1>
          <h1 class="text-5xl text-primary">SOY IVÁN CABALEIRO POCEIRO</h1>
          <p>Bienvenidos a mi presentación al mundo laboral a partir de un portfolio personalizado</p>
          <label class="bg-neutral text-black p-2 text-xl"><strong>PUESTO OCUPADO:</strong> Desarrollador Full-Stack </label>
        </div>
        <img src={profile} alt="Imagen del usuario" />
      </div>
    </header>
  )
}

export default App
