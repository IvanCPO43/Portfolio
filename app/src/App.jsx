
import './App.css'
import profile from './assets/profile.png';
import profile2 from './assets/profile.jpg';
import Hability from './hability_card/Hability';
import Programmer from './programmer_language/Programmer.jsx';
import Language from './language_card/Language.jsx';

function App() {

  const habilitiesList = [];
  for (const hability of GetListHabilities()) {
    habilitiesList.push(
      <Hability 
        title={hability.title} 
        description={hability.description} 
      />
    );
  }

  const programmerList = [];
  for (const programmer of GetListProgrammer()) {
    programmerList.push(
      <Programmer 
        title={programmer.title} 
        valoration={programmer.valoration} 
        icon={programmer.icon} 
      />
    );
  }

  const languageList = [];
  for (const language of GetListLanguage()) {
    languageList.push(
      <Language 
        title={language.title} 
        description={language.description} 
        valoration={language.valoration} 
      />
    );
  }


  return (
    <>
      <header>
        <nav class="p-6 px-15 flex text-2xl">
          <h3 class="font-black text-3xl text-primary">DEV_PORTFOLIO</h3>
          {/* <ul class="flex gap-10">
          <li>GAL/</li>
          <li>ESP/</li>
          <li>ENG/</li>
        </ul> */}
        </nav>
        <div class="bg-secondary text-neutral p-10 px-25 flex flex-md-col items-center gap-10">
          <div class="flex-1 flex flex-col gap-5">
            <label class="bg-tertiary p-2 text-xl w-max"><strong>ESTADO LABORAL:</strong> ACTIVO</label>
            <div>
              <h1 class="text-6xl">&gt; HELLO WORLD!!</h1>
              <h1 class="text-6xl text-primary">SOY IVÁN CABALEIRO POCEIRO</h1>
              <p class="text-lg">Bienvenido a mi portfolio profesional, un espacio creado para presentar mi trayectoria,
                mis conocimientos y los proyectos en los que he trabajado. A través de este portfolio
                podrás conocer mejor mi perfil, las tecnologías con las que trabajo y proyectos dentro del mundo del desarrollo de software.
                Mi objetivo es seguir creciendo profesionalmente, adquirir nuevos conocimientos y
                aportar mis habilidades en entornos donde pueda continuar aprendiendo y desarrollándome
                como profesional.</p>
            </div>
            <label class="bg-neutral text-black p-2 text-xl w-max"><strong>PUESTO OCUPADO:</strong> Desarrollador Full-Stack </label>
          </div>

          {/* <img class="avatar-frame rounded-full object-cover h-110 w-110 " src={profile} alt="Foto de perfil" /> */}
          {/* <img class="avatar-frame rounded-full object-cover h-80 w-80 " src="https://github.com/IvanCPO43.png" alt="Foto de perfil relacionado con el usuario del github" /> */}
          <img class="avatar-frame rounded-full object-cover h-80 w-80 " src={profile2} alt="Foto de perfil relacionado con el usuario del github" />

        </div>
      </header>
      <main class="flex-1">
        <div class="p-10 px-25">
          <h2 class="text-5xl">HABILIDADES</h2>
          <div class="grid grid-cols-2 gap-10 " >
            <div class="p-4 border-3 drop-shadow-[5px_5px_0px_rgba(0,0,0,1)] bg-white">
              <h4 class="border-b-5 border-primary font-console mb-2">INFORMÁTICAS</h4>
              <p>Lista de habilidades informáticas</p>
              <div class="card-body flex flex-wrap justify-center">
                {habilitiesList}
              </div>
            </div>
            <div class="p-4 border-3 drop-shadow-[5px_5px_0px_rgba(0,0,0,1)] bg-white" id="programs">
              <h4 class="border-b-5 border-primary font-console mb-2">PROGRAMACIÓN</h4>
              <div class="card-body grid grid-cols-2 gap-2">
                {programmerList}
              </div>
            </div>
            <div class="col-span-2 p-4 border-3 drop-shadow-[5px_5px_0px_rgba(0,0,0,1)] bg-white">
                <h4 class="border-b-5 border-primary font-console mb-2">IDIOMAS</h4>
              <div class="card-body grid grid-cols-4 gap-2">
                <p>Vista donde se especifica el idioma, una barra que indique la habilidad que tienes en el idioma y cirtificado si existe al filan</p>
                {languageList}
              </div>
            </div>
          </div>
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

function GetListHabilities(){

  return [
    {
      title: "Prueba social",
      description: "Pruebas que no ayudan a nadie"
    }
    ]
}

function GetListProgrammer(){

  return [
    {
      title: "ASP.NET",
      valoration: 7,
      icon: "devicon-dotnetcore-plain"
    },
    {
      title: "HTML",
      valoration: 9,
      icon: "devicon-dotnetcore-plain"
    },
    {
      title: "CSS",
      valoration: 8,
      icon: "devicon-dotnetcore-plain"
    },
    {
      title: "PYTHON",
      valoration: 5.6,
      icon: "devicon-dotnetcore-plain"
    },
    {
      title: "KOTLIN",
      valoration: 6,
      icon: "devicon-dotnetcore-plain"
    }
  ]
}

function GetListLanguage(){

  return [
    {
      title: "CASTELLANO",
      description: "NATIVO",
      valoration: 10,
    },
    {
      title: "GALLEGO",
      description: "NATIVO",
      valoration: 10,
    },
    {
      title: "INGLÉS",
      description: "B2",
      valoration: 6.3 ,
    }
  ]
}
export default App
