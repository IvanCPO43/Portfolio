
import './style.css'
import Hability from './hability_card/Hability';
import Programmer from './programmer_language/Programmer.jsx';
import Language from './language_card/Language.jsx';

function Hability_panel() {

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
export default Hability_panel
