
import './App.css'
import profile from './assets/profile.png';
import profile2 from './assets/profile.jpg';

import Hability_panel from './hability_panel/Hability_panel';
import Curriculum from './curriculum_panel/Curriculum';
import Portafolio from './portafolio_panel/Portafolio';

function App() {

  return (
    <>
      <header class="bg-secondary text-neutral p-10 px-25 font-mono">
        {/* <!-- Barra de navegación / prompt superior --> */}
        <nav class="max-w-7xl mx-auto px-6 md:px-12 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-gray-800/80 text-sm">
          <div class="flex items-center gap-3">
            <span class="bg-[#161b22] text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-bold">
              &gt;_
            </span>
            <a href="#" class="font-black text-xl md:text-2xl tracking-wider text-white">
              DEV<span class="text-primary">_PORTFOLIO</span>
            </a>
            <span class="hidden sm:inline text-xs text-gray-500">~/ivan-cabaleiro</span>
          </div>
      
          
          {/* <ul class="flex items-center gap-3 text-xs tracking-widest text-gray-400">
            <li><button class="text-emerald-400 font-bold hover:underline cursor-pointer">[GAL]</button></li>
            <li><button class="hover:text-white transition cursor-pointer">[ESP]</button></li>
            <li><button class="hover:text-white transition cursor-pointer">[ENG]</button></li>
          </ul> */}
        </nav>

        {/* <!-- Hero / Banner principal estilo terminal --> */}
        <div class="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16 flex flex-col lg:flex-row items-center justify-between gap-10">
          
          {/* <!-- Columna izquierda: comando, presentación y estado --> */}
          <div class="flex-1 flex flex-col gap-5">
            
            {/* <!-- Badge de estado laboral --> */}
            <div class="inline-flex items-center gap-2 bg-emerald-950/50 text-emerald-400 border border-emerald-500/40 px-3.5 py-1.5 rounded text-xs sm:text-sm w-max shadow-[0_0_12px_rgba(16,185,129,0.12)]">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>[STATUS] <strong>ESTADO LABORAL:</strong> ACTIVO</span>
            </div>

            {/* <!-- Títulos tipo consola --> */}
            <div class="space-y-2">
              <p class="text-xs sm:text-sm text-gray-500">
                <span class="text-emerald-400">~$</span> ./init_profile.sh --user="ivan_cabaleiro"
              </p>
              <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
                &gt; HELLO WORLD<span class="text-primary animate-pulse">!!</span>
              </h1>
              <h2 class="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-primary drop-shadow-[0_0_10px_rgba(225,29,72,0.35)]">
                SOY IVÁN CABALEIRO POCEIRO
              </h2>
            </div>

            {/* <!-- Descripción --> */}
            <p class="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed max-w-3xl">
              <span class="text-sky-400 font-semibold mr-1.5">[ABOUT]</span>
              Bienvenido a mi portfolio profesional, un espacio creado para presentar mi trayectoria,
              mis conocimientos y los proyectos en los que he trabajado. A través de este portfolio
              podrás conocer mejor mi perfil, las tecnologías con las que trabajo y proyectos dentro del mundo del desarrollo de software.
              Mi objetivo es seguir creciendo profesionalmente, adquirir nuevos conocimientos y
              aportar mis habilidades en entornos donde pueda continuar aprendiendo y desarrollándome
              como profesional.
            </p>

            {/* <!-- Etiqueta de puesto actual --> */}
            <div class="pt-1">
              <span class="inline-block bg-[#161b22] text-gray-200 border border-gray-700 px-4 py-2 rounded text-xs sm:text-sm">
                <span class="text-amber-300 font-semibold">[ROLE]</span>
                <strong class="text-white ml-1">PUESTO OCUPADO:</strong> Desarrollador Full-Stack
              </span>
            </div>
          </div>

          {/* <!-- Columna derecha: avatar con marco de consola --> */}
          <div class="relative shrink-0">
            <div class="p-2 rounded-full bg-[#161b22] border-2 border-primary/70 shadow-[0_0_25px_rgba(225,29,72,0.2)]">
              {/* <!--
              <img class="avatar-frame rounded-full object-cover h-64 w-64 sm:h-72 sm:w-72" src={profile} alt="Foto de perfil" />
              <img class="avatar-frame rounded-full object-cover h-64 w-64 sm:h-72 sm:w-72" src="https://github.com/IvanCPO43.png" alt="Foto de perfil relacionado con el usuario del github" />
              --> */}
              <img
                class="avatar-frame rounded-full object-cover h-64 w-64 sm:h-72 sm:w-72"
                src={profile2}
                alt="Foto de perfil relacionado con el usuario del github"
              />
            </div>
            <span class="block text-center text-xs text-gray-500 mt-3">
              [AVATAR_LOADED: <span class="text-emerald-400">OK</span>]
            </span>
          </div>

        </div>
      </header>
      <main class="flex-1">
        <div class="p-10 px-25">
          
            <Hability_panel/>

        </div>
        <div class="font-mono bg-secondary text-neutral p-10 px-15 md:px-30 lg:px-50">
            <Curriculum/>
        </div>
        <div class="p-10 px-25">
            <Portafolio/>
        </div>
        <div id="comment" class="bg-primary text-neutral p-10 px-25">
          <h2 class="text-5xl">FORMULARIO</h2>
        </div>
      </main>
      <footer class="p-10 px-25 text-xl bg-secondary text-neutral flex justify-between items-center">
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
