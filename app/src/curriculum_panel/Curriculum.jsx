
import './style.css'
import didoseg from '../assets/didoseg_logo.png';

function Curriculum() {

  return (
    <>

      {/* <!-- Cabecera del CV --> */}
      <div class="flex flex-col md:flex-row justify-between md:items-center gap-4 md:border-b border-gray-800 pb-6">
        <div class="flex-1">
          
          <h2 class="text-4xl md:text-5xl font-bold text-white">
            CURRICULUM<span class="text-primary drop-shadow-[0_0_8px_rgba(225,29,72,0.6)]">.LOG</span>
          </h2>
          <p class="text-gray-300 text-sm mt-2">
            Registro actualizado donde demuestro mi vida laboral y mi trayectoria academica progresivamente, avanzando en el tiempo.
          </p>
        </div>

        {/* <!-- Botones estilo comandos/badges de consola --> */}
        <div class="flex flex-col text-sm gap-2 shrink-0">
          <button class="bg-primary/20 hover:bg-primary/30 text-primary border border-primary/60 px-4 py-2 rounded font-bold tracking-wider transition shadow-[0_0_12px_rgba(225,29,72,0.2)] cursor-pointer text-center">
            [ DESCARGAR_CV.PDF ]
          </button>
          <div class="bg-emerald-950/50 text-emerald-400 border border-emerald-500/40 px-4 py-2 rounded flex items-center justify-center gap-2 shadow-[0_0_12px_rgba(16,185,129,0.15)]">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>ESTADO LABORAL: <strong>ACTIVO</strong></span>
          </div>
        </div>
      </div>
      <p class="text-sm text-gray-400 mb-1">
            <span class="text-emerald-400 font-bold">~$</span> cat CURRICULUM.LOG
          </p>
      {/* Efecto de consola muy guapo [mirar si queda bien mas tarde]
      <div class="pt-2 text-sm flex items-center gap-1">
        <span class="text-emerald-400 font-bold">root@dev</span><span class="text-gray-400">:</span><span class="text-sky-400">~</span><span class="text-gray-300">$</span>
        <span class="w-2.5 h-5 bg-gray-300 inline-block animate-pulse ml-1"></span>
      </div> */}
      {/* <!-- Cuerpo de logs con numeración de líneas lateral --> */}
      <div id="progress_life" class="relative pl-8 md:pl-10 space-y-8 border-l border-gray-800/80">
        
        {/* <!-- Números de línea decorativos a la izquierda --> */}
        <div class="hidden sm:flex flex-col text-right text-xs text-gray-600 select-none absolute left-0 top-0 space-y-1.5 pr-2 font-mono">
          <span>01</span><span>02</span><span>03</span><span>04</span><span>05</span><span>06</span><span>07</span><span>08</span><span>09</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span><span>15</span><span>16</span>
        </div>

        {/* <!-- REGISTRO 01 (Experiencia Principal) --> */}
        <div class="card card-work space-y-4">
          
          {/* <!-- Línea de metadatos del Log --> */}
          <div class="flex flex-wrap justify-between items-center gap-2 text-xs">
            <div>
              <span class="text-gray-500">[2025-11-01 09:00:00]</span>
              <span class="text-sky-400 font-bold">[INFO]</span>
              <span class="text-amber-300">[EMPLOYMENT_RECORD: 01]</span>
            </div>
            <span class="text-gray-400">
              <span class="text-gray-500">[WORK_PERIOD]</span> NOV_2025 - PRESENTE
            </span>
          </div>

          {/* <!-- Logo + Empresa + Puesto --> */}
          <div class="flex items-center gap-4 py-2">
            {/* <!-- El filtro brightness-0 invert vuelve el logo blanco para que contraste en fondo oscuro; quítalo si tu logo ya es claro --> */}
            <img src={didoseg} alt="Logo de Didoseg" class="h-12 w-auto object-contain brightness-0 invert opacity-90" />
            <div>
              <h3 class="text-xl font-bold text-white tracking-wide">DIDOSEG CERTIFICA</h3>
              <p class="text-emerald-400 text-sm font-semibold">Developer Full-Stack</p>
            </div>
          </div>

          {/* <!-- Tareas formateadas como líneas de Log --> */}
          <div class="space-y-2.5 text-sm leading-relaxed text-gray-300">
            <p>
              <span class="text-gray-500 text-xs">[2025-11-01 09:00:15]</span>
              <span class="text-emerald-400 text-xs font-semibold">[LOG:TASK]</span>
              En los proyectos en los que participo, me encargo principalmente de la depuración y optimización del código de los métodos de los controladores, así como del desarrollo y adaptación de las vistas para garantizar su correcto funcionamiento y diseño <em>responsive</em> en diferentes dispositivos.
            </p>
            <p>
              <span class="text-gray-500 text-xs">[2025-11-01 09:00:32]</span>
              <span class="text-emerald-400 text-xs font-semibold">[LOG:SUPPORT]</span>
              Asimismo, realizo tareas de soporte y atención a los distintos clientes de la compañía mediante el correo corporativo, proporcionando asistencia ante incidencias, dudas y necesidades relacionadas con las plataformas.
            </p>
            <p>
              <span class="text-gray-500 text-xs">[2025-11-01 09:00:48]</span>
              <span class="text-emerald-400 text-xs font-semibold">[LOG:PROJECTS]</span>
              Participo principalmente en proyectos como <strong class="text-white">Didoseg Cloud</strong> y los <strong class="text-white">portales de títulos</strong>, además de colaborar y prestar apoyo a otros departamentos cuando es necesario.
            </p>
          </div>

          {/* <!-- Bloque de Habilidades estilo tabla ASCII --> */}
          <div class="pt-2">
            <p class="text-xs mb-2">
              <span class="text-gray-500">[2025-11-01 09:01:00]</span>
              <span class="text-emerald-400 font-semibold">[LOG:HABILIDADES]</span>
            </p>
            
            <div class="border border-gray-700 bg-[#161b22]/60 rounded p-3 max-w-xl text-xs sm:text-sm">
              <ul class="space-y-1.5">
                <li class="flex items-center justify-between gap-2">
                  <span class="text-gray-200 w-44 truncate">C#</span>
                  <span class="text-gray-400 hidden sm:inline">[■■■■■■■■■■■■■■]</span>
                  <div class="flex items-center gap-2">
                    <span class="text-emerald-400 font-bold">[OK]</span>
                    <span class="text-gray-400">100%</span>
                  </div>
                </li>
                <li class="flex items-center justify-between gap-2">
                  <span class="text-gray-200 w-44 truncate">ASP.NET</span>
                  <span class="text-gray-400 hidden sm:inline">[■■■■■■■■■■■■■■]</span>
                  <div class="flex items-center gap-2">
                    <span class="text-emerald-400 font-bold">[OK]</span>
                    <span class="text-gray-400">100%</span>
                  </div>
                </li>
                <li class="flex items-center justify-between gap-2">
                  <span class="text-gray-200 w-44 truncate">SQL</span>
                  <span class="text-gray-400 hidden sm:inline">[■■■■■■■■■■■■■■]</span>
                  <div class="flex items-center gap-2">
                    <span class="text-emerald-400 font-bold">[OK]</span>
                    <span class="text-gray-400">100%</span>
                  </div>
                </li>
                <li class="flex items-center justify-between gap-2">
                  <span class="text-gray-200 w-44 truncate">XSL</span>
                  <span class="text-gray-400 hidden sm:inline">[■■■■■■■■■■■■■■]</span>
                  <div class="flex items-center gap-2">
                    <span class="text-emerald-400 font-bold">[OK]</span>
                    <span class="text-gray-400">100%</span>
                  </div>
                </li>
                <li class="flex items-center justify-between gap-2">
                  <span class="text-gray-200 w-44 truncate">HTML + CSS + Bootstrap</span>
                  <span class="text-gray-400 hidden sm:inline">[■■■■■■■■■■■■■■]</span>
                  <div class="flex items-center gap-2">
                    <span class="text-emerald-400 font-bold">[OK]</span>
                    <span class="text-gray-400">100%</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* <!-- Separador entre logs --> */}
        <hr class="border-dashed border-gray-800" />

        {/* <!-- REGISTRO 02 (Plantilla siguiente experiencia laboral) --> */}
        <div class="card card-work space-y-4">
          <div class="flex flex-wrap justify-between items-center gap-2 text-xs">
            <div>
              <span class="text-gray-500">[2024-05-01 09:00:00]</span>
              <span class="text-sky-400 font-bold">[INFO]</span>
              <span class="text-amber-300">[EMPLOYMENT_RECORD: 02]</span>
            </div>
            <span class="text-gray-400">
              <span class="text-gray-500">[WORK_PERIOD]</span> FECHA_INICIO - FECHA_FIN
            </span>
          </div>

          <div class="flex items-center gap-4 py-2">
            <img src={didoseg} alt="Logo de empresa" class="h-12 w-auto object-contain brightness-0 invert opacity-90" />
            <div>
              <h3 class="text-xl font-bold text-white tracking-wide">NOMBRE EMPRESA</h3>
              <p class="text-emerald-400 text-sm font-semibold">Puesto Ocupado</p>
            </div>
          </div>

          <div class="space-y-2 text-sm text-gray-300">
            <p>
              <span class="text-gray-500 text-xs">[2024-05-01 09:00:10]</span>
              <span class="text-emerald-400 text-xs font-semibold">[LOG:DESC]</span>
              Descripción del puesto ocupado
            </p>
            <ul class="space-y-1 pl-4 text-gray-400">
              <li><span class="text-emerald-400 mr-2">&gt;</span> Tarea o logro 1</li>
              <li><span class="text-emerald-400 mr-2">&gt;</span> Tarea o logro 2</li>
            </ul>
          </div>

          <div class="pt-1">
            <p class="text-xs mb-2">
              <span class="text-gray-500">[2024-05-01 09:01:00]</span>
              <span class="text-emerald-400 font-semibold">[LOG:HABILIDADES]</span>
            </p>
            <div class="flex flex-wrap gap-2 text-xs">
              <span class="border border-gray-700 bg-[#161b22] px-2.5 py-1 rounded text-gray-300">[OK] Habilidad 1</span>
              <span class="border border-gray-700 bg-[#161b22] px-2.5 py-1 rounded text-gray-300">[OK] Habilidad 2</span>
            </div>
          </div>
        </div>

        {/* <!-- Separador entre logs --> */}
        <hr class="border-dashed border-gray-800" />

        {/* <!-- REGISTRO 03 (Plantilla trayectoria académica - card-carrier) --> */}
        <div class="card card-carrier space-y-4">
          <div class="flex flex-wrap justify-between items-center gap-2 text-xs">
            <div>
              <span class="text-gray-500">[2022-09-01 08:30:00]</span>
              <span class="text-purple-400 font-bold">[EDU]</span>
              <span class="text-amber-300">[ACADEMIC_RECORD: 01]</span>
            </div>
            <span class="text-gray-400">
              <span class="text-gray-500">[STUDY_PERIOD]</span> FECHA_INICIO - FECHA_FIN
            </span>
          </div>

          <div class="flex items-center gap-4 py-2">
            <img src={didoseg} alt="Logo centro educativo" class="h-12 w-auto object-contain brightness-0 invert opacity-90" />
            <div>
              <h3 class="text-xl font-bold text-white tracking-wide">CENTRO EDUCATIVO / UNIVERSIDAD</h3>
              <p class="text-purple-400 text-sm font-semibold">Título / Grado / Ciclo Formativo</p>
            </div>
          </div>

          <div class="space-y-2 text-sm text-gray-300">
            <p>
              <span class="text-gray-500 text-xs">[2022-09-01 08:30:15]</span>
              <span class="text-purple-400 text-xs font-semibold">[LOG:SUMMARY]</span>
              Descripción de la formación académica cursada.
            </p>
            <ul class="space-y-1 pl-4 text-gray-400">
              <li><span class="text-purple-400 mr-2">&gt;</span> Especialización o proyecto destacado 1</li>
              <li><span class="text-purple-400 mr-2">&gt;</span> Especialización o proyecto destacado 2</li>
            </ul>
          </div>
        </div>

      </div>


    </>
  )
}

export default Curriculum
