import { profile } from "./data/portfolio";

// English is the source copy. Each entry is [English, Catalan, Spanish].
// Product names and technical terms without an entry remain unchanged.
const entries = [
  [
    "Team project · bitsxLaMarató 2026",
    "Projecte en equip · bitsxLaMarató 2026",
    "Proyecto en equipo · bitsxLaMarató 2026",
  ],
  [
    "A clinical trial scheduler that proposes changes when something goes wrong and checks every proposal against the protocol before a person approves it.",
    "Un planificador d'assajos clínics que proposa canvis quan alguna cosa falla i comprova cada proposta amb el protocol abans que una persona l'aprovi.",
    "Un planificador de ensayos clínicos que propone cambios cuando algo falla y comprueba cada propuesta con el protocolo antes de que una persona la apruebe.",
  ],
  ["Optimisation", "Optimització", "Optimización"],
  [
    "A clinical trial has to fit many visits, tests and shared equipment into strict protocol windows. When a scanner breaks down or a participant cannot come, reorganising the schedule by hand is slow and error-prone.",
    "Un assaig clínic ha d'encaixar moltes visites, proves i equips compartits dins de finestres estrictes del protocol. Quan s'avaria un escàner o un participant no pot venir, reorganitzar l'agenda a mà és lent i propens a errors.",
    "Un ensayo clínico tiene que encajar muchas visitas, pruebas y equipos compartidos dentro de ventanas estrictas del protocolo. Cuando se avería un escáner o un participante no puede venir, reorganizar la agenda a mano es lento y propenso a errores.",
  ],
  [
    "Hilván builds the schedule with a CP-SAT solver and, for each incident, proposes alternatives that show which appointments would move and how many extra days participants would have to come. The coordination team decides which one to apply.",
    "Hilván construeix l'agenda amb un solucionador CP-SAT i, per a cada imprevist, proposa alternatives que mostren quines cites es mourien i quants dies més haurien de venir els participants. L'equip de coordinació decideix quina aplicar.",
    "Hilván construye la agenda con un solucionador CP-SAT y, para cada imprevisto, propone alternativas que muestran qué citas se moverían y cuántos días más tendrían que venir los participantes. El equipo de coordinación decide cuál aplicar.",
  ],
  [
    "I wrote the coordinator tools: explaining why an appointment is where it is, suggesting what to relax when a test has no free slot, the participant's easy-read itinerary with calendar export, the data importer and the local web interface. I also compared Hilván with booking each test in the first free slot and worked on the demo app.",
    "Vaig escriure les eines de coordinació: explicar per què una cita és on és, suggerir què relaxar quan una prova no té cap forat lliure, l'itinerari del participant en lectura fàcil amb exportació al calendari, l'importador de dades i la interfície web local. També vaig comparar Hilván amb reservar cada prova al primer forat lliure i vaig treballar en l'aplicació de la demo.",
    "Escribí las herramientas de coordinación: explicar por qué una cita está donde está, sugerir qué relajar cuando una prueba no tiene hueco libre, el itinerario del participante en lectura fácil con exportación al calendario, el importador de datos y la interfaz web local. También comparé Hilván con reservar cada prueba en el primer hueco libre y trabajé en la aplicación de la demo.",
  ],
  [
    "Protocols are described as data, so a second study can share equipment with the first. A separate verifier, which does not reuse the solver's model, checks every proposal and blocks the ones that break a rule.",
    "Els protocols es descriuen com a dades, de manera que un segon estudi pot compartir equips amb el primer. Un verificador separat, que no reutilitza el model del solucionador, revisa cada proposta i bloqueja les que incompleixen alguna regla.",
    "Los protocolos se describen como datos, así que un segundo estudio puede compartir equipos con el primero. Un verificador separado, que no reutiliza el modelo del solucionador, revisa cada propuesta y bloquea las que incumplen alguna regla.",
  ],
  [
    "According to the project README, on the two synthetic demo studies Hilván schedules the same 554 appointments for 14 participants as booking the first free slot, with 0 rule violations, 54 fewer hospital days (221 → 167) and 35.4 fewer hours of waiting between tests.",
    "Segons el README del projecte, en els dos estudis sintètics de la demo Hilván programa les mateixes 554 cites per a 14 participants que reservar el primer forat lliure, amb 0 infraccions, 54 dies menys a l'hospital (221 → 167) i 35,4 hores menys d'espera entre proves.",
    "Según el README del proyecto, en los dos estudios sintéticos de la demo Hilván programa las mismas 554 citas para 14 participantes que reservar el primer hueco libre, con 0 infracciones, 54 días menos en el hospital (221 → 167) y 35,4 horas menos de espera entre pruebas.",
  ],
  [
    "The data is synthetic and the demo runs locally. It is a hackathon prototype for the Hospital de Sant Pau challenge, not a system in use at a hospital.",
    "Les dades són sintètiques i la demo funciona en local. És un prototip de hackató per al repte de l'Hospital de Sant Pau, no un sistema en ús en cap hospital.",
    "Los datos son sintéticos y la demo funciona en local. Es un prototipo de hackatón para el reto del Hospital de Sant Pau, no un sistema en uso en ningún hospital.",
  ],
  ["Sample incident", "Imprevist d'exemple", "Imprevisto de ejemplo"],
  [
    "“The PET scanner is out of service.”",
    "«L'escàner PET està fora de servei.»",
    "«El escáner PET está fuera de servicio.»",
  ],
  ["Move the least", "Moure el mínim", "Mover lo mínimo"],
  ["9 appointments change", "Canvien 9 cites", "Cambian 9 citas"],
  [
    "Participants come 4 more days in total.",
    "En total, els participants vénen 4 dies més.",
    "En total, los participantes vienen 4 días más.",
  ],
  [
    "Fewer hospital days",
    "Menys dies a l'hospital",
    "Menos días en el hospital",
  ],
  ["51 appointments change", "Canvien 51 cites", "Cambian 51 citas"],
  [
    "Participants save 1 day of travelling to the hospital.",
    "Els participants s'estalvien 1 dia d'anar a l'hospital.",
    "Los participantes se ahorran 1 día de ir al hospital.",
  ],
  ["Approve", "Aprovar", "Aprobar"],
  ["Coordination decides", "Coordinació decideix", "Coordinación decide"],
  [
    "The verifier blocks proposals that break the protocol. A person chooses which one to apply.",
    "El verificador bloqueja les propostes que incompleixen el protocol. Una persona tria quina aplicar.",
    "El verificador bloquea las propuestas que incumplen el protocolo. Una persona elige cuál aplicar.",
  ],
  [
    "Shortened excerpt from the team repository · code I wrote",
    "Fragment escurçat del repositori de l'equip · codi que vaig escriure jo",
    "Fragmento acortado del repositorio del equipo · código que escribí yo",
  ],
  ["Skip to content", "Ves al contingut", "Ir al contenido"],
  ["Back to top", "Torna a dalt", "Volver arriba"],
  ["Main navigation", "Navegació principal", "Navegación principal"],
  ["Menu", "Menú", "Menú"],
  ["Projects", "Projectes", "Proyectos"],
  ["About me", "Sobre mi", "Sobre mí"],
  ["Contact", "Contacte", "Contacto"],
  ["Language", "Idioma", "Idioma"],
  ["Switch to light theme", "Canvia al tema clar", "Cambiar al tema claro"],
  ["Switch to dark theme", "Canvia al tema fosc", "Cambiar al tema oscuro"],
  [
    "Full stack developer.",
    "Desenvolupador full stack.",
    "Desarrollador full stack.",
  ],
  [
    "Full stack developer | CS student",
    "Desenvolupador full stack | Estudiant d'informàtica",
    "Desarrollador full stack | Estudiante de informática",
  ],
  ["Ideas that work.", "Idees que funcionen.", "Ideas que funcionan."],
  [
    "I'm a web development student in Barcelona. I like building interfaces with JavaScript and React, and poking around AI with small prototypes.",
    "Estudio desenvolupament web a Barcelona. M'agrada crear interfícies amb JavaScript i React i trastejar amb la IA fent petits prototips.",
    "Estudio desarrollo web en Barcelona. Me gusta crear interfaces con JavaScript y React y trastear con la IA haciendo pequeños prototipos.",
  ],
  ["See what I've built", "Mira què he creat", "Mira lo que he creado"],
  ["Say hi by email", "Digues hola per correu", "Dime hola por email"],
  [
    "Project experience",
    "Experiència en projectes",
    "Experiencia en proyectos",
  ],
  ["Team prototypes", "Prototips en equip", "Prototipos en equipo"],
  ["Security labs", "Pràctiques de seguretat", "Prácticas de seguridad"],
  ["Keep scrolling", "Continua baixant", "Sigue bajando"],
  ["PROJECTS AND EVIDENCE", "PROJECTES I EVIDÈNCIES", "PROYECTOS Y EVIDENCIAS"],
  ["Image Classifier", "Classificador d'imatges", "Clasificador de imágenes"],
  ["This portfolio", "Aquest portafolis", "Este portfolio"],
  ["What I have built.", "El que he creat.", "Lo que he creado."],
  ["How it works.", "Com funciona.", "Cómo funciona."],
  [
    "What got built, what I did and what the team did. Each case keeps them apart.",
    "Què s'ha construït, què vaig fer jo i què va fer l'equip. Cada cas ho manté separat.",
    "Qué se construyó, qué hice yo y qué hizo el equipo. Cada caso lo mantiene separado.",
  ],
  ["CYBERSECURITY", "CIBERSEGURETAT", "CIBERSEGURIDAD"],
  ["Understand the risks.", "Entendre els riscos.", "Entender los riesgos."],
  ["Build with awareness.", "Crear amb criteri.", "Crear con criterio."],
  [
    "Labs from my studies, done in safe training setups alongside my web development.",
    "Pràctiques dels meus estudis, fetes en entorns de formació segurs, al costat del desenvolupament web.",
    "Prácticas de mis estudios, hechas en entornos de formación seguros, junto al desarrollo web.",
  ],
  ["Academic lab", "Pràctica acadèmica", "Práctica académica"],
  ["ABOUT ME", "SOBRE MI", "SOBRE MÍ"],
  ["Curious by nature.", "Curiós per naturalesa.", "Curioso por naturaleza."],
  [
    "Always figuring things out.",
    "Sempre intentant entendre les coses.",
    "Siempre intentando entender las cosas.",
  ],
  [
    "Away from the screen: gym, running and hiking.",
    "Lluny de la pantalla: gimnàs, córrer i senderisme.",
    "Lejos de la pantalla: gimnasio, correr y senderismo.",
  ],
  [
    "And yes, I am a Death Note fan.",
    "I sí, soc fan de Death Note.",
    "Y sí, soy fan de Death Note.",
  ],
  [
    "I got into programming out of curiosity. I wanted to understand how the games I played were made. I already liked maths and building things, so code felt like a place where both could meet.",
    "Vaig començar a programar per curiositat. Volia entendre com es feien els videojocs als quals jugava. Ja m'agradaven les matemàtiques i construir coses, així que el codi em va semblar un lloc on totes dues podien unir-se.",
    "Empecé a programar por curiosidad. Quería entender cómo se hacían los videojuegos a los que jugaba. Ya me gustaban las matemáticas y construir cosas, así que el código me pareció un lugar donde ambas podían unirse.",
  ],
  [
    "What interests me most now is artificial intelligence and understanding difficult problems: breaking them down, experimenting and finding an answer that makes sense.",
    "El que més m'interessa ara és la intel·ligència artificial i entendre problemes difícils: dividir-los en parts, experimentar i trobar una resposta que tingui sentit.",
    "Lo que más me interesa ahora es la inteligencia artificial y entender problemas difíciles: dividirlos en partes, experimentar y encontrar una respuesta que tenga sentido.",
  ],
  [
    "I see myself as curious and self-taught. Training has taught me to keep showing up even when results take time. Doing difficult things today makes me feel better and gives me hope that the effort will be worth it.",
    "Em considero curiós i autodidacte. Entrenar m'ha ensenyat a continuar encara que els resultats triguin a arribar. Fer coses difícils avui em fa sentir millor i em dona l'esperança que l'esforç valdrà la pena.",
    "Me considero curioso y autodidacta. Entrenar me ha enseñado a seguir adelante aunque los resultados tarden en llegar. Hacer cosas difíciles hoy me hace sentir mejor y me da la esperanza de que el esfuerzo valdrá la pena.",
  ],
  ["Learning by building.", "Aprendre creant.", "Aprender creando."],
  ["And testing.", "I provant.", "Y probando."],
  [
    "Beyond code: the gym and the colour green.",
    "Més enllà del codi: el gimnàs i el color verd.",
    "Más allá del código: el gimnasio y el color verde.",
  ],
  [
    "Programming and computer science are my passion.",
    "La programació i la informàtica són la meva passió.",
    "La programación y la informática son mi pasión.",
  ],
  [
    "While testing my classifier with different images, I saw that the model could be wrong. I added prediction confidence to the interface to make its answers easier to interpret.",
    "Quan vaig provar el meu classificador amb imatges diferents, vaig veure que el model es podia equivocar. Vaig afegir la confiança de la predicció a la interfície perquè les respostes fossin més fàcils d'interpretar.",
    "Al probar mi clasificador con distintas imágenes, vi que el modelo podía equivocarse. Añadí la confianza de la predicción a la interfaz para facilitar la interpretación de sus respuestas.",
  ],
  [
    "I am interested in the connection between what an application does and what its users understand. I study web development in Barcelona and practise through frontend, AI and security projects.",
    "M'interessa la relació entre el que fa una aplicació i el que entenen les persones que la fan servir. Estudio desenvolupament web a Barcelona i practico amb projectes de frontend, IA i seguretat.",
    "Me interesa la relación entre lo que hace una aplicación y lo que entienden sus usuarios. Estudio desarrollo web en Barcelona y practico con proyectos de frontend, IA y seguridad.",
  ],
  [
    "At FME Datathon and Swiss AI Weeks, I worked with teams to turn an idea into a prototype and communicate its possibilities and limitations.",
    "A l'FME Datathon i a Swiss AI Weeks vaig treballar en equip per convertir una idea en un prototip i comunicar-ne les possibilitats i limitacions.",
    "En FME Datathon y Swiss AI Weeks trabajé en equipo para convertir una idea en un prototipo y comunicar sus posibilidades y limitaciones.",
  ],
  ["View my GitHub profile", "Veure el meu GitHub", "Ver mi GitHub"],
  ["SKILLS", "HABILITATS", "HABILIDADES"],
  ["Tools with", "Eines amb", "Herramientas con"],
  ["context.", "context.", "contexto."],
  ["Professional contact", "Contacte professional", "Contacto profesional"],
  ["PROFESSIONAL CONTACT", "CONTACTE PROFESSIONAL", "CONTACTO PROFESIONAL"],
  [
    "Want to talk about my projects,",
    "Vols parlar dels meus projectes,",
    "¿Quieres hablar de mis proyectos,",
  ],
  [
    "my studies or something you're building? Write me.",
    "dels meus estudis o d'alguna cosa que estàs muntant? Escriu-me.",
    "de mis estudios o de algo que estés montando? Escríbeme.",
  ],
  [
    "Team project · Swiss AI Weeks 2026",
    "Projecte en equip · Swiss AI Weeks 2026",
    "Proyecto en equipo · Swiss AI Weeks 2026",
  ],
  [
    "Team project · FME Datathon 2026",
    "Projecte en equip · FME Datathon 2026",
    "Proyecto en equipo · FME Datathon 2026",
  ],
  [
    "Individual project · Research 2024–2025",
    "Projecte individual · Recerca 2024–2025",
    "Proyecto individual · Investigación 2024–2025",
  ],
  ["What you can test", "Què pots provar", "Qué puedes probar"],
  ["My contribution", "La meva contribució", "Mi contribución"],
  ["Technologies", "Tecnologies", "Tecnologías"],
  ["You are viewing the demo", "Estàs veient la demo", "Estás viendo la demo"],
  ["View the technical case", "Veure el cas tècnic", "Ver el caso técnico"],
  ["Problem", "Problema", "Problema"],
  ["Solution", "Solució", "Solución"],
  [
    "Implementation and decisions",
    "Implementació i decisions",
    "Implementación y decisiones",
  ],
  ["Verifiable result", "Resultat verificable", "Resultado verificable"],
  ["Scope and limitations", "Abast i limitacions", "Alcance y limitaciones"],
  ["Code and documentation", "Codi i documentació", "Código y documentación"],
  [
    "View presentation (PDF)",
    "Veure la presentació (PDF)",
    "Ver la presentación (PDF)",
  ],
  ["Objective", "Objectiu", "Objetivo"],
  ["My work", "La meva feina", "Mi trabajo"],
  ["Result and scope", "Resultat i abast", "Resultado y alcance"],
  ["Areas of work", "Àmbits de treball", "Áreas de trabajo"],
  ["views", "vistes", "vistas"],
  ["Overview", "Resum", "Resumen"],
  ["Concept", "Concepte", "Concepto"],
  [
    "Use the left and right arrow keys to browse projects.",
    "Fes servir les fletxes esquerra i dreta per explorar els projectes.",
    "Usa las flechas izquierda y derecha para explorar los proyectos.",
  ],
  [
    " Press Space to turn off automatic scrolling.",
    " Prem la barra espaiadora per aturar el desplaçament automàtic.",
    " Pulsa Espacio para detener el desplazamiento automático.",
  ],
  [
    " Press Space to turn on automatic scrolling.",
    " Prem la barra espaiadora per reprendre el desplaçament automàtic.",
    " Pulsa Espacio para reanudar el desplazamiento automático.",
  ],
  ["Project cards", "Targetes de projectes", "Tarjetas de proyectos"],
  ["Preview", "Vista prèvia", "Vista previa"],
  ["Source", "Codi", "Código"],
  ["display mode", "mode de visualització", "modo de visualización"],
  ["Copy snippet", "Copia el fragment", "Copiar fragmento"],
  ["Copied!", "Copiat!", "¡Copiado!"],
  ["Copy failed", "No s'ha pogut copiar", "No se pudo copiar"],
  [
    "Snippet copied to clipboard",
    "Fragment copiat al porta-retalls",
    "Fragmento copiado al portapapeles",
  ],
  [
    "Could not copy snippet",
    "No s'ha pogut copiar el fragment",
    "No se pudo copiar el fragmento",
  ],
  [
    "Scrollable source code",
    "Codi font desplaçable",
    "Código fuente desplazable",
  ],
  ["Open full source", "Obre el codi complet", "Abrir el código completo"],
  [
    "Excerpt from this portfolio",
    "Fragment d'aquest portafolis",
    "Fragmento de este portfolio",
  ],
  [
    "Illustrative example · original source not linked",
    "Exemple il·lustratiu · codi original sense enllaç",
    "Ejemplo ilustrativo · código original sin enlace",
  ],
  [
    "FTP service security with Metasploit Framework",
    "Seguretat de serveis FTP amb Metasploit Framework",
    "Seguridad de servicios FTP con Metasploit Framework",
  ],
  [
    "SQL injection vulnerability analysis",
    "Anàlisi de vulnerabilitats d'injecció SQL",
    "Análisis de vulnerabilidades de inyección SQL",
  ],
  ["Frontend development", "Desenvolupament frontend", "Desarrollo frontend"],
  ["Data and tools", "Dades i eines", "Datos y herramientas"],
  ["Teamwork", "Treball en equip", "Trabajo en equipo"],
  ["Local AI", "IA local", "IA local"],
  ["Prototyping", "Prototipatge", "Prototipado"],
  ["Responsive CSS", "CSS adaptable", "CSS adaptable"],
  ["Accessibility", "Accessibilitat", "Accesibilidad"],
  ["Collaboration", "Col·laboració", "Colaboración"],
  ["Documentation", "Documentació", "Documentación"],
  ["Presentations", "Presentacions", "Presentaciones"],
  ["Input validation", "Validació d'entrades", "Validación de entradas"],
  ["Data security", "Seguretat de dades", "Seguridad de datos"],
  // Project cases and academic labs.
  [
    "A copilot that classifies support tickets and helps teams review suggested answers using reference documentation.",
    "Un copilot que classifica tiquets de suport i ajuda els equips a revisar les respostes suggerides amb documentació de referència.",
    "Un copiloto que clasifica tickets de soporte y ayuda a revisar las respuestas sugeridas con documentación de referencia.",
  ],
  [
    "Support teams need to classify requests and find relevant information before proposing a solution.",
    "Els equips de suport han de classificar les peticions i trobar informació rellevant abans de proposar una solució.",
    "Los equipos de soporte necesitan clasificar solicitudes y encontrar información relevante antes de proponer una solución.",
  ],
  [
    "The prototype combines ticket triage, retrieval of previous cases and AI-assisted answers. Analysts can review and edit every suggestion.",
    "El prototip combina la classificació de tiquets, la recuperació de casos anteriors i les respostes assistides per IA. Els analistes poden revisar i editar cada proposta.",
    "El prototipo combina clasificación de tickets, recuperación de casos anteriores y respuestas asistidas por IA. Los analistas pueden revisar y editar cada propuesta.",
  ],
  [
    "I took part in a three-person team for the Swiss Life challenge. The architecture described here belongs to the team project.",
    "Vaig formar part d'un equip de tres persones en el repte de Swiss Life. L'arquitectura descrita aquí és del projecte de l'equip.",
    "Formé parte de un equipo de tres personas en el reto de Swiss Life. La arquitectura descrita aquí pertenece al proyecto del equipo.",
  ],
  [
    "According to the team README, the frontend uses React and TypeScript, while the backend uses FastAPI. Suggestions are generated with Azure OpenAI.",
    "Segons el README de l'equip, el frontend fa servir React i TypeScript i el backend, FastAPI. Els suggeriments es generen amb Azure OpenAI.",
    "Según el README del equipo, el frontend usa React y TypeScript y el backend, FastAPI. Las sugerencias se generan con Azure OpenAI.",
  ],
  [
    "A hackathon prototype with public source code and setup instructions. It is not presented as a production service.",
    "Un prototip de hackató amb codi públic i instruccions d'instal·lació. No es presenta com a servei en producció.",
    "Un prototipo de hackathon con código público e instrucciones de instalación. No se presenta como servicio en producción.",
  ],
  [
    "Running the full project requires configuring the services listed in the repository. No public live demo is currently available.",
    "Per executar el projecte complet cal configurar els serveis indicats al repositori. Actualment no hi ha cap demo pública.",
    "Para ejecutar el proyecto completo hay que configurar los servicios indicados en el repositorio. Actualmente no hay una demo pública.",
  ],
  [
    "An offline, locally powered AI maths tutor designed to guide students through problems step by step.",
    "Un tutor de matemàtiques amb IA local que funciona sense connexió i guia l'alumnat pas a pas.",
    "Un tutor de matemáticas con IA local que funciona sin conexión y guía al alumnado paso a paso.",
  ],
  [
    "Provide guidance for solving maths problems without relying on an internet connection.",
    "Guiar la resolució de problemes de matemàtiques sense dependre d'Internet.",
    "Guiar la resolución de problemas de matemáticas sin depender de Internet.",
  ],
  [
    "A tutor prototype built on Arduino UNO Q that provides hints to support students as they work through exercises.",
    "Un prototip de tutor creat amb Arduino UNO Q que ofereix pistes mentre l'alumnat resol els exercicis.",
    "Un prototipo de tutor creado con Arduino UNO Q que ofrece pistas mientras el alumnado resuelve los ejercicios.",
  ],
  [
    "I collaborated with Team Resolva on the prototype and helped prepare the presentation for the jury.",
    "Vaig col·laborar amb l'equip Resolva en el prototip i vaig ajudar a preparar la presentació per al jurat.",
    "Colaboré con el equipo Resolva en el prototipo y ayudé a preparar la presentación para el jurado.",
  ],
  [
    "The project explores running AI locally on physical hardware. The presentation documents the team's proposal.",
    "El projecte explora com executar IA localment en maquinari físic. La presentació documenta la proposta de l'equip.",
    "El proyecto explora cómo ejecutar IA localmente en hardware físico. La presentación documenta la propuesta del equipo.",
  ],
  [
    "The prototype was presented to the FME Datathon 2026 jury. The team presentation is available below.",
    "El prototip es va presentar al jurat de l'FME Datathon 2026. La presentació de l'equip està disponible a continuació.",
    "El prototipo se presentó al jurado de FME Datathon 2026. La presentación del equipo está disponible a continuación.",
  ],
  [
    "There is no web demo. The repository link previously provided is no longer accessible, so the presentation remains the available evidence.",
    "No hi ha demo web. L'enllaç al repositori facilitat anteriorment ja no és accessible; per això, la presentació és l'evidència disponible.",
    "No hay demo web. El enlace al repositorio facilitado anteriormente ya no es accesible; por eso, la presentación es la evidencia disponible.",
  ],
  [
    "In-browser image classification with confidence scores that make the model's predictions easier to interpret.",
    "Classificació d'imatges al navegador amb puntuacions de confiança que faciliten la interpretació de les prediccions del model.",
    "Clasificación de imágenes en el navegador con puntuaciones de confianza que facilitan la interpretación de las predicciones del modelo.",
  ],
  [
    "Show what a model predicts from an image and help users understand how confident it is in that answer.",
    "Mostrar què prediu un model a partir d'una imatge i ajudar a entendre la confiança d'aquesta resposta.",
    "Mostrar qué predice un modelo a partir de una imagen y ayudar a entender la confianza de esa respuesta.",
  ],
  [
    "A browser application that classifies images and displays a confidence score for each prediction.",
    "Una aplicació de navegador que classifica imatges i mostra la puntuació de confiança de cada predicció.",
    "Una aplicación de navegador que clasifica imágenes y muestra la puntuación de confianza de cada predicción.",
  ],
  [
    "I built the application, tested it with different images and documented its limitations.",
    "Vaig crear l'aplicació, provar-la amb imatges diferents i documentar-ne les limitacions.",
    "Creé la aplicación, la probé con distintas imágenes y documenté sus limitaciones.",
  ],
  [
    "I used TensorFlow.js and MobileNet to run classification in the browser, then added prediction confidence to the interface.",
    "Vaig fer servir TensorFlow.js i MobileNet per classificar imatges al navegador i després vaig afegir la confiança de la predicció a la interfície.",
    "Usé TensorFlow.js y MobileNet para clasificar imágenes en el navegador y después añadí la confianza de la predicción a la interfaz.",
  ],
  [
    "Testing exposed model failures and made its uncertainty visible to the user.",
    "Les proves van revelar errors del model i van fer visible la seva incertesa.",
    "Las pruebas revelaron errores del modelo e hicieron visible su incertidumbre.",
  ],
  [
    "I do not publish accuracy figures without a reproducible evaluation. The source code and demo are not yet linked from this portfolio.",
    "No publico xifres de precisió sense una avaluació reproduïble. El codi i la demo encara no estan enllaçats en aquest portafolis.",
    "No publico cifras de precisión sin una evaluación reproducible. El código y la demo todavía no están enlazados en este portfolio.",
  ],
  [
    "The site you are exploring: reusable components, persistent light and dark themes, four languages and accessible navigation.",
    "El lloc que estàs explorant: components reutilitzables, temes clar i fosc persistents, quatre idiomes i navegació accessible.",
    "El sitio que estás explorando: componentes reutilizables, temas claro y oscuro persistentes, cuatro idiomas y navegación accesible.",
  ],
  [
    "Present projects and evidence clearly, quickly and accessibly across mobile and desktop devices.",
    "Presentar projectes i evidències de manera clara, ràpida i accessible en mòbils i ordinadors.",
    "Presentar proyectos y evidencias de forma clara, rápida y accesible en móviles y ordenadores.",
  ],
  [
    "A React application with expandable technical case studies, direct contact links, light and dark themes and four languages.",
    "Una aplicació React amb casos tècnics desplegables, enllaços directes de contacte, temes clar i fosc i quatre idiomes.",
    "Una aplicación React con casos técnicos desplegables, enlaces directos de contacto, temas claro y oscuro y cuatro idiomas.",
  ],
  [
    "This portfolio brings together my work and projects. The current interface is an interactive example of the behaviours described here.",
    "Aquest portafolis reuneix la meva feina i els meus projectes. La interfície actual és un exemple interactiu dels comportaments descrits aquí.",
    "Este portfolio reúne mi trabajo y mis proyectos. La interfaz actual es un ejemplo interactivo de los comportamientos descritos aquí.",
  ],
  [
    "Content is separated from components, and animations respect reduced-motion preferences.",
    "El contingut està separat dels components i les animacions respecten la preferència de moviment reduït.",
    "El contenido está separado de los componentes y las animaciones respetan la preferencia de movimiento reducido.",
  ],
  [
    "You can test the theme, the language switcher and keyboard navigation directly on this page.",
    "Pots provar el tema, el selector d'idioma i la navegació amb teclat directament en aquesta pàgina.",
    "Puedes probar el tema, el selector de idioma y la navegación con teclado directamente en esta página.",
  ],
  [
    "I do not claim performance metrics without measuring them.",
    "No afirmo mètriques de rendiment sense mesurar-les.",
    "No afirmo métricas de rendimiento sin medirlas.",
  ],
  [
    "Assess the security of FTP services in a lab environment.",
    "Avaluar la seguretat dels serveis FTP en un entorn de pràctiques.",
    "Evaluar la seguridad de los servicios FTP en un entorno de prácticas.",
  ],
  [
    "I used msfconsole, the Metasploit Framework console, to analyse the FTP service and study potential vulnerabilities.",
    "Vaig fer servir msfconsole, la consola de Metasploit Framework, per analitzar el servei FTP i estudiar possibles vulnerabilitats.",
    "Usé msfconsole, la consola de Metasploit Framework, para analizar el servicio FTP y estudiar posibles vulnerabilidades.",
  ],
  [
    "I documented recommendations for securing the service. The report is not published in this portfolio.",
    "Vaig documentar recomanacions per protegir el servei. L'informe no està publicat en aquest portafolis.",
    "Documenté recomendaciones para proteger el servicio. El informe no está publicado en este portfolio.",
  ],
  [
    "Study the risks of SQL injection in a purpose-built training application.",
    "Estudiar els riscos de la injecció SQL en una aplicació creada per a la formació.",
    "Estudiar los riesgos de la inyección SQL en una aplicación creada para la formación.",
  ],
  [
    "I analysed SQL injection vulnerabilities and their potential impact on database access in a training application.",
    "Vaig analitzar vulnerabilitats d'injecció SQL i el seu possible impacte en l'accés a la base de dades d'una aplicació de pràctiques.",
    "Analicé vulnerabilidades de inyección SQL y su posible impacto en el acceso a la base de datos de una aplicación de prácticas.",
  ],
  [
    "I documented the lab findings and studied input validation as a protective measure.",
    "Vaig documentar els resultats de la pràctica i vaig estudiar la validació d'entrades com a mesura de protecció.",
    "Documenté los resultados de la práctica y estudié la validación de entradas como medida de protección.",
  ],
  [
    "Interfaces and web application logic. React is used in the support project and throughout this portfolio.",
    "Interfícies i lògica d'aplicacions web. React s'utilitza en el projecte de suport i en tot aquest portafolis.",
    "Interfaces y lógica de aplicaciones web. React se usa en el proyecto de soporte y en todo este portfolio.",
  ],
  [
    "Tools used across AI prototypes, academic research and collaborative software projects.",
    "Eines utilitzades en prototips d'IA, recerca acadèmica i projectes de programari col·laboratius.",
    "Herramientas utilizadas en prototipos de IA, investigación académica y proyectos de software colaborativos.",
  ],
  [
    "Experience in FME Datathon and Swiss AI Weeks, including prototype testing and jury presentations.",
    "Experiència a l'FME Datathon i a Swiss AI Weeks, incloent-hi proves de prototips i presentacions davant del jurat.",
    "Experiencia en FME Datathon y Swiss AI Weeks, incluyendo pruebas de prototipos y presentaciones ante el jurado.",
  ],
  // Interactive concept previews.
  ["Sample ticket", "Tiquet d'exemple", "Ticket de ejemplo"],
  [
    "“I can’t sign in to my account.”",
    "«No puc entrar al meu compte.»",
    "«No puedo entrar en mi cuenta.»",
  ],
  ["Triage", "Classificar", "Clasificar"],
  ["Account access", "Accés al compte", "Acceso a la cuenta"],
  [
    "The agent assigns the ticket to the right category.",
    "L'agent assigna el tiquet a la categoria correcta.",
    "El agente asigna el ticket a la categoría correcta.",
  ],
  ["Find a match", "Trobar un cas semblant", "Buscar un caso similar"],
  [
    "Related case found",
    "Cas relacionat trobat",
    "Caso relacionado encontrado",
  ],
  [
    "A previous sign-in case gives the analyst a starting point.",
    "Un cas anterior d'accés dona a l'analista un punt de partida.",
    "Un caso anterior de acceso da al analista un punto de partida.",
  ],
  ["Review reply", "Revisar resposta", "Revisar respuesta"],
  [
    "Draft ready for review",
    "Esborrany a punt per revisar",
    "Borrador listo para revisar",
  ],
  [
    "The analyst checks and edits the suggested reply before sending it.",
    "L'analista comprova i edita la resposta suggerida abans d'enviar-la.",
    "El analista comprueba y edita la respuesta sugerida antes de enviarla.",
  ],
  [
    "Offline maths exercise",
    "Exercici de matemàtiques sense connexió",
    "Ejercicio de matemáticas sin conexión",
  ],
  [
    "What is x if 2x + 3 = 11?",
    "Quant val x si 2x + 3 = 11?",
    "¿Cuánto vale x si 2x + 3 = 11?",
  ],
  ["Start", "Començar", "Empezar"],
  [
    "The tutor breaks the problem down one step at a time.",
    "El tutor divideix el problema en passos.",
    "El tutor divide el problema en pasos.",
  ],
  ["Hint 1", "Pista 1", "Pista 1"],
  [
    "Subtract 3 from both sides.",
    "Resta 3 a tots dos costats.",
    "Resta 3 a ambos lados.",
  ],
  ["Hint 2", "Pista 2", "Pista 2"],
  [
    "Divide both sides by 2. The tutor can guide this offline.",
    "Divideix tots dos costats per 2. El tutor pot guiar aquest pas sense connexió.",
    "Divide ambos lados entre 2. El tutor puede guiar este paso sin conexión.",
  ],
  [
    "Illustrative confidence scores",
    "Puntuacions de confiança il·lustratives",
    "Puntuaciones de confianza ilustrativas",
  ],
  [
    "How confident is the prediction?",
    "Quina confiança té la predicció?",
    "¿Qué confianza tiene la predicción?",
  ],
  ["Clear photo", "Foto clara", "Foto clara"],
  ["Cat", "Gat", "Gato"],
  ["Dog", "Gos", "Perro"],
  [
    "The model assigns a high score to one label.",
    "El model dona una puntuació alta a una etiqueta.",
    "El modelo da una puntuación alta a una etiqueta.",
  ],
  ["Blurry photo", "Foto borrosa", "Foto borrosa"],
  ["Cat (uncertain)", "Gat (incert)", "Gato (incierto)"],
  [
    "Similar scores show why the top prediction needs checking.",
    "Les puntuacions semblants mostren per què cal comprovar la predicció principal.",
    "Las puntuaciones similares muestran por qué hay que comprobar la predicción principal.",
  ],
  ["Theme preview", "Vista prèvia del tema", "Vista previa del tema"],
  [
    "One interface, two colour themes.",
    "Una interfície, dos temes de color.",
    "Una interfaz, dos temas de color.",
  ],
  ["Light", "Clar", "Claro"],
  ["Dark", "Fosc", "Oscuro"],
  ["Light theme", "Tema clar", "Tema claro"],
  ["Dark theme", "Tema fosc", "Tema oscuro"],
  [
    "Dark green text on an ivory surface.",
    "Text verd fosc sobre una superfície color ivori.",
    "Texto verde oscuro sobre una superficie de color marfil.",
  ],
  [
    "Ivory text on a deep green surface.",
    "Text color ivori sobre una superfície verd fosc.",
    "Texto de color marfil sobre una superficie verde oscuro.",
  ],
  [
    "Transport security comparison",
    "Comparació de seguretat del transport",
    "Comparación de seguridad del transporte",
  ],
  [
    "What does a file transfer expose?",
    "Què exposa una transferència de fitxers?",
    "¿Qué expone una transferencia de archivos?",
  ],
  ["Plain FTP", "FTP sense xifrar", "FTP sin cifrar"],
  ["Unencrypted", "Sense xifrar", "Sin cifrar"],
  ["Readable credentials", "Credencials llegibles", "Credenciales legibles"],
  ["Readable file", "Fitxer llegible", "Archivo legible"],
  [
    "Someone who can observe the connection could read credentials and files.",
    "Algú que pugui observar la connexió podria llegir credencials i fitxers.",
    "Alguien que pueda observar la conexión podría leer credenciales y archivos.",
  ],
  ["Encrypted in transit", "Xifrat en trànsit", "Cifrado en tránsito"],
  [
    "Encrypted network traffic",
    "Trànsit de xarxa xifrat",
    "Tráfico de red cifrado",
  ],
  [
    "SFTP uses SSH to protect credentials and file contents in transit.",
    "SFTP fa servir SSH per protegir les credencials i el contingut dels fitxers durant el trànsit.",
    "SFTP usa SSH para proteger las credenciales y el contenido de los archivos durante el tránsito.",
  ],
  ["Defensive comparison", "Comparació defensiva", "Comparación defensiva"],
  [
    "A search box sends a value to the database.",
    "Un cercador envia un valor a la base de dades.",
    "Un buscador envía un valor a la base de datos.",
  ],
  ["Concatenated query", "Consulta concatenada", "Consulta concatenada"],
  [
    "Query and input mixed",
    "Consulta i entrada barrejades",
    "Consulta y entrada mezcladas",
  ],
  [
    "Query instructions + search value",
    "Instruccions de consulta + valor de cerca",
    "Instrucciones de consulta + valor de búsqueda",
  ],
  [
    "Building query text from user input can change how the database interprets it.",
    "Crear el text de la consulta a partir de l'entrada de l'usuari pot canviar la manera com la base de dades l'interpreta.",
    "Crear el texto de la consulta a partir de la entrada del usuario puede cambiar cómo la interpreta la base de datos.",
  ],
  ["Parameterised query", "Consulta parametritzada", "Consulta parametrizada"],
  [
    "Query and data separated",
    "Consulta i dades separades",
    "Consulta y datos separados",
  ],
  [
    "Query instructions",
    "Instruccions de consulta",
    "Instrucciones de consulta",
  ],
  ["Search value", "Valor de cerca", "Valor de búsqueda"],
  [
    "Bound parameters keep the search value separate from the query instructions.",
    "Els paràmetres vinculats mantenen el valor de cerca separat de les instruccions de la consulta.",
    "Los parámetros vinculados mantienen el valor de búsqueda separado de las instrucciones de la consulta.",
  ],
  [
    `You can email me at ${profile.email}, connect with me on LinkedIn or explore my work on GitHub.`,
    `Em pots escriure a ${profile.email}, contactar amb mi a LinkedIn o veure la meva feina a GitHub.`,
    `Puedes escribirme a ${profile.email}, contactar conmigo en LinkedIn o ver mi trabajo en GitHub.`,
  ],
  ["Things I like", "Coses que m'agraden", "Cosas que me gustan"],
  ["Gym", "Gimnàs", "Gimnasio"],
  ["Running", "Córrer", "Correr"],
  ["Hiking", "Senderisme", "Senderismo"],
  ["Maths", "Matemàtiques", "Matemáticas"],
  ["Videogames", "Videojocs", "Videojuegos"],
  ["Building things", "Construir coses", "Construir cosas"],
  ["Death Note", "Death Note", "Death Note"],
  ["Green", "El verd", "El verde"],
  ["In short", "En poques paraules", "En pocas palabras"],
  [
    "Me, in a few lines of code.",
    "Jo, en unes quantes línies de codi.",
    "Yo, en unas pocas líneas de código.",
  ],
  [
    "A quick look at who I am. The details come right after.",
    "Una ullada ràpida a qui soc. Els detalls venen just després.",
    "Un vistazo rápido a quién soy. Los detalles vienen justo después.",
  ],
  ["Web development", "Desenvolupament web", "Desarrollo web"],
  ["Interfaces", "Interfícies", "Interfaces"],
  ["AI prototypes", "Prototips d'IA", "Prototipos de IA"],
  [
    "Image classifier with TensorFlow.js",
    "Classificador d'imatges amb TensorFlow.js",
    "Clasificador de imágenes con TensorFlow.js",
  ],
  [
    "Wanted to know how games are made",
    "Volia saber com es fan els videojocs",
    "Quería saber cómo se hacen los videojuegos",
  ],
  [
    "favourite colour: green (you may have noticed)",
    "color preferit: el verd (potser ja t'hi has fixat)",
    "color favorito: el verde (quizá ya te has dado cuenta)",
  ],
  ["Featured project", "Projecte destacat", "Proyecto destacado"],
  [
    "Support tickets, sorted and answered, with a person reviewing every suggestion.",
    "Tiquets de suport classificats i resposts, amb una persona que revisa cada suggeriment.",
    "Tickets de soporte clasificados y respondidos, con una persona que revisa cada sugerencia.",
  ],
  ["How it works", "Com funciona", "Cómo funciona"],
  [
    "A support ticket arrives",
    "Arriba un tiquet de suport",
    "Llega un ticket de soporte",
  ],
  ["Classify the ticket", "Classificar el tiquet", "Clasificar el ticket"],
  [
    "Triage by type of request",
    "Triatge segons el tipus de petició",
    "Triaje según el tipo de solicitud",
  ],
  [
    "Find similar past cases",
    "Trobar casos anteriors semblants",
    "Encontrar casos anteriores parecidos",
  ],
  [
    "Retrieval from previous cases and documentation",
    "Recuperació de casos anteriors i documentació",
    "Recuperación de casos anteriores y documentación",
  ],
  [
    "Draft a suggested answer",
    "Redactar una resposta suggerida",
    "Redactar una respuesta sugerida",
  ],
  [
    "Generated with Azure OpenAI",
    "Generada amb Azure OpenAI",
    "Generada con Azure OpenAI",
  ],
  [
    "An analyst reviews and edits it",
    "Un analista la revisa i l'edita",
    "Un analista la revisa y la edita",
  ],
  [
    "Every suggestion can be edited",
    "Cada suggeriment es pot editar",
    "Cada sugerencia se puede editar",
  ],
  [
    "Flow described in the team README.",
    "Flux descrit al README de l'equip.",
    "Flujo descrito en el README del equipo.",
  ],
  [
    "Every project, with the full technical case",
    "Tots els projectes, amb el cas tècnic complet",
    "Todos los proyectos, con el caso técnico completo",
  ],
  [
    "Started coding to find out how games are made.",
    "Vaig començar a programar per descobrir com es fan els videojocs.",
    "Empecé a programar para descubrir cómo se hacen los videojuegos.",
  ],
  ["Copy email", "Copia el correu", "Copiar email"],
  [
    "click to run (it opens your email)",
    "fes clic per executar-ho (obre el teu correu)",
    "haz clic para ejecutarlo (abre tu correo)",
  ],
  ["Experience", "Experiència", "Experiencia"],
  ["EXPERIENCE", "EXPERIÈNCIA", "EXPERIENCIA"],
  ["From the classroom", "De l'aula", "Del aula"],
  [
    "to a real codebase.",
    "a un projecte de veritat.",
    "a un proyecto de verdad.",
  ],
  [
    "My internship: management software for a gym, built by a team of two people.",
    "Les meves pràctiques: programari de gestió per a un gimnàs, fet per un equip de dues persones.",
    "Mis prácticas: software de gestión para un gimnasio, hecho por un equipo de dos personas.",
  ],
  ["Internship", "Pràctiques", "Prácticas"],
  [
    "Full stack developer",
    "Desenvolupador full stack",
    "Desarrollador full stack",
  ],
  ["Since", "Des de", "Desde"],
  ["October 2026", "Octubre de 2026", "Octubre de 2026"],
  ["Where", "On", "Dónde"],
  ["Team", "Equip", "Equipo"],
  ["2 people", "2 persones", "2 personas"],
  ["INTERN", "EN PRÀCTIQUES", "EN PRÁCTICAS"],
  ["What I did", "Què vaig fer", "Qué hice"],
  [
    "Full stack internship",
    "Pràctiques full stack en empresa",
    "Prácticas full stack en empresa",
  ],
  [
    "Built the mobile apps with React Native and Expo: bookings and session packs for clients, the agenda and clock-in with a location check for trainers, and arrivals for reception.",
    "Vaig fer les apps mòbils amb React Native i Expo: reserves i bons de sessions per als clients, l'agenda i el fitxatge amb comprovació d'ubicació per als entrenadors, i les arribades per a recepció.",
    "Hice las apps móviles con React Native y Expo: reservas y bonos de sesiones para los clientes, la agenda y el fichaje con comprobación de ubicación para los entrenadores, y las llegadas para recepción.",
  ],
  [
    "The staff web app and its server were a shared effort. My parts: the daily cash register, pending payments, stock, permission templates by role and support for several centres.",
    "L'app web del personal i el seu servidor els vam fer a mitges. Les meves parts: la caixa diària, els pagaments pendents, l'estoc, les plantilles de permisos per rol i el suport per a diversos centres.",
    "La web del personal y su servidor los hicimos a medias. Mis partes: la caja diaria, los pagos pendientes, el stock, las plantillas de permisos por rol y el soporte para varios centros.",
  ],
  [
    "Prepared the AWS integration: Cognito sign-in for the apps, agenda alerts through SNS and a secure connection to a shared RDS database. It is ready in code but not switched on yet.",
    "Vaig preparar la integració amb AWS: inici de sessió amb Cognito per a les apps, avisos de l'agenda amb SNS i una connexió segura a una base de dades RDS compartida. Està llesta al codi, però encara no s'ha activat.",
    "Preparé la integración con AWS: inicio de sesión con Cognito para las apps, avisos de la agenda con SNS y una conexión segura a una base de datos RDS compartida. Está lista en el código, pero todavía no se ha activado.",
  ],
  [
    "Wrote the script that moves clients, session packs, appointments and shifts from the gym's previous software. I also added encrypted backups, pre-deployment checks and automated tests.",
    "Vaig escriure l'script que passa clients, bons de sessions, cites i torns des del programa anterior del gimnàs. També vaig afegir còpies de seguretat xifrades, comprovacions prèvies al desplegament i proves automàtiques.",
    "Escribí el script que pasa clientes, bonos de sesiones, citas y turnos desde el programa anterior del gimnasio. También añadí copias de seguridad cifradas, comprobaciones previas al despliegue y pruebas automáticas.",
  ],
  [
    "Psst: the code is private and belongs to the company, so there is no public link.",
    "Psst: el codi és privat i és de l'empresa, així que no hi ha cap enllaç públic.",
    "Psst: el código es privado y es de la empresa, así que no hay enlace público.",
  ],
];

export const translations = {
  ca: Object.fromEntries(entries.map(([source, ca]) => [source, ca])),
  es: Object.fromEntries(entries.map(([source, , es]) => [source, es])),
  bn: {
    "Skip to content": "মূল লেখায় যান",
    "Back to top": "ওপরে যান",
    "Main navigation": "প্রধান নেভিগেশন",
    Menu: "মেনু",
    Projects: "প্রজেক্ট",
    "About me": "আমার সম্পর্কে",
    Contact: "যোগাযোগ",
    Language: "ভাষা",
    "Switch to light theme": "লাইট থিমে যান",
    "Switch to dark theme": "ডার্ক থিমে যান",
    "Full stack developer.": "ফুল স্ট্যাক ডেভেলপার।",
    "Full stack developer | CS student":
      "ফুল স্ট্যাক ডেভেলপার | কম্পিউটার সায়েন্সের ছাত্র",
    "Ideas that work.": "কাজের ধারণা।",
    "I'm a web development student in Barcelona. I like building interfaces with JavaScript and React, and poking around AI with small prototypes.":
      "আমি বার্সেলোনায় ওয়েব ডেভেলপমেন্ট পড়ছি। JavaScript আর React দিয়ে ইন্টারফেস বানাতে আমার ভালো লাগে, আর ছোট ছোট প্রোটোটাইপ দিয়ে AI নিয়ে নাড়াচাড়া করি।",
    "See what I've built": "আমি কী বানিয়েছি দেখুন",
    "Say hi by email": "ইমেইলে হ্যালো বলুন",
    "Project experience": "প্রজেক্টের অভিজ্ঞতা",
    "Team prototypes": "দলের প্রোটোটাইপ",
    "Security labs": "সাইবার নিরাপত্তার অনুশীলন",
    "Keep scrolling": "স্ক্রল করতে থাকুন",
    "PROJECTS AND EVIDENCE": "প্রজেক্ট ও কাজের প্রমাণ",
    "What I have built.": "আমি যা তৈরি করেছি।",
    "How it works.": "যেভাবে কাজ করে।",
    CYBERSECURITY: "সাইবার নিরাপত্তা",
    "Understand the risks.": "ঝুঁকিগুলো বুঝুন।",
    "Build with awareness.": "সচেতনভাবে তৈরি করি।",
    "ABOUT ME": "আমার সম্পর্কে",
    "Curious by nature.": "স্বভাবতই কৌতূহলী।",
    "Always figuring things out.": "সব সময় বোঝার চেষ্টা করি।",
    "Away from the screen: gym, running and hiking.":
      "স্ক্রিনের বাইরে: জিম, দৌড়ানো আর হাইকিং।",
    "And yes, I am a Death Note fan.": "আর হ্যাঁ, আমি Death Note-এর ভক্ত।",
    "I got into programming out of curiosity. I wanted to understand how the games I played were made. I already liked maths and building things, so code felt like a place where both could meet.":
      "কৌতূহল থেকেই প্রোগ্রামিং শুরু। আমি যে গেমগুলো খেলতাম, সেগুলো কীভাবে তৈরি হয় তা জানতে চাইতাম। গণিত আর কিছু তৈরি করা—দুটোই ভালো লাগত, তাই কোডে দুটোরই মিল খুঁজে পেলাম।",
    "What interests me most now is artificial intelligence and understanding difficult problems: breaking them down, experimenting and finding an answer that makes sense.":
      "এখন কৃত্রিম বুদ্ধিমত্তা আর কঠিন সমস্যা বোঝার বিষয়গুলো আমাকে সবচেয়ে বেশি টানে। সমস্যাকে ছোট ভাগে ভেঙে, পরীক্ষা করে, যুক্তিসংগত সমাধান খুঁজি।",
    "I see myself as curious and self-taught. Training has taught me to keep showing up even when results take time. Doing difficult things today makes me feel better and gives me hope that the effort will be worth it.":
      "আমি কৌতূহলী এবং নিজে নিজে শিখতে ভালোবাসি। অনুশীলন আমাকে শিখিয়েছে, ফল পেতে সময় লাগলেও নিয়মিত চেষ্টা চালিয়ে যেতে হয়। আজ কঠিন কাজগুলো করতে পারলে ভালো লাগে, আর মনে হয় পরিশ্রমটা একদিন কাজে দেবে।",
    "Project · Swiss AI Weeks 2026": "প্রজেক্ট · Swiss AI Weeks 2026",
    "Team project · Swiss AI Weeks 2026": "দলগত প্রজেক্ট · Swiss AI Weeks 2026",
    "Team project · FME Datathon 2026": "দলগত প্রজেক্ট · FME Datathon 2026",
    "Individual project · Research 2024–2025":
      "ব্যক্তিগত প্রজেক্ট · গবেষণা ২০২৪–২০২৫",
    "Frontend · React": "ফ্রন্টএন্ড · React",
    "AI Support Agent": "এআই সাপোর্ট এজেন্ট",
    Cangur: "Cangur",
    "Image Classifier": "ছবি শনাক্তকারী",
    "This portfolio": "এই পোর্টফোলিও",
    "A copilot that classifies support tickets and helps teams review suggested answers using reference documentation.":
      "একটি সহায়ক টুল, যা সাপোর্ট টিকিট শ্রেণিবদ্ধ করে এবং তথ্যসূত্রের নথি ব্যবহার করে প্রস্তাবিত উত্তর পর্যালোচনায় দলকে সাহায্য করে।",
    "An offline, locally powered AI maths tutor designed to guide students through problems step by step.":
      "ইন্টারনেট ছাড়া চলা স্থানীয় এআই গণিত-শিক্ষক, যা ধাপে ধাপে অঙ্ক সমাধানে শিক্ষার্থীদের পথ দেখায়।",
    "In-browser image classification with confidence scores that make the model's predictions easier to interpret.":
      "ব্রাউজারেই ছবি শ্রেণিবিন্যাস করে এবং মডেলের পূর্বাভাস বুঝতে সহায়তার জন্য আত্মবিশ্বাসের মাত্রা দেখায়।",
    "The site you are exploring: reusable components, persistent light and dark themes, four languages and accessible navigation.":
      "আপনি যে সাইটটি দেখছেন: পুনঃব্যবহারযোগ্য কম্পোনেন্ট, স্থায়ী লাইট ও ডার্ক থিম, চারটি ভাষা এবং সহজে ব্যবহারযোগ্য নেভিগেশন।",
    "Support teams need to classify requests and find relevant information before proposing a solution.":
      "সমাধান প্রস্তাবের আগে সাপোর্ট দলকে অনুরোধ শ্রেণিবদ্ধ করতে এবং প্রাসঙ্গিক তথ্য খুঁজে পেতে হয়।",
    "The prototype combines ticket triage, retrieval of previous cases and AI-assisted answers. Analysts can review and edit every suggestion.":
      "প্রোটোটাইপটি টিকিট বাছাই, আগের অনুরূপ ঘটনা খোঁজা এবং এআই-সহায়তায় উত্তর তৈরির কাজ একত্র করে। বিশ্লেষকেরা প্রতিটি প্রস্তাব পর্যালোচনা ও সম্পাদনা করতে পারেন।",
    "I took part in a three-person team for the Swiss Life challenge. The architecture described here belongs to the team project.":
      "Swiss Life চ্যালেঞ্জে তিনজনের একটি দলের অংশ হিসেবে কাজ করেছি। এখানে বর্ণিত স্থাপত্যটি দলগত প্রজেক্টের।",
    "According to the team README, the frontend uses React and TypeScript, while the backend uses FastAPI. Suggestions are generated with Azure OpenAI.":
      "দলের README অনুযায়ী, ফ্রন্টএন্ডে React ও TypeScript এবং ব্যাকএন্ডে FastAPI ব্যবহৃত হয়েছে। Azure OpenAI দিয়ে উত্তরের প্রস্তাব তৈরি হয়।",
    "A hackathon prototype with public source code and setup instructions. It is not presented as a production service.":
      "হ্যাকাথনের একটি প্রোটোটাইপ; সোর্স কোড ও সেটআপ নির্দেশনা উন্মুক্ত। এটিকে উৎপাদন-পর্যায়ের পরিষেবা হিসেবে দেখানো হচ্ছে না।",
    "Running the full project requires configuring the services listed in the repository. No public live demo is currently available.":
      "পুরো প্রজেক্ট চালাতে রিপোজিটরিতে উল্লেখিত পরিষেবাগুলো কনফিগার করতে হবে। বর্তমানে কোনো সর্বজনীন লাইভ ডেমো নেই।",
    "Provide guidance for solving maths problems without relying on an internet connection.":
      "ইন্টারনেট সংযোগের ওপর নির্ভর না করে গণিতের সমস্যা সমাধানে দিকনির্দেশনা দেওয়া।",
    "A tutor prototype built on Arduino UNO Q that provides hints to support students as they work through exercises.":
      "Arduino UNO Q-তে তৈরি শিক্ষক-প্রোটোটাইপ, যা অনুশীলন করার সময় শিক্ষার্থীদের সহায়ক ইঙ্গিত দেয়।",
    "I collaborated with Team Resolva on the prototype and helped prepare the presentation for the jury.":
      "প্রোটোটাইপে Team Resolva-র সঙ্গে কাজ করেছি এবং বিচারকমণ্ডলীর জন্য উপস্থাপনা তৈরিতে সাহায্য করেছি।",
    "The project explores running AI locally on physical hardware. The presentation documents the team's proposal.":
      "এই প্রজেক্টে বাস্তব হার্ডওয়্যারে স্থানীয়ভাবে এআই চালানোর সম্ভাবনা দেখা হয়েছে। উপস্থাপনায় দলের প্রস্তাবটি নথিবদ্ধ আছে।",
    "The prototype was presented to the FME Datathon 2026 jury. The team presentation is available below.":
      "প্রোটোটাইপটি FME Datathon 2026-এর বিচারকমণ্ডলীর সামনে উপস্থাপন করা হয়েছিল। নিচে দলের উপস্থাপনাটি পাওয়া যাবে।",
    "There is no web demo. The repository link previously provided is no longer accessible, so the presentation remains the available evidence.":
      "এটির কোনো ওয়েব ডেমো নেই। আগে দেওয়া রিপোজিটরির লিংকটি আর খোলা যাচ্ছে না, তাই উপস্থাপনাটিই বর্তমানে পাওয়া প্রমাণ।",
    "Show what a model predicts from an image and help users understand how confident it is in that answer.":
      "ছবি দেখে মডেল কী অনুমান করে তা দেখানো এবং সেই উত্তরে মডেল কতটা নিশ্চিত, তা ব্যবহারকারীকে বোঝানো।",
    "A browser application that classifies images and displays a confidence score for each prediction.":
      "ব্রাউজারে চলা অ্যাপ্লিকেশনটি ছবি শ্রেণিবদ্ধ করে এবং প্রতিটি পূর্বাভাসের জন্য আত্মবিশ্বাসের মাত্রা দেখায়।",
    "I built the application, tested it with different images and documented its limitations.":
      "অ্যাপ্লিকেশনটি তৈরি করেছি, বিভিন্ন ছবি দিয়ে পরীক্ষা করেছি এবং এর সীমাবদ্ধতা নথিবদ্ধ করেছি।",
    "I used TensorFlow.js and MobileNet to run classification in the browser, then added prediction confidence to the interface.":
      "ব্রাউজারে শ্রেণিবিন্যাস চালাতে TensorFlow.js ও MobileNet ব্যবহার করেছি, তারপর ইন্টারফেসে পূর্বাভাসের আত্মবিশ্বাসের মাত্রা যোগ করেছি।",
    "Testing exposed model failures and made its uncertainty visible to the user.":
      "পরীক্ষায় মডেলের ভুলগুলো ধরা পড়েছে এবং এর অনিশ্চয়তা ব্যবহারকারীর কাছে দৃশ্যমান হয়েছে।",
    "I do not publish accuracy figures without a reproducible evaluation. The source code and demo are not yet linked from this portfolio.":
      "পুনরায় করা যায় এমন মূল্যায়ন ছাড়া নির্ভুলতার পরিসংখ্যান দিই না। এই পোর্টফোলিওতে এখনো সোর্স কোড ও ডেমোর লিংক নেই।",
    "Present projects and evidence clearly, quickly and accessibly across mobile and desktop devices.":
      "মোবাইল ও ডেস্কটপ—দুই ধরনের ডিভাইসেই প্রজেক্ট ও তার প্রমাণ সহজে, দ্রুত এবং স্পষ্টভাবে তুলে ধরা।",
    "A React application with expandable technical case studies, direct contact links, light and dark themes and four languages.":
      "একটি React অ্যাপ্লিকেশন, যেখানে আছে বিস্তারযোগ্য প্রযুক্তিগত কেস স্টাডি, সরাসরি যোগাযোগের লিংক, লাইট ও ডার্ক থিম এবং চারটি ভাষা।",
    "This portfolio brings together my work and projects. The current interface is an interactive example of the behaviours described here.":
      "এই পোর্টফোলিওতে আমার কাজ ও প্রজেক্টগুলো একসঙ্গে তুলে ধরা হয়েছে। এখানে বর্ণিত সুবিধাগুলোর ইন্টারেক্টিভ উদাহরণও এই ইন্টারফেসে দেখা যায়।",
    "Content is separated from components, and animations respect reduced-motion preferences.":
      "কনটেন্ট কম্পোনেন্ট থেকে আলাদা রাখা হয়েছে, আর অ্যানিমেশনগুলো কম মুভমেন্টের পছন্দকে সম্মান করে।",
    "You can test the theme, the language switcher and keyboard navigation directly on this page.":
      "এই পেজেই থিম, ভাষা পরিবর্তন আর কীবোর্ড দিয়ে নেভিগেশন পরীক্ষা করে দেখতে পারেন।",
    "I do not claim performance metrics without measuring them.":
      "মাপা ছাড়া আমি পারফরম্যান্সের কোনো মেট্রিক দাবি করি না।",
    "Assess the security of FTP services in a lab environment.":
      "ল্যাব পরিবেশে FTP পরিষেবার নিরাপত্তা মূল্যায়ন করা।",
    "I used msfconsole, the Metasploit Framework console, to analyse the FTP service and study potential vulnerabilities.":
      "FTP পরিষেবা বিশ্লেষণ ও সম্ভাব্য দুর্বলতা যাচাই করতে Metasploit Framework-এর কনসোল msfconsole ব্যবহার করেছি।",
    "I documented recommendations for securing the service. The report is not published in this portfolio.":
      "পরিষেবাটি সুরক্ষিত করার সুপারিশ নথিবদ্ধ করেছি। প্রতিবেদনটি এই পোর্টফোলিওতে প্রকাশ করা হয়নি।",
    "Study the risks of SQL injection in a purpose-built training application.":
      "প্রশিক্ষণের জন্য তৈরি অ্যাপ্লিকেশনে SQL injection-এর ঝুঁকি পরীক্ষা করা।",
    "I analysed SQL injection vulnerabilities and their potential impact on database access in a training application.":
      "প্রশিক্ষণ অ্যাপ্লিকেশনে SQL injection-এর দুর্বলতা এবং ডেটাবেসে প্রবেশের ওপর এর সম্ভাব্য প্রভাব বিশ্লেষণ করেছি।",
    "I documented the lab findings and studied input validation as a protective measure.":
      "ল্যাবের পর্যবেক্ষণ নথিবদ্ধ করেছি এবং সুরক্ষার উপায় হিসেবে ইনপুট যাচাই নিয়ে কাজ করেছি।",
    "Interfaces and web application logic. React is used in the support project and throughout this portfolio.":
      "ইন্টারফেস ও ওয়েব অ্যাপ্লিকেশনের যুক্তি। সাপোর্ট প্রজেক্টে এবং এই পোর্টফোলিওজুড়ে React ব্যবহার করা হয়েছে।",
    "Tools used across AI prototypes, academic research and collaborative software projects.":
      "এআই প্রোটোটাইপ, শিক্ষামূলক গবেষণা এবং দলগত সফটওয়্যার প্রজেক্টে ব্যবহৃত টুল।",
    "Experience in FME Datathon and Swiss AI Weeks, including prototype testing and jury presentations.":
      "FME Datathon ও Swiss AI Weeks-এ অংশগ্রহণের অভিজ্ঞতা—প্রোটোটাইপ পরীক্ষা এবং বিচারকমণ্ডলীর সামনে উপস্থাপনাসহ।",
    "Sample ticket": "নমুনা সাপোর্ট টিকিট",
    "“I can’t sign in to my account.”":
      "“আমি আমার অ্যাকাউন্টে প্রবেশ করতে পারছি না।”",
    Triage: "টিকিট বাছাই",
    "Account access": "অ্যাকাউন্টে প্রবেশ",
    "The agent assigns the ticket to the right category.":
      "এজেন্ট টিকিটটিকে সঠিক বিভাগে রাখে।",
    "Find a match": "মিল খুঁজুন",
    "Related case found": "অনুরূপ ঘটনা পাওয়া গেছে",
    "A previous sign-in case gives the analyst a starting point.":
      "আগের সাইন-ইন সমস্যার একটি ঘটনা বিশ্লেষককে কাজ শুরু করার সূত্র দেয়।",
    "Review reply": "উত্তর পর্যালোচনা",
    "Draft ready for review": "খসড়া পর্যালোচনার জন্য প্রস্তুত",
    "The analyst checks and edits the suggested reply before sending it.":
      "উত্তর পাঠানোর আগে বিশ্লেষক প্রস্তাবটি যাচাই ও সম্পাদনা করেন।",
    "Offline maths exercise": "অফলাইন গণিতের অনুশীলন",
    "What is x if 2x + 3 = 11?": "2x + 3 = 11 হলে x-এর মান কত?",
    Start: "শুরু",
    "The tutor breaks the problem down one step at a time.":
      "শিক্ষকটি সমস্যাটি একবারে একটি ধাপে সমাধান করতে সাহায্য করে।",
    "Hint 1": "ইঙ্গিত ১",
    "Subtract 3 from both sides.": "সমীকরণের দুই পাশ থেকে ৩ বিয়োগ করুন।",
    "Hint 2": "ইঙ্গিত ২",
    "Divide both sides by 2. The tutor can guide this offline.":
      "দুই পাশকে ২ দিয়ে ভাগ করুন। অফলাইনেও শিক্ষকটি ধাপে ধাপে সাহায্য করতে পারে।",
    "Illustrative confidence scores": "আত্মবিশ্বাসের মাত্রার উদাহরণ",
    "How confident is the prediction?": "পূর্বাভাসটি সম্পর্কে মডেল কতটা নিশ্চিত?",
    "Clear photo": "পরিষ্কার ছবি",
    Cat: "বিড়াল",
    Dog: "কুকুর",
    "The model assigns a high score to one label.":
      "মডেল একটি শ্রেণিকে উচ্চ আত্মবিশ্বাসের মাত্রা দেয়।",
    "Blurry photo": "ঝাপসা ছবি",
    "Cat (uncertain)": "বিড়াল (অনিশ্চিত)",
    "Similar scores show why the top prediction needs checking.":
      "দুটি কাছাকাছি মান দেখায় কেন সবচেয়ে সম্ভাব্য পূর্বাভাসটিও যাচাই করা দরকার।",
    "Theme preview": "থিমের নমুনা",
    "One interface, two colour themes.": "একটি ইন্টারফেস, দুটি রঙের থিম।",
    Light: "লাইট",
    Dark: "ডার্ক",
    "Light theme": "লাইট থিম",
    "Dark theme": "ডার্ক থিম",
    "Dark green text on an ivory surface.":
      "হাতির দাঁতের রঙের পটভূমিতে গাঢ় সবুজ লেখা।",
    "Ivory text on a deep green surface.":
      "গাঢ় সবুজ পটভূমিতে হাতির দাঁতের রঙের লেখা।",
    "Transport security comparison": "ডেটা আদান-প্রদানের নিরাপত্তার তুলনা",
    "What does a file transfer expose?":
      "ফাইল পাঠানোর সময় কী তথ্য দেখা যেতে পারে?",
    "Plain FTP": "সাধারণ FTP",
    Unencrypted: "এনক্রিপশনবিহীন",
    "Readable credentials": "পড়া যায় এমন লগইন তথ্য",
    "Readable file": "পড়া যায় এমন ফাইল",
    "Someone who can observe the connection could read credentials and files.":
      "সংযোগ পর্যবেক্ষণ করতে পারলে কেউ লগইন তথ্য ও ফাইল পড়ে ফেলতে পারে।",
    "Encrypted in transit": "পাঠানোর সময় এনক্রিপ্ট করা",
    "Encrypted network traffic": "এনক্রিপ্ট করা নেটওয়ার্ক ট্রাফিক",
    "SFTP uses SSH to protect credentials and file contents in transit.":
      "পাঠানোর সময় লগইন তথ্য ও ফাইলের বিষয়বস্তু সুরক্ষিত রাখতে SFTP, SSH ব্যবহার করে।",
    "Defensive comparison": "নিরাপদ পদ্ধতির তুলনা",
    "A search box sends a value to the database.":
      "একটি সার্চ বক্স থেকে ডেটাবেসে মান পাঠানো হয়।",
    "Concatenated query": "ইনপুট জুড়ে তৈরি কোয়েরি",
    "Query and input mixed": "কোয়েরি ও ইনপুট একসঙ্গে মেশানো",
    "Query instructions + search value": "কোয়েরির নির্দেশনা + সার্চের মান",
    "Building query text from user input can change how the database interprets it.":
      "ব্যবহারকারীর ইনপুট জুড়ে কোয়েরি বানালে ডেটাবেস সেটিকে কীভাবে বুঝবে তা বদলে যেতে পারে।",
    "Parameterised query": "প্যারামিটারযুক্ত কোয়েরি",
    "Query and data separated": "কোয়েরি ও ডেটা আলাদা",
    "Query instructions": "কোয়েরির নির্দেশনা",
    "Search value": "সার্চের মান",
    "Bound parameters keep the search value separate from the query instructions.":
      "বাঁধা প্যারামিটার সার্চের মানকে কোয়েরির নির্দেশনা থেকে আলাদা রাখে।",
    "Frontend development": "ফ্রন্টএন্ড ডেভেলপমেন্ট",
    "Data and tools": "ডেটা ও টুল",
    Teamwork: "দলগত কাজ",
    "Local AI": "স্থানীয় এআই",
    Prototyping: "প্রোটোটাইপ তৈরি",
    "Responsive CSS": "সব পর্দায় মানানসই CSS",
    Accessibility: "সহজগম্যতা",
    "FTP service security with Metasploit Framework":
      "Metasploit Framework দিয়ে FTP পরিষেবার নিরাপত্তা",
    "SQL injection vulnerability analysis": "SQL injection দুর্বলতা বিশ্লেষণ",
    "Code and documentation": "কোড ও নথিপত্র",
    "View presentation (PDF)": "উপস্থাপনা দেখুন (PDF)",
    "Areas of work": "কাজের ক্ষেত্র",
    "Use the left and right arrow keys to browse projects.":
      "প্রজেক্ট দেখতে বাম ও ডান তীরচিহ্ন ব্যবহার করুন।",
    " Press Space to turn off automatic scrolling.":
      " স্বয়ংক্রিয় স্ক্রল বন্ধ করতে Space চাপুন।",
    " Press Space to turn on automatic scrolling.":
      " স্বয়ংক্রিয় স্ক্রল চালু করতে Space চাপুন।",
    [`You can email me at ${profile.email}, connect with me on LinkedIn or explore my work on GitHub.`]: `আমাকে ${profile.email} ঠিকানায় ইমেইল করতে পারেন, LinkedIn-এ যোগাযোগ করতে পারেন, অথবা GitHub-এ আমার কাজ দেখতে পারেন।`,
    "2x + 3 = 11": "2x + 3 = 11",
    "2x = 8": "2x = 8",
    "x = 4": "x = 4",
    SFTP: "SFTP",
    "Professional contact": "পেশাগত যোগাযোগ",
    "Labs from my studies, done in safe training setups alongside my web development.":
      "আমার পড়াশোনার ল্যাব, ওয়েব ডেভেলপমেন্টের পাশাপাশি নিরাপদ প্রশিক্ষণ পরিবেশে করা।",
    "Press Space": "Space চাপুন",
    "View my GitHub profile": "আমার GitHub প্রোফাইল দেখুন",
    SKILLS: "দক্ষতা",
    "Tools with": "প্রেক্ষাপটসহ",
    "context.": "প্রযুক্তি।",
    "PROFESSIONAL CONTACT": "যোগাযোগ",
    "Want to talk about my projects,": "আমার প্রজেক্ট নিয়ে কথা বলতে চান,",
    "my studies or something you're building? Write me.":
      "আমার পড়াশোনা বা আপনি যা বানাচ্ছেন তা নিয়ে? লিখুন আমাকে।",
    Preview: "প্রিভিউ",
    Source: "কোড",
    "display mode": "দেখার ধরন",
    "Copy snippet": "কোড কপি করুন",
    "Copied!": "কপি হয়েছে!",
    "Copy failed": "কপি করা যায়নি",
    "Snippet copied to clipboard": "কোড ক্লিপবোর্ডে কপি হয়েছে",
    "Could not copy snippet": "কোড কপি করা যায়নি",
    "Scrollable source code": "স্ক্রলযোগ্য সোর্স কোড",
    "Open full source": "সম্পূর্ণ সোর্স কোড দেখুন",
    "Excerpt from this portfolio": "এই পোর্টফোলিওর কোডের অংশ",
    "Illustrative example · original source not linked":
      "উদাহরণ · মূল সোর্স কোডের লিংক নেই",
    Technologies: "প্রযুক্তি",
    "My contribution": "আমার অবদান",
    "View the technical case": "প্রযুক্তিগত বিবরণ দেখুন",
    Problem: "সমস্যা",
    Solution: "সমাধান",
    Objective: "লক্ষ্য",
    "My work": "আমার কাজ",
    "Result and scope": "ফলাফল ও পরিধি",
    views: "দেখার ধরন",
    Overview: "সারসংক্ষেপ",
    Concept: "ধারণা",
    "Project cards": "প্রজেক্ট কার্ড",
    "Things I like": "যা আমার ভালো লাগে",
    Gym: "জিম",
    Running: "দৌড়ানো",
    Hiking: "হাইকিং",
    Maths: "গণিত",
    Videogames: "ভিডিও গেম",
    "Building things": "কিছু বানানো",
    "Death Note": "Death Note",
    Green: "সবুজ",
    "What got built, what I did and what the team did. Each case keeps them apart.":
      "কী তৈরি হয়েছে, আমি কী করেছি আর দল কী করেছে। প্রতিটি কেসে এগুলো আলাদা রাখা হয়েছে।",
    "Academic lab": "একাডেমিক ল্যাব",
    "Learning by building.": "বানাতে বানাতে শেখা।",
    "And testing.": "আর পরীক্ষা করা।",
    "Beyond code: the gym and the colour green.": "কোডের বাইরে: জিম আর সবুজ রঙ।",
    "Programming and computer science are my passion.":
      "প্রোগ্রামিং আর কম্পিউটার সায়েন্স আমার ভালোবাসা।",
    "While testing my classifier with different images, I saw that the model could be wrong. I added prediction confidence to the interface to make its answers easier to interpret.":
      "ভিন্ন ভিন্ন ছবি দিয়ে আমার ক্লাসিফায়ার পরীক্ষা করতে গিয়ে দেখলাম মডেলটি ভুল করতে পারে। তাই উত্তরগুলো বোঝা সহজ করতে ইন্টারফেসে পূর্বাভাসের কনফিডেন্স যোগ করেছি।",
    "I am interested in the connection between what an application does and what its users understand. I study web development in Barcelona and practise through frontend, AI and security projects.":
      "একটি অ্যাপ্লিকেশন কী করে আর ব্যবহারকারীরা কী বোঝে, এই দুইয়ের সম্পর্ক আমাকে টানে। আমি বার্সেলোনায় ওয়েব ডেভেলপমেন্ট পড়ি এবং ফ্রন্টএন্ড, AI ও নিরাপত্তার প্রজেক্টে অনুশীলন করি।",
    "At FME Datathon and Swiss AI Weeks, I worked with teams to turn an idea into a prototype and communicate its possibilities and limitations.":
      "FME Datathon ও Swiss AI Weeks-এ আমি দলের সঙ্গে একটি ধারণাকে প্রোটোটাইপে রূপ দিয়েছি এবং তার সম্ভাবনা ও সীমাবদ্ধতা তুলে ধরেছি।",
    "What you can test": "যা আপনি পরীক্ষা করতে পারেন",
    "You are viewing the demo": "আপনি এখন ডেমোটি দেখছেন",
    "Implementation and decisions": "বাস্তবায়ন ও সিদ্ধান্ত",
    "Verifiable result": "যাচাইযোগ্য ফলাফল",
    "Scope and limitations": "পরিধি ও সীমাবদ্ধতা",
    Collaboration: "সহযোগিতা",
    Documentation: "ডকুমেন্টেশন",
    Presentations: "উপস্থাপনা",
    "Input validation": "ইনপুট যাচাই",
    "Data security": "ডেটা নিরাপত্তা",
    "Featured project": "ফিচার্ড প্রজেক্ট",
    "Support tickets, sorted and answered, with a person reviewing every suggestion.":
      "সাপোর্ট টিকিট সাজানো ও উত্তর দেওয়া হয়, আর প্রতিটি পরামর্শ একজন মানুষ যাচাই করেন।",
    "How it works": "কীভাবে কাজ করে",
    "A support ticket arrives": "একটি সাপোর্ট টিকিট আসে",
    "Classify the ticket": "টিকিটটি শ্রেণিবদ্ধ করা",
    "Triage by type of request": "অনুরোধের ধরন অনুযায়ী বাছাই",
    "Find similar past cases": "আগের মতো কেস খুঁজে বের করা",
    "Retrieval from previous cases and documentation":
      "আগের কেস ও ডকুমেন্টেশন থেকে তথ্য খোঁজা",
    "Draft a suggested answer": "একটি প্রস্তাবিত উত্তর তৈরি করা",
    "Generated with Azure OpenAI": "Azure OpenAI দিয়ে তৈরি",
    "An analyst reviews and edits it": "একজন বিশ্লেষক সেটি যাচাই ও সম্পাদনা করেন",
    "Every suggestion can be edited": "প্রতিটি পরামর্শ সম্পাদনা করা যায়",
    "Flow described in the team README.": "দলের README-তে বর্ণিত প্রবাহ।",
    "Every project, with the full technical case":
      "সব প্রজেক্ট, পূর্ণ টেকনিক্যাল কেসসহ",
    "Started coding to find out how games are made.":
      "গেম কীভাবে বানানো হয় তা জানতে কোডিং শুরু করেছিলাম।",
    "Copy email": "ইমেইল কপি করুন",
    "In short": "সংক্ষেপে",
    "Me, in a few lines of code.": "কয়েক লাইনের কোডে আমি।",
    "A quick look at who I am. The details come right after.":
      "আমি কে, তার এক ঝলক। বিস্তারিত ঠিক এর পরেই।",
    "Web development": "ওয়েব ডেভেলপমেন্ট",
    Interfaces: "ইন্টারফেস",
    "AI prototypes": "AI প্রোটোটাইপ",
    "Image classifier with TensorFlow.js": "TensorFlow.js দিয়ে ইমেজ ক্লাসিফায়ার",
    "Wanted to know how games are made": "জানতে চেয়েছিলাম গেম কীভাবে বানানো হয়",
    "favourite colour: green (you may have noticed)":
      "প্রিয় রং: সবুজ (হয়তো আগেই খেয়াল করেছেন)",
    "click to run (it opens your email)": "চালাতে ক্লিক করুন (আপনার ইমেইল খুলবে)",
    "Team project · bitsxLaMarató 2026": "দলগত প্রজেক্ট · bitsxLaMarató 2026",
    "A clinical trial scheduler that proposes changes when something goes wrong and checks every proposal against the protocol before a person approves it.":
      "একটি ক্লিনিক্যাল ট্রায়াল শিডিউলার, যা কিছু ভুল হলে পরিবর্তনের প্রস্তাব দেয় এবং কোনো মানুষ অনুমোদন দেওয়ার আগে প্রতিটি প্রস্তাব প্রোটোকলের সঙ্গে মিলিয়ে দেখে।",
    Optimisation: "অপ্টিমাইজেশন",
    "A clinical trial has to fit many visits, tests and shared equipment into strict protocol windows. When a scanner breaks down or a participant cannot come, reorganising the schedule by hand is slow and error-prone.":
      "একটি ক্লিনিক্যাল ট্রায়ালে অনেক ভিজিট, পরীক্ষা আর ভাগ করা যন্ত্রপাতি প্রোটোকলের কড়া সময়সীমার মধ্যে মেলাতে হয়। কোনো স্ক্যানার নষ্ট হলে বা কোনো অংশগ্রহণকারী আসতে না পারলে হাতে সময়সূচি নতুন করে সাজানো ধীর এবং ভুলপ্রবণ।",
    "Hilván builds the schedule with a CP-SAT solver and, for each incident, proposes alternatives that show which appointments would move and how many extra days participants would have to come. The coordination team decides which one to apply.":
      "Hilván একটি CP-SAT সলভার দিয়ে সময়সূচি তৈরি করে এবং প্রতিটি অপ্রত্যাশিত ঘটনার জন্য বিকল্প প্রস্তাব দেয়, যেখানে দেখা যায় কোন অ্যাপয়েন্টমেন্ট সরবে আর অংশগ্রহণকারীদের কত দিন বেশি আসতে হবে। কোনটি প্রয়োগ হবে, তা ঠিক করে সমন্বয় দল।",
    "I wrote the coordinator tools: explaining why an appointment is where it is, suggesting what to relax when a test has no free slot, the participant's easy-read itinerary with calendar export, the data importer and the local web interface. I also compared Hilván with booking each test in the first free slot and worked on the demo app.":
      "আমি সমন্বয়ের টুলগুলো লিখেছি: কোনো অ্যাপয়েন্টমেন্ট কেন সেখানে আছে তার ব্যাখ্যা, কোনো পরীক্ষার ফাঁকা সময় না থাকলে কী শিথিল করা যায় তার পরামর্শ, ক্যালেন্ডারে এক্সপোর্টসহ অংশগ্রহণকারীর সহজপাঠ্য সূচি, ডেটা ইমপোর্টার এবং লোকাল ওয়েব ইন্টারফেস। এ ছাড়া প্রতিটি পরীক্ষা প্রথম ফাঁকা সময়ে বুক করার সঙ্গে Hilván-এর তুলনা করেছি এবং ডেমো অ্যাপে কাজ করেছি।",
    "Protocols are described as data, so a second study can share equipment with the first. A separate verifier, which does not reuse the solver's model, checks every proposal and blocks the ones that break a rule.":
      "প্রোটোকলগুলো ডেটা হিসেবে বর্ণনা করা হয়, তাই দ্বিতীয় একটি স্টাডি প্রথমটির সঙ্গে যন্ত্রপাতি ভাগ করতে পারে। একটি আলাদা ভেরিফায়ার, যা সলভারের মডেল ব্যবহার করে না, প্রতিটি প্রস্তাব যাচাই করে এবং কোনো নিয়ম ভাঙলে তা আটকে দেয়।",
    "According to the project README, on the two synthetic demo studies Hilván schedules the same 554 appointments for 14 participants as booking the first free slot, with 0 rule violations, 54 fewer hospital days (221 → 167) and 35.4 fewer hours of waiting between tests.":
      "প্রজেক্টের README অনুযায়ী, ডেমোর দুটি কৃত্রিম স্টাডিতে Hilván প্রথম ফাঁকা সময়ে বুক করার মতোই ১৪ জন অংশগ্রহণকারীর ৫৫৪টি অ্যাপয়েন্টমেন্ট নির্ধারণ করে, তবে ০টি নিয়মভঙ্গ, হাসপাতালে ৫৪ দিন কম (২২১ → ১৬৭) এবং পরীক্ষার মাঝে ৩৫.৪ ঘণ্টা কম অপেক্ষা নিয়ে।",
    "The data is synthetic and the demo runs locally. It is a hackathon prototype for the Hospital de Sant Pau challenge, not a system in use at a hospital.":
      "ডেটা কৃত্রিম এবং ডেমোটি লোকালি চলে। এটি Hospital de Sant Pau-এর চ্যালেঞ্জের জন্য একটি হ্যাকাথন প্রোটোটাইপ, কোনো হাসপাতালে ব্যবহৃত সিস্টেম নয়।",
    "Sample incident": "উদাহরণ ঘটনা",
    "“The PET scanner is out of service.”": "“PET স্ক্যানারটি অচল।”",
    "Move the least": "সবচেয়ে কম সরানো",
    "9 appointments change": "৯টি অ্যাপয়েন্টমেন্ট বদলায়",
    "Participants come 4 more days in total.":
      "মোট হিসেবে অংশগ্রহণকারীরা ৪ দিন বেশি আসেন।",
    "Fewer hospital days": "হাসপাতালে কম দিন",
    "51 appointments change": "৫১টি অ্যাপয়েন্টমেন্ট বদলায়",
    "Participants save 1 day of travelling to the hospital.":
      "অংশগ্রহণকারীদের হাসপাতালে যাওয়ার ১ দিন বাঁচে।",
    Approve: "অনুমোদন",
    "Coordination decides": "সমন্বয় দল সিদ্ধান্ত নেয়",
    "The verifier blocks proposals that break the protocol. A person chooses which one to apply.":
      "প্রোটোকল ভাঙে এমন প্রস্তাব ভেরিফায়ার আটকে দেয়। কোনটি প্রয়োগ হবে, তা একজন মানুষ বেছে নেন।",
    "Shortened excerpt from the team repository · code I wrote":
      "দলের রিপোজিটরি থেকে সংক্ষিপ্ত অংশ · কোডটি আমার লেখা",
    Experience: "অভিজ্ঞতা",
    EXPERIENCE: "অভিজ্ঞতা",
    "From the classroom": "ক্লাসরুম থেকে",
    "to a real codebase.": "আসল প্রজেক্টে।",
    "My internship: management software for a gym, built by a team of two people.":
      "আমার ইন্টার্নশিপ: একটি জিমের জন্য ম্যানেজমেন্ট সফটওয়্যার, দুজনের একটি দল মিলে তৈরি।",
    Internship: "ইন্টার্নশিপ",
    "Full stack developer": "ফুল স্ট্যাক ডেভেলপার",
    Since: "শুরু",
    "October 2026": "অক্টোবর ২০২৬",
    Where: "কোথায়",
    Team: "দল",
    "2 people": "২ জন",
    INTERN: "ইন্টার্ন",
    "What I did": "আমি যা করেছি",
    "Full stack internship": "ফুল স্ট্যাক ইন্টার্নশিপ",
    "Built the mobile apps with React Native and Expo: bookings and session packs for clients, the agenda and clock-in with a location check for trainers, and arrivals for reception.":
      "React Native ও Expo দিয়ে মোবাইল অ্যাপ বানিয়েছি: ক্লায়েন্টদের জন্য বুকিং ও সেশন প্যাক, ট্রেনারদের জন্য এজেন্ডা ও লোকেশন যাচাইসহ হাজিরা, আর রিসেপশনের জন্য আগমনের তালিকা।",
    "The staff web app and its server were a shared effort. My parts: the daily cash register, pending payments, stock, permission templates by role and support for several centres.":
      "স্টাফদের ওয়েব অ্যাপ আর তার সার্ভার আমরা দুজনে ভাগ করে বানিয়েছি। আমার অংশ: দৈনিক ক্যাশ রেজিস্টার, বকেয়া পেমেন্ট, স্টক, ভূমিকা অনুযায়ী অনুমতির টেমপ্লেট এবং একাধিক সেন্টারের সাপোর্ট।",
    "Prepared the AWS integration: Cognito sign-in for the apps, agenda alerts through SNS and a secure connection to a shared RDS database. It is ready in code but not switched on yet.":
      "AWS ইন্টিগ্রেশন প্রস্তুত করেছি: অ্যাপের জন্য Cognito দিয়ে সাইন-ইন, SNS দিয়ে এজেন্ডার নোটিফিকেশন এবং একটি শেয়ার করা RDS ডেটাবেসের সঙ্গে নিরাপদ সংযোগ। কোডে এটি তৈরি, তবে এখনও চালু করা হয়নি।",
    "Wrote the script that moves clients, session packs, appointments and shifts from the gym's previous software. I also added encrypted backups, pre-deployment checks and automated tests.":
      "জিমের আগের সফটওয়্যার থেকে ক্লায়েন্ট, সেশন প্যাক, অ্যাপয়েন্টমেন্ট আর শিফট নিয়ে আসার স্ক্রিপ্ট লিখেছি। এ ছাড়া এনক্রিপ্ট করা ব্যাকআপ, ডিপ্লয়ের আগের যাচাই এবং স্বয়ংক্রিয় টেস্ট যোগ করেছি।",
    "Psst: the code is private and belongs to the company, so there is no public link.":
      "শশশ: কোডটি প্রাইভেট এবং কোম্পানির, তাই কোনো পাবলিক লিংক নেই।",
  },
};
