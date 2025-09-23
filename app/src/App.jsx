
import imageProfile from './assets/profile.png'
import Diploma from './diploma/Diploma.jsx'
import Project from './project/Project.jsx'
import './App.css'

function App() {
  const titulations = [
    {name: "SMR", description: "Sistemas Microinformaticos y Redes", dateInit: 2020, dateFinish: 2023},
    {name: "DAM", description: "Diseño de Aplicaciones Multiplataforma", dateInit: 2020, dateFinish: 2023},
    {name: "DAW", description: "Diseño de Aplicaciones Web", dateInit: 2020, dateFinish: 2023},
    {name: "IA Y BigData", description: "Inteligencia artificial y Big Data", dateInit: 2020, dateFinish: 2023}
  ]

  
  const projects = [
    {name: "Pokemon Santiago de Compostela", description: "Proyecto creado para el trabajo final del curso de DAM", link: "https://github.com/IvanCPO43/Pokemon_Santiago_DAM"},
    
  ]

  return (
    <>
      <div id='init'>
        <img src={imageProfile} alt="" />
        <div>
          <h1>Cabaleiro Poceiro, Iván</h1>
          <h3>Programador Junior</h3>
          <span>Disponible</span>
        </div>
      </div>
      <div id='titulations'>
        {titulations.map((titulation, index) => {
          return <Diploma key={index} name={titulation.name} description={titulation.description} 
          date_init={titulation.dateInit} date_finish={titulation.dateFinish} />
        })}
      </div>
      <div id='projects'>
        {projects.map((project, index) => {
          return <Project key={index} name={project.name} description={project.description} 
          link={project.link} />
        })}
      </div>
      <div className="card">
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
