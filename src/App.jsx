import { useEffect } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import bgCurves from './assets/bg-curves.svg';

function App() {
  useEffect(() => {
    const handleMouseMove = (e) => {
      document.querySelectorAll('.card-spotlight').forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen text-white font-sans selection:bg-blue-500/30">
    {/* 3. Pegas esta capa fija justo aquí */}
    <div 
      className="fixed inset-0 z-0 pointer-events-none bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgCurves})` }}
    />

    {/* 4. Envuelves TODO tu contenido actual (Navbar, Sobre Mí, Proyectos, etc.) en este div */}
    <div className="relative z-10 w-full">

    {/* NAVBAR */}
      <header className="p-6 flex justify-between items-center sticky top-0 z-50 overflow-hidden"
        style={{
          background: "rgba(255,255,255,0.04)",
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 8px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(255,255,255,0.03)",
        }}
      >
        {/* Línea de luz superior — firma Apple */}
        <span className="pointer-events-none absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)" }} />

        {/* Reflejo diagonal interior */}
        <span className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%)" }} />

        {/* Logo */}
        <div className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"
            style={{ color: "#fffefecc" }}>
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <path d="M4 6a8 3 0 1 0 16 0a8 3 0 1 0 -16 0" />
            <path d="M4 6v6a8 3 0 0 0 16 0v-6" />
            <path d="M4 12v6a8 3 0 0 0 16 0v-6" />
          </svg>
          <h1 className="text-xl font-bold"
            style={{
              background: "linear-gradient(135deg, #353b3377, #ffffff, #242a2c)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
            PDDV
          </h1>
        </div>

        {/* Nav */}
        <nav
          className="flex space-x-1 text-sm items-center relative overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "100px",
            padding: "6px 8px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -1px 0 rgba(255,255,255,0.04)",
          }}
        >
          {/* Línea de luz superior */}
          <span className="pointer-events-none absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.5),transparent)" }} />

          {/* Reflejo diagonal */}
          <span className="pointer-events-none absolute inset-0"
            style={{ background: "linear-gradient(135deg,rgba(255,255,255,0.08) 0%,transparent 50%)", borderRadius: "100px" }} />

          {[
            ['SobreMi', 'Sobre mí'],
            ['experiencia', 'Experiencia'],
            ['Proyectos', 'Proyectos'],
            ['habilidades', 'Habilidades'],
            ['contacto', 'Contacto'],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className="hidden lg:block relative rounded-full px-4 py-2 text-slate-300 hover:bg-white/10 hover:text-white transition">
              {label}
            </a>
          ))}
          <a href="/paul_delgado_CV.pdf?v=202612" download="Paul_Delgado_CV.pdf"
            className="relative overflow-hidden inline-flex items-center gap-2 transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
            style={{
              padding: "8px 18px",
              borderRadius: "100px",
              fontSize: "13px",
              fontWeight: "500",
              background: "rgba(59, 130, 246, 0.18)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(147, 197, 253, 0.30)",
              color: "#93c5fd",
              boxShadow: "0 4px 20px rgba(59, 130, 246, 0.18), inset 0 1px 0 rgba(255,255,255,0.12)",
              textDecoration: "none",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "rgb(97, 134, 236)";
              e.currentTarget.style.color = "#fff";
              e.currentTarget.style.boxShadow = "0 8px 28px rgb(53, 65, 119)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "rgba(59, 130, 246, 0.18)";
              e.currentTarget.style.color = "#ffffff";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(59, 130, 246, 0.18), inset 0 1px 0 rgba(255,255,255,0.12)";
            }}
          >
            <span className="pointer-events-none absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.5),transparent)" }} />
            <span className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(135deg,rgba(255,255,255,0.13) 0%,transparent 55%)", borderRadius: "100px" }} />

            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" className="relative z-10">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span className="relative z-10">Descargar CV</span>
          </a>
        </nav>
      </header>
      
      <main>
        {/* HERO SECTION */}
        <section className="py-16 md:py-24 px-6 md:px-10 max-w-6xl mx-auto grid lg:grid-cols-2 items-center gap-12">
          <div>
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg shadow-white/5 mb-4 transition-all duration-300 hover:bg-white/15 hover:border-white/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span className="text-xs font-medium text-blue-100 uppercase tracking-wider">Disponible para proyectos</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
              Paúl David{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #353b3377, #ffffff, #242a2c)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Delgado Vergara
              </span>   
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              Estudio Ciencias de Datos e Inteligencia Artificial en Guayaquil, Ecuador. Desarrollo aplicaciones web y trabajo con datos, desde la ingesta hasta el despliegue de modelos en AWS.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
            
            {/* BOTON PROYECTO */}
            <a href="#Proyectos"
              className="relative overflow-hidden inline-flex items-center justify-center font-medium cursor-pointer transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
              style={{
                padding: "10px 26px",
                borderRadius: "100px",
                fontSize: "13px",
                background: "rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
                color: "rgba(255, 255, 255, 0.85)",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255,255,255,0.12)",
                textDecoration: "none",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.boxShadow = "0 10px 32px rgba(0, 0, 0, 0.20)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
                e.currentTarget.style.color = "rgba(255, 255, 255, 0.85)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255,255,255,0.12)";
              }}
            >
              <span className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent" />
              <span className="relative z-10">Proyectos</span>
            </a>

            {/* BOTON CONTACTO */}
            <a href="#contacto"
              className="relative overflow-hidden inline-flex items-center justify-center font-medium cursor-pointer transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
              style={{
                padding: "10px 26px",
                borderRadius: "100px",
                fontSize: "13px",
                background: "rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
                color: "rgba(255, 255, 255, 0.85)",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255,255,255,0.12)",
                textDecoration: "none",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.boxShadow = "0 10px 32px rgba(0, 0, 0, 0.20)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
                e.currentTarget.style.color = "rgba(255, 255, 255, 0.85)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255,255,255,0.12)";
              }}
            >
              <span className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent" />
              <span className="relative z-10">Contacto</span>
            </a>
            </div>
          </div>
          <aside id="SobreMi" className="scroll-mt-32 glass-card p-6 sm:p-8">
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-300">Sobre mí</h2>
            <h3 className="mt-4 text-xl font-bold">Universidad de Guayaquil</h3>
            <p className="mt-1 text-slate-200">Ingeniería en Ciencias de Datos e Inteligencia Artificial</p>
            <p className="mt-2 text-sm text-blue-200">2023 – actualidad · 7.º de 8 semestres</p>
            <div className="mt-6 border-t border-white/15 pt-5">
              <h3 className="font-semibold">Formación práctica en AWS</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                He trabajado con arquitecturas lakehouse, flujos de datos en tiempo real, bases de datos y servicios sin servidor. También he practicado MLOps e IA generativa.
              </p>
            </div>
          </aside>
        </section>

        <section id="experiencia" className="py-12 px-6 md:px-10 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">Experiencia preprofesional</h2>
          <div className="h-1 w-20 bg-blue-600 mt-2 mb-10 rounded-full" />
          <article className="grid md:grid-cols-3 gap-6 glass-card p-6 sm:p-8">
            <div>
              <h3 className="text-2xl font-bold">Fundación Kabod</h3>
              <p className="mt-2 text-blue-200">Practicante de desarrollo de software</p>
              <p className="mt-3 text-sm text-slate-300">12 oct. – 16 dic. de 2026</p>
              <a
                href="https://www.kabodfundacion.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex min-h-11 items-center gap-3 rounded-full border border-blue-200/30 bg-gradient-to-br from-blue-200/20 to-blue-500/10 px-5 py-2 text-sm font-semibold text-blue-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_16px_rgba(0,0,0,0.15)] backdrop-blur-xl transition-colors hover:border-blue-200/60 hover:bg-blue-400/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-200"
              >
                Visitar sitio web
                <span className="sr-only">de Fundación Kabod (abre en otra pestaña)</span>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
                  <path d="M5 19 19 5M6 5h13v13" />
                </svg>
              </a>
            </div>
            <div className="md:col-span-2">
              <h4 className="text-lg font-semibold">Sistema de gestión de entregas alimentarias</h4>
              <p className="mt-2 text-slate-200 leading-relaxed">
                En poco más de nueve semanas, desarrollé y puse en línea una aplicación para que la fundación pudiera registrar entregas de alimentos y generar informes en PDF para el Banco de Alimentos.
              </p>
              <ul className="mt-4 list-disc pl-5 marker:text-blue-400 space-y-2 text-sm leading-relaxed text-slate-300">
                <li>Implementé la autenticación, los roles de usuario y las políticas de seguridad por fila (RLS).</li>
                <li>Construí la interfaz con React y Vite y escribí consultas y funciones SQL en PostgreSQL con Supabase.</li>
                <li>Gestioné el despliegue, configuré el dominio kabodfundacion.org y entregué el código y la base de datos a la fundación.</li>
              </ul>
            </div>
          </article>
          <div className="mt-8 border-l-2 border-blue-300/50 pl-5 sm:pl-7">
            <h3 className="text-lg font-semibold text-blue-100">Cómo trabajo con IA</h3>
            <p className="mt-2 max-w-3xl text-slate-300 leading-relaxed">
              Trabajo de forma eficiente con distintos modelos de IA en herramientas como Codex y Antigravity. Divido cada tarea en pasos concretos y doy al modelo el contexto del proyecto para obtener propuestas que pueda comparar y probar. Así dedico menos tiempo a tareas repetitivas y más a resolver problemas, revisar el código y validar que la solución cumpla los requisitos.
            </p>
          </div>
        </section>

        {/* PROYECTOS */}
        <section id="Proyectos" className="py-20 px-6 md:px-10 max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white">Proyectos académicos</h2>
            <div className="h-1 w-20 bg-blue-600 mt-2 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {[
              {
                area: 'MLOps en AWS',
                icon: 'M6 18a5 5 0 1 1 1-10 6 6 0 0 1 11 2 4 4 0 0 1 0 8h-1 M12 21V11m-4 4 4-4 4 4',
                title: 'Modelo de clasificación en SageMaker',
                description: 'Desplegué un modelo de clasificación en Amazon SageMaker con una imagen de contenedor almacenada en ECR. Configuré la captura de datos y el escalado automático.',
              },
              {
                area: 'Ingeniería de datos en AWS',
                icon: 'M4 5a8 3 0 1 0 16 0 8 3 0 1 0-16 0v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0',
                title: '50.000 registros de ventas en PostgreSQL',
                description: 'Usé Python y Amazon S3 para la ingesta de datos. Cargué los registros en PostgreSQL con Amazon RDS y comparé esta solución con DynamoDB.',
              },
              {
                area: 'Big data',
                icon: 'M2 7q2.5-3 5 0t5 0 5 0 5 0M2 12q2.5-3 5 0t5 0 5 0 5 0M2 17q2.5-3 5 0t5 0 5 0 5 0',
                title: 'Procesamiento de temperaturas oceánicas',
                description: 'Configuré un entorno en Docker que integra Apache Kafka, Spark y Hadoop para procesar datos climáticos de temperatura del océano.',
              },
              {
                area: 'DevOps',
                icon: 'M12 12C8 5 2 5 2 12s6 7 10 0 10-7 10 0-6 7-10 0',
                title: 'Despliegue Blue/Green',
                description: 'Preparé dos entornos con Django, Nginx y Redis para alternar entre versiones de la aplicación. Configuré el monitoreo con Prometheus y Grafana.',
              },
            ].map(({ area, icon, title, description }) => (
              <article key={title} className="glass-card group p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={icon} />
                    </svg>
                  </div>
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">{area}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition">{title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{description}</p>
              </article>
            ))}
            <div className="glass-card group p-8">
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <polyline points="17 8 22 12 17 16" />
                    <line x1="22" y1="12" x2="13" y2="12" />
                  </svg>
                </div>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Churn Project</span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition relative z-10">Predicción de Deserción Estudiantil</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6 relative z-10">
                Seguí la metodología CRISP-DM y entrené un modelo Random Forest para estimar el riesgo de deserción a partir de las calificaciones, la asistencia y las materias reprobadas o repetidas. Creé una aplicación en Streamlit para explorar los resultados.
              </p>

              <div className="flex items-center gap-6 relative z-10">
                <a href="https://github.com/PaulDelgado07/prediccion_desercion" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-400 transition">
                  Ver GitHub
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
                <a href="/Informe_proyecto.pdf" className="text-sm font-semibold text-blue-200 hover:text-white transition relative z-10">Ver informe (PDF)</a>
              </div>
            </div>

            <div className="glass-card group p-8">
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div className="p-2 bg-blue-500/20 rounded-lg backdrop-blur-md">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="6" cy="12" r="2"/>
                    <circle cx="18" cy="6" r="2"/>
                    <circle cx="18" cy="18" r="2"/>
                    <line x1="8" y1="12" x2="16" y2="6"/>
                    <line x1="8" y1="12" x2="16" y2="18"/>
                  </svg>
                </div>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Deep Learning</span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition relative z-10">
                Long-Term Time Series Forecasting (LTSF)
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed mb-6 relative z-10">
                 Implementación de una red LSTM en PyTorch para el pronóstico de series temporales sobre el dataset ETTh1. Se evaluó su rendimiento en horizontes de predicción de largo plazo, obteniendo resultados competitivos frente a modelos LTSF modernos.
              </p>

              <a href="https://github.com/Dass-19/LTSF.git"
                className="flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-400 transition relative z-10">
                Ver GitHub
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
              </a>
            </div>

          </div>
        </section>

        

        <div className="max-w-10xl mx-auto px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent opacity-50"></div>
        </div>

        {/* EXPERIENCIA (TIMELINE) */}
        {/* SECCIÓN EXPERIENCIAS Y CHARLAS */}
        <section id="charlas" className="py-20 px-6 md:px-10 max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white tracking-tight">Charlas y formación complementaria</h2>
            <div className="h-1 w-16 bg-slate-400 mt-2 rounded-full" />
          </div>
          <ol className="ml-1 sm:ml-3 border-l border-slate-400/30 space-y-8">
            {[
              {
                category: 'Ponente',
                title: 'Charla FLISOL – Universidad Católica del Ecuador',
                subtitle: 'Automatización CI/CD con Git',
                description: 'Comparativa entre plataformas libres y propietarias. Analicé flujos de automatización, despliegue continuo y herramientas modernas de integración.',
              },
              {
                category: 'Investigación',
                title: 'Construcción de arquitecturas escalables de IA',
                description: 'Uso de LangGraph para implementar agentes de IA modulares, escalables y con manejo avanzado de estados.',
              },
              {
                category: 'Productividad',
                title: 'Configuración blazingly fast con Neovim',
                description: 'Configuración de entornos ultra rápidos para desarrollo, optimización con plugins, LSPs y flujos automatizados.',
              },
              {
                category: 'Tallerista',
                title: 'Análisis de datos de diagrama gráfico',
                description: 'Aprendizaje Automático para predecir temperatura corporal como variable de sistemas de climatización eficientes. Variables: edad, peso, altura, temperatura ambiente, humedad, foto, fecha y hora.',
              },
              {
                category: 'Infraestructura',
                title: 'Habilidades técnicas complementarias',
                description: 'Manipulación y armado de conectores RJ45 con estándares T568A / T568B para redes estructuradas.',
              },
            ].map(({ category, title, subtitle, description }) => (
              <li key={title} className="group relative pl-5 sm:pl-9">
                <span aria-hidden="true" className="absolute -left-px top-8 size-3 -translate-x-1/2 rounded-full border-2 border-slate-400 bg-slate-900 transition-colors group-hover:bg-slate-300" />
                <article className="glass-card p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-300">{category}</p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-50">{title}</h3>
                  {subtitle && <p className="mt-1 font-medium text-slate-200">{subtitle}</p>}
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <div className="max-w-10xl mx-auto px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent opacity-50"></div>
        </div>

        {/* SECCIÓN HABILIDADES TÉCNICAS */}
        <section id="habilidades" className="py-20 px-6 md:px-10 max-w-6xl mx-auto overflow-visible">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-white tracking-tight">Habilidades técnicas</h2>
            <div className="h-1 w-20 bg-blue-600 mt-2 mx-auto rounded-full"></div>
          </div>
          <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['Programación', 'Python, SQL, JavaScript y Java. Desarrollo asistido por IA con Codex y Antigravity.'],
              ['Datos e IA', 'Pandas, NumPy, scikit-learn, OpenCV, procesamiento del lenguaje natural (PLN) y Streamlit'],
              ['Desarrollo web', 'React, Vite, Node.js, Express y APIs REST'],
              ['Bases de datos', 'PostgreSQL, Supabase, MongoDB y DynamoDB'],
              ['AWS y big data', 'S3, Lambda, SageMaker, Glue, RDS, Bedrock, Spark, Kafka y Hadoop'],
              ['DevOps', 'Git, GitHub, Docker, Vercel, Prometheus y Grafana'],
            ].map(([category, skills]) => (
              <div key={category} className="glass-card p-6">
                <dt className="font-semibold text-blue-200">{category}</dt>
                <dd className="mt-2 text-sm text-slate-300 leading-relaxed">{skills}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="max-w-10xl mx-auto px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent opacity-50"></div>
        </div>

        <section id="insignias" className="px-4 sm:px-10 py-20 max-w-6xl mx-auto">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight">Insignias de AWS</h2>
            <div className="h-1 w-20 bg-blue-600 mt-2 mx-auto rounded-full" />
          </div>
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-10 sm:gap-y-12">
            {[
              ['76a912a7-cfc0-4675-9e6d-ffe009314400', 'AWS Serverless Demonstrated'],
              ['810c15f5-e5a7-445e-9ce8-b88692090beb', 'AWS Application Networking Demonstrated'],
              ['21f404ea-4ec9-4f6a-9c5e-b7760175299d', 'AWS Incident Response Demonstrated'],
              ['3822e934-310a-44db-88f6-089d30223d07', 'AWS Data Streaming Demonstrated'],
              ['b44eb5d9-f12d-429d-a42d-c8132d36026a', 'AWS Data Lakehouse Demonstrated'],
              ['aa26947d-c22f-4bfd-9123-ef8bc16700e6', 'AWS Databases for Agentic AI Demonstrated'],
            ].map(([id, name]) => (
              <a
                key={id}
                href={`https://www.credly.com/badges/${id}/public_url`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
              >
                <img
                  src={`/credly/${id}.png`}
                  alt=""
                  width="600"
                  height="600"
                  loading="lazy"
                  className="w-36 max-w-full sm:w-44 h-auto drop-shadow-lg motion-safe:transition-transform motion-safe:group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col gap-2">
                  <h3 lang="en" className="text-sm sm:text-lg font-semibold text-balance">{name}</h3>
                  <span className="mt-auto text-xs sm:text-sm font-medium text-violet-200 group-hover:text-white">
                    Ver en Credly <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (abre en otra pestaña)</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <div className="max-w-10xl mx-auto px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent opacity-50"></div>
        </div>

        {/* SECCIÓN CONTACTO / TELÉFONO */}
        <section id="contacto" className="py-20 px-6 md:px-10 max-w-4xl mx-auto text-center">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-white tracking-tight">¿Tienes un proyecto en mente?</h2>
            <p className="text-slate-300 mt-4 text-lg">Busco oportunidades en ingeniería de datos, aprendizaje automático y desarrollo de software.</p>
          </div>

          {/* Tarjeta Glassmorphism de Contacto */}
          <div
            className="relative inline-flex flex-col items-center gap-6 max-w-full p-5 sm:p-10 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:-translate-y-1 cursor-default group mx-auto"
            style={{
              background: "rgba(255,255,255,0.06)",
              backdropFilter: "blur(28px)",
              WebkitBackdropFilter: "blur(28px)",
              border: "1px solid rgba(255,255,255,0.13)",
              boxShadow: `
                0 8px 40px rgba(0,0,0,0.22),
                inset 0 1px 0 rgba(255,255,255,0.28),
                inset 0 -1px 0 rgba(255,255,255,0.05),
                inset 1px 0 0 rgba(255,255,255,0.08),
                inset -1px 0 0 rgba(255,255,255,0.08)
              `,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.22)";
              e.currentTarget.style.boxShadow = `
                0 20px 60px rgba(0,0,0,0.32),
                inset 0 1px 0 rgba(255,255,255,0.35),
                inset 0 -1px 0 rgba(255,255,255,0.07),
                inset 1px 0 0 rgba(255,255,255,0.12),
                inset -1px 0 0 rgba(255,255,255,0.12)
              `;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.13)";
              e.currentTarget.style.boxShadow = `
                0 8px 40px rgba(0,0,0,0.22),
                inset 0 1px 0 rgba(255,255,255,0.28),
                inset 0 -1px 0 rgba(255,255,255,0.05),
                inset 1px 0 0 rgba(255,255,255,0.08),
                inset -1px 0 0 rgba(255,255,255,0.08)
              `;
            }}
          >
            {/* Línea de luz superior */}
            <span className="pointer-events-none absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.6),transparent)" }} />

            {/* Reflejo diagonal */}
            <span className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(135deg,rgba(255,255,255,0.1) 0%,transparent 50%)", borderRadius: "2.5rem" }} />

            {/* Destello esquina inferior derecha */}
            <span className="pointer-events-none absolute -bottom-5 -right-5 w-32 h-32"
              style={{ background: "radial-gradient(circle,rgba(255,255,255,0.1) 0%,transparent 70%)", borderRadius: "50%" }} />

            {/* Icono de Teléfono / WhatsApp con pulso */}
            <div className="relative z-10 p-5 bg-emerald-500/15 backdrop-blur-md rounded-full text-emerald-400 shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform duration-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </div>

            <div className="relative z-10 text-center">
              <span className="block text-slate-400 text-xs uppercase tracking-[0.3em] mb-2 font-bold">Hablemos por WhatsApp</span>
              <a 
                href="https://wa.me/593967792173" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-3xl md:text-4xl font-black text-white hover:text-emerald-400 transition-colors tracking-tighter"
              >
                +593 967792173
              </a>
            </div>

            <a className="relative text-sm sm:text-base break-all text-blue-200 hover:underline" href="mailto:pauldaviddv19@gmail.com">
              pauldaviddv19@gmail.com
            </a>
          </div>
        </section>

      </main>

      {/* FOOTER FINAL */}
      <footer
        className="relative overflow-hidden px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-6"
        style={{
          background: "rgba(255,255,255,0.04)",
          backdropFilter: "blur(32px)",
          WebkitBackdropFilter: "blur(32px)",
          borderTop: "1px solid rgba(255,255,255,0.09)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18), 0 -8px 40px rgba(0,0,0,0.2)",
        }}
      >
        {/* Línea de luz superior */}
        <span
          className="pointer-events-none absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg,transparent,rgba(255,255,255,0.55),transparent)",
          }}
        />

        {/* Reflejo diagonal */}
        <span
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg,rgba(255,255,255,0.06) 0%,transparent 50%)",
          }}
        />

        {/* Destello esquina derecha */}
        <span
          className="pointer-events-none absolute -bottom-10 -right-10 w-52 h-52"
          style={{
            background:
              "radial-gradient(circle,rgba(255,255,255,0.05) 0%,transparent 70%)",
            borderRadius: "50%",
          }}
        />

        {/* Logo y Copyright */}
        <div className="flex flex-col items-center md:items-start relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
            >
              <path d="M4 6a8 3 0 1 0 16 0a8 3 0 1 0 -16 0" />
              <path d="M4 6v6a8 3 0 0 0 16 0v-6" />
              <path d="M4 12v6a8 3 0 0 0 16 0v-6" />
            </svg>
            <span className="text-white font-bold tracking-tighter uppercase">
              PDDV
            </span>
          </div>
          <p className="text-slate-200 text-xs">
            © {new Date().getFullYear()} Paúl David Delgado Vergara.
          </p>
          <p className="text-slate-400 text-[10px] mt-1 italic">
            "Cualquier dato puede ser una historia esperando ser contada."
          </p>
        </div>

        {/* Redes Sociales */}
        <div className="flex gap-6 relative z-10">
          <a
            href="https://github.com/PaulDelgado07"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-200 hover:text-white transition-all duration-300 flex items-center gap-2 text-sm hover:scale-105"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 30 30"
              className="w-5 h-5 fill-current"
            >
              <path d="M15,3C8.373,3,3,8.373,3,15c0,5.623,3.872,10.328,9.092,11.63C12.036,26.468,12,26.28,12,26.047v-2.051 c-0.487,0-1.303,0-1.508,0c-0.821,0-1.551-0.353-1.905-1.009c-0.393-0.729-0.461-1.844-1.435-2.526 c-0.289-0.227-0.069-0.486,0.264-0.451c0.615,0.174,1.125,0.596,1.605,1.222c0.478,0.627,0.703,0.769,1.596,0.769 c0.433,0,1.081-0.025,1.691-0.121c0.328-0.833,0.895-1.6,1.588-1.962c-3.996-0.411-5.903-2.399-5.903-5.098 c0-1.162,0.495-2.286,1.336-3.233C9.053,10.647,8.706,8.73,9.435,8c1.798,0,2.885,1.166,3.146,1.481C13.477,9.174,14.461,9,15.495,9 c1.036,0,2.024,0.174,2.922,0.483C18.675,9.17,19.763,8,21.565,8c0.732,0.731,0.381,2.656,0.102,3.594 c0.836,0.945,1.328,2.066,1.328,3.226c0,2.697-1.904,4.684-5.894,5.097C18.199,20.49,19,22.1,19,23.313v2.734 c0,0.104-0.023,0.179-0.035,0.268C23.641,24.676,27,20.236,27,15C27,8.373,21.627,3,15,3z" />
            </svg>
            GitHub
          </a>

        </div>
      </footer>
      <SpeedInsights />
    </div>
  </div>
  )
}

export default App
