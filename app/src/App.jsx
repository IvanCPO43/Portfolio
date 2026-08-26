
import './App.css'
import profile from './assets/profile.png';

function App() {

  return (
    <>
    <header>
      <nav class="p-6 px-15 flex text-2xl">
        <h3 class="font-black text-3xl text-primary">DEV_PORTFOLIO</h3>
        <ul class="flex gap-10">
          <li>GAL/</li>
          <li>ESP/</li>
          <li>ENG/</li>
        </ul>
      </nav>
      <div class="bg-secondary text-neutral p-10 px-25 flex flex-md-col items-center">
        <div class="flex-1 flex flex-col gap-5">
          <label class="bg-tertiary p-2 text-xl w-max"><strong>ESTADO LABORAL:</strong> ACTIVO</label>
          <div>
            <h1 class="text-6xl">&gt; HELLO WORLD!!</h1>
            <h1 class="text-6xl text-primary">SOY IVÁN CABALEIRO POCEIRO</h1>
            <p class="text-lg">Bienvenidos a mi presentación al mundo laboral a partir de un portfolio personalizado</p>
          </div>
          <label class="bg-neutral text-black p-2 text-xl w-max"><strong>PUESTO OCUPADO:</strong> Desarrollador Full-Stack </label>
        </div>
        {/* <img src="https://github.com/IvanCPO43.png" alt="Imagen del usuario"  class="rounded-full border-10 border-primary object-cover h-110 w-110"/> */}
        <img src={profile} alt="Imagen del usuario"  class="rounded-full border-10 border-primary object-cover h-110 w-110 bg-neutral"/>
      </div>
    </header>
    <main class="flex-1">
      <div class="p-10 px-25">
        <h2 class="text-5xl">HABILIDADES</h2>
      </div>
      <div class="bg-secondary text-neutral p-10 px-25">
        <h2 class="text-5xl">CURRICULUM</h2>
      </div>
      <div class="p-10 px-25">
        <h2 class="text-5xl">PORTFOLIO</h2>
      </div>
      <div id="comment" class="bg-primary text-neutral p-10 px-25">
        <h2 class="text-5xl">FORMULARIO</h2>
      </div>
    </main>
    <footer class="p-10 px-25 flex text-xl bg-secondary text-neutral flex justify-between items-center">
      <h3 class="font-black text-3xl text-primary">DEV_PORTFOLIO</h3>
      <div class="flex flex-col items-end">
        <ul class="flex gap-10">
          <li>GITHUB/</li>
          <li>LINKEDIN/</li>
          <li>INSTAGRAM/</li>
        </ul>
        <p>@2026 IVÁN CABALEIRO POCEIRO</p>
      </div>

    </footer>
    </>
  )
}

export default App
