import { profile } from "./data/portfolio";

// English is the source copy. Each entry is [English, Catalan, Spanish].
// Product names and technical terms without an entry remain unchanged.
const entries = [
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
    "Frontend development.",
    "Desenvolupament frontend.",
    "Desarrollo frontend.",
  ],
  ["Ideas that work.", "Idees que funcionen.", "Ideas que funcionan."],
  [
    "I am a web development student based in Barcelona. I build interfaces with JavaScript and React and explore AI through prototypes.",
    "Estudio desenvolupament web a Barcelona. Creo interfícies amb JavaScript i React i exploro la IA a través de prototips.",
    "Estudio desarrollo web en Barcelona. Creo interfaces con JavaScript y React y exploro la IA mediante prototipos.",
  ],
  [
    "View projects and code",
    "Veure projectes i codi",
    "Ver proyectos y código",
  ],
  ["Contact me by email", "Escriu-me un correu", "Escríbeme por email"],
  [
    "Project experience",
    "Experiència en projectes",
    "Experiencia en proyectos",
  ],
  ["Team prototypes", "Prototips en equip", "Prototipos en equipo"],
  ["Security labs", "Pràctiques de seguretat", "Prácticas de seguridad"],
  ["Scroll to explore", "Desplaça't per explorar", "Desliza para explorar"],
  ["PROJECTS AND EVIDENCE", "PROJECTES I EVIDÈNCIES", "PROYECTOS Y EVIDENCIAS"],
  ["Image Classifier", "Classificador d'imatges", "Clasificador de imágenes"],
  ["This portfolio", "Aquest portafolis", "Este portfolio"],
  ["What I have built.", "El que he creat.", "Lo que he creado."],
  ["How it works.", "Com funciona.", "Cómo funciona."],
  [
    "Context, contribution and technical decisions. Each case clearly separates individual work from team work.",
    "Context, contribució i decisions tècniques. Cada cas distingeix la feina individual de la feina en equip.",
    "Contexto, contribución y decisiones técnicas. Cada caso distingue el trabajo individual del trabajo en equipo.",
  ],
  ["CYBERSECURITY", "CIBERSEGURETAT", "CIBERSEGURIDAD"],
  ["Understand the risks.", "Entendre els riscos.", "Entender los riesgos."],
  ["Build with awareness.", "Crear amb criteri.", "Crear con criterio."],
  [
    "Academic labs completed in training environments as a complement to my web development studies.",
    "Pràctiques acadèmiques en entorns de formació que complementen els meus estudis de desenvolupament web.",
    "Prácticas académicas en entornos de formación que complementan mis estudios de desarrollo web.",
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
    "Get in touch to discuss my projects,",
    "Escriu-me per parlar dels meus projectes,",
    "Escríbeme para hablar de mis proyectos,",
  ],
  [
    "my studies or a professional opportunity.",
    "els meus estudis o una oportunitat professional.",
    "mis estudios o una oportunidad profesional.",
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
  [
    "Local portfolio chatbot",
    "Xatbot local del portafolis",
    "Chatbot local del portfolio",
  ],
  ["Get to know me.", "Coneix-me.", "Conóceme."],
  [
    "Jalal · local answers",
    "Jalal · respostes locals",
    "Jalal · respuestas locales",
  ],
  ["Close chatbot", "Tanca el xatbot", "Cerrar chatbot"],
  ["Conversation", "Conversa", "Conversación"],
  ["You", "Tu", "Tú"],
  ["Jalal · local chat", "Jalal · xat local", "Jalal · chat local"],
  ["Skills", "Habilitats", "Habilidades"],
  ["Your question", "La teva pregunta", "Tu pregunta"],
  [
    "What would you like to know?",
    "Què vols saber?",
    "¿Qué te gustaría saber?",
  ],
  ["Send question", "Envia la pregunta", "Enviar pregunta"],
  ["Ask me about myself", "Pregunta'm sobre mi", "Pregúntame sobre mí"],
  [
    "Hello! I am Jalal. Ask me about my projects, skills or what drives me. This chatbot uses prepared answers and never sends your questions to a server.",
    "Hola! Soc en Jalal. Pregunta'm pels meus projectes, habilitats o motivacions. Aquest xatbot fa servir respostes preparades i no envia les teves preguntes a cap servidor.",
    "¡Hola! Soy Jalal. Pregúntame por mis proyectos, habilidades o motivaciones. Este chatbot usa respuestas preparadas y no envía tus preguntas a ningún servidor.",
  ],
  ["Contact me", "Contacta amb mi", "Contacta conmigo"],
  ["View my projects", "Veure els meus projectes", "Ver mis proyectos"],
  ["View the FTP lab", "Veure la pràctica d'FTP", "Ver la práctica de FTP"],
  [
    "View the web security lab",
    "Veure la pràctica de seguretat web",
    "Ver la práctica de seguridad web",
  ],
  ["View Cangur", "Veure Cangur", "Ver Cangur"],
  ["View Image Classifier", "Veure Image Classifier", "Ver Image Classifier"],
  [
    "View my security labs",
    "Veure les pràctiques de seguretat",
    "Ver las prácticas de seguridad",
  ],
  [
    "Explore projects and evidence",
    "Explorar projectes i evidències",
    "Explorar proyectos y evidencias",
  ],
  [
    "View skills in context",
    "Veure les habilitats en context",
    "Ver las habilidades en contexto",
  ],
  ["Read about me", "Llegir sobre mi", "Leer sobre mí"],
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
    "The site you are exploring: reusable components, persistent themes, accessible navigation and a local chatbot with no external API.",
    "El lloc que estàs explorant: components reutilitzables, temes persistents, navegació accessible i un xatbot local sense API externa.",
    "La web que estás explorando: componentes reutilizables, temas persistentes, navegación accesible y un chatbot local sin API externa.",
  ],
  [
    "Present projects and evidence clearly, quickly and accessibly across mobile and desktop devices.",
    "Presentar projectes i evidències de manera clara, ràpida i accessible en mòbils i ordinadors.",
    "Presentar proyectos y evidencias de forma clara, rápida y accesible en móviles y ordenadores.",
  ],
  [
    "A React application with expandable technical case studies, direct contact links, light and dark themes, and local answers about my profile.",
    "Una aplicació React amb casos tècnics desplegables, enllaços de contacte directes, temes clar i fosc i respostes locals sobre el meu perfil.",
    "Una aplicación React con casos técnicos desplegables, enlaces de contacto directos, temas claro y oscuro y respuestas locales sobre mi perfil.",
  ],
  [
    "This portfolio brings together my work and projects. The current interface is an interactive example of the behaviours described here.",
    "Aquest portafolis reuneix la meva feina i els meus projectes. La interfície actual és un exemple interactiu dels comportaments descrits aquí.",
    "Este portfolio reúne mi trabajo y mis proyectos. La interfaz actual es un ejemplo interactivo de los comportamientos descritos aquí.",
  ],
  [
    "Content is separated from components. Animations respect reduced-motion preferences, while the chatbot works without external requests and includes tests for its rules.",
    "El contingut està separat dels components. Les animacions respecten la preferència de moviment reduït i el xatbot funciona sense peticions externes, amb proves per a les seves regles.",
    "El contenido está separado de los componentes. Las animaciones respetan la preferencia de movimiento reducido y el chatbot funciona sin peticiones externas, con pruebas para sus reglas.",
  ],
  [
    "You can test the theme, suggested questions, Escape-key behaviour and keyboard navigation directly on this page.",
    "Pots provar el tema, les preguntes suggerides, la tecla Escape i la navegació amb teclat directament en aquesta pàgina.",
    "Puedes probar el tema, las preguntas sugeridas, la tecla Escape y la navegación con teclado directamente en esta página.",
  ],
  [
    "The chatbot uses prepared answers rather than generative AI. I do not claim performance metrics without measuring them.",
    "El xatbot fa servir respostes preparades en lloc d'IA generativa. No afirmo mètriques de rendiment sense mesurar-les.",
    "El chatbot usa respuestas preparadas en lugar de IA generativa. No afirmo métricas de rendimiento sin medirlas.",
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
  // Chat answers. The rules stay local; only presentation changes with language.
  [
    "I am a web development student. The experience shown in my portfolio comes from academic projects and team prototypes. I do not claim a specific number of years of professional experience.",
    "Estudio desenvolupament web. L'experiència que mostro prové de projectes acadèmics i prototips en equip. No afirmo tenir un nombre concret d'anys d'experiència professional.",
    "Estudio desarrollo web. La experiencia que muestro proviene de proyectos académicos y prototipos en equipo. No afirmo tener un número concreto de años de experiencia profesional.",
  ],
  [
    "Those professional details are not currently published in my portfolio. You can contact me to ask about my availability, CV or internship project.",
    "Aquests detalls professionals encara no estan publicats al portafolis. Pots escriure'm per preguntar per la meva disponibilitat, el CV o el projecte de pràctiques.",
    "Esos detalles profesionales aún no están publicados en el portfolio. Puedes escribirme para preguntar por mi disponibilidad, el CV o el proyecto de prácticas.",
  ],
  [
    "I studied FTP service security using msfconsole, the Metasploit Framework console. I analysed potential vulnerabilities in a lab environment and documented recommendations for securing the service.",
    "Vaig estudiar la seguretat de serveis FTP amb msfconsole, la consola de Metasploit Framework. Vaig analitzar possibles vulnerabilitats en un entorn de pràctiques i documentar recomanacions per protegir el servei.",
    "Estudié la seguridad de servicios FTP con msfconsole, la consola de Metasploit Framework. Analicé posibles vulnerabilidades en un entorno de prácticas y documenté recomendaciones para proteger el servicio.",
  ],
  [
    "I analysed SQL injection vulnerabilities in a training application and their potential impact on database access. I documented the findings and studied input validation as a protective measure.",
    "Vaig analitzar vulnerabilitats d'injecció SQL en una aplicació de pràctiques i el seu possible impacte en l'accés a la base de dades. Vaig documentar els resultats i estudiar la validació d'entrades com a protecció.",
    "Analicé vulnerabilidades de inyección SQL en una aplicación de prácticas y su posible impacto en el acceso a la base de datos. Documenté los resultados y estudié la validación de entradas como protección.",
  ],
  [
    "I collaborated with Team Resolva on Cangur, a locally powered AI maths tutor prototype built on Arduino UNO Q, and helped prepare the jury presentation. The team presentation is available, but there is no web demo.",
    "Vaig col·laborar amb l'equip Resolva a Cangur, un prototip de tutor de matemàtiques amb IA local creat amb Arduino UNO Q, i vaig ajudar a preparar la presentació per al jurat. Hi ha una presentació, però no una demo web.",
    "Colaboré con el equipo Resolva en Cangur, un prototipo de tutor de matemáticas con IA local creado con Arduino UNO Q, y ayudé a preparar la presentación para el jurado. Hay una presentación, pero no una demo web.",
  ],
  [
    "I took part in a three-person team that built AI Support Agent. The prototype helps classify support requests and review answers using documentation. The team repository describes a React and TypeScript frontend with a FastAPI backend. My detailed technical contribution is not yet published.",
    "Vaig formar part de l'equip de tres persones que va crear AI Support Agent. El prototip classifica peticions de suport i ajuda a revisar respostes amb documentació. El repositori descriu un frontend React i TypeScript i un backend FastAPI. La meva contribució tècnica detallada encara no està publicada.",
    "Formé parte del equipo de tres personas que creó AI Support Agent. El prototipo clasifica solicitudes de soporte y ayuda a revisar respuestas con documentación. El repositorio describe un frontend React y TypeScript y un backend FastAPI. Mi contribución técnica detallada aún no está publicada.",
  ],
  [
    "I built an in-browser image classifier with JavaScript, TensorFlow.js and MobileNet. I tested different images and added prediction confidence to make the results easier to interpret. Its demo and source code are not yet linked here.",
    "Vaig crear un classificador d'imatges al navegador amb JavaScript, TensorFlow.js i MobileNet. Vaig provar imatges diferents i afegir la confiança de la predicció per facilitar-ne la interpretació. La demo i el codi encara no estan enllaçats aquí.",
    "Creé un clasificador de imágenes en el navegador con JavaScript, TensorFlow.js y MobileNet. Probé distintas imágenes y añadí la confianza de la predicción para facilitar su interpretación. La demo y el código aún no están enlazados aquí.",
  ],
  [
    "My cybersecurity labs include SQL injection vulnerability analysis and FTP service security using Metasploit Framework and msfconsole.",
    "Les meves pràctiques de ciberseguretat inclouen l'anàlisi de vulnerabilitats d'injecció SQL i la seguretat de serveis FTP amb Metasploit Framework i msfconsole.",
    "Mis prácticas de ciberseguridad incluyen el análisis de vulnerabilidades de inyección SQL y la seguridad de servicios FTP con Metasploit Framework y msfconsole.",
  ],
  [
    "I am 19 years old and was born in 2007.",
    "Tinc 19 anys i vaig néixer el 2007.",
    "Tengo 19 años y nací en 2007.",
  ],
  [
    "My favourite colour is green, which is why it plays such a prominent role in my portfolio.",
    "El meu color preferit és el verd; per això té tant protagonisme al portafolis.",
    "Mi color favorito es el verde; por eso tiene tanto protagonismo en el portfolio.",
  ],
  [
    "I enjoy going to the gym. I also love programming and exploring computer science—it is my passion.",
    "M'agrada anar al gimnàs. També m'encanta programar i explorar la informàtica: és la meva passió.",
    "Me gusta ir al gimnasio. También me encanta programar y explorar la informática: es mi pasión.",
  ],
  [
    "Programming and computer science are my passion. I enjoy experimenting and finding out how my projects behave through real examples.",
    "La programació i la informàtica són la meva passió. M'agrada experimentar i veure com es comporten els meus projectes amb exemples reals.",
    "La programación y la informática son mi pasión. Me gusta experimentar y ver cómo se comportan mis proyectos con ejemplos reales.",
  ],
  [
    `You can email me at ${profile.email}, connect with me on LinkedIn or explore my work on GitHub.`,
    `Em pots escriure a ${profile.email}, contactar amb mi a LinkedIn o veure la meva feina a GitHub.`,
    `Puedes escribirme a ${profile.email}, contactar conmigo en LinkedIn o ver mi trabajo en GitHub.`,
  ],
  [
    "My projects include AI Support Agent, Cangur, Image Classifier and this React portfolio. I also have academic cybersecurity labs. Each case clearly states the available evidence and its limitations.",
    "Els meus projectes inclouen AI Support Agent, Cangur, Image Classifier i aquest portafolis React. També tinc pràctiques acadèmiques de ciberseguretat. Cada cas indica les evidències disponibles i les limitacions.",
    "Mis proyectos incluyen AI Support Agent, Cangur, Image Classifier y este portfolio React. También tengo prácticas académicas de ciberseguridad. Cada caso indica las evidencias disponibles y las limitaciones.",
  ],
  [
    "I use HTML, CSS, JavaScript, TypeScript, React, Git, Python, SQL and AI tools. The portfolio shows which technologies belong to each project; not all of them represent professional experience.",
    "Faig servir HTML, CSS, JavaScript, TypeScript, React, Git, Python, SQL i eines d'IA. El portafolis mostra les tecnologies de cada projecte; no totes representen experiència professional.",
    "Uso HTML, CSS, JavaScript, TypeScript, React, Git, Python, SQL y herramientas de IA. El portfolio muestra las tecnologías de cada proyecto; no todas representan experiencia profesional.",
  ],
  [
    "I am Jalal Hazi Miah, a web development student based in Barcelona. I am interested in frontend development and AI prototypes. Through my projects, I test ideas, observe their limitations and find clearer ways to explain them in the interface.",
    "Soc en Jalal Hazi Miah i estudio desenvolupament web a Barcelona. M'interessen el frontend i els prototips d'IA. En els meus projectes provo idees, n'observo les limitacions i busco maneres més clares d'explicar-les a la interfície.",
    "Soy Jalal Hazi Miah y estudio desarrollo web en Barcelona. Me interesan el frontend y los prototipos de IA. En mis proyectos pruebo ideas, observo sus limitaciones y busco maneras más claras de explicarlas en la interfaz.",
  ],
  [
    "Hello! Ask me about my projects, skills, education or contact details. This chatbot uses prepared answers rather than generative AI.",
    "Hola! Pregunta'm pels meus projectes, habilitats, estudis o contacte. Aquest xatbot fa servir respostes preparades.",
    "¡Hola! Pregúntame por mis proyectos, habilidades, estudios o contacto. Este chatbot usa respuestas preparadas.",
  ],
  [
    "Thanks for visiting my portfolio! Feel free to contact me if you would like to learn more about my work.",
    "Gràcies per visitar el meu portafolis! Si vols saber més sobre la meva feina, escriu-me.",
    "¡Gracias por visitar mi portfolio! Si quieres saber más sobre mi trabajo, escríbeme.",
  ],
  [
    "Type a question or choose one of the suggestions.",
    "Escriu una pregunta o tria un suggeriment.",
    "Escribe una pregunta o elige una sugerencia.",
  ],
  [
    "I do not have a prepared answer for that question. I can talk about my projects, skills and education. For anything else, you can contact me directly.",
    "No tinc una resposta preparada per a aquesta pregunta. Puc parlar dels meus projectes, habilitats i estudis. Per a qualsevol altra cosa, contacta amb mi.",
    "No tengo una respuesta preparada para esa pregunta. Puedo hablar de mis proyectos, habilidades y estudios. Para cualquier otra cosa, contacta conmigo.",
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
    "Frontend development.": "ফ্রন্টএন্ড ডেভেলপমেন্ট।",
    "Ideas that work.": "কাজের ধারণা।",
    "I am a web development student based in Barcelona. I build interfaces with JavaScript and React and explore AI through prototypes.":
      "আমি বার্সেলোনায় ওয়েব ডেভেলপমেন্টের শিক্ষার্থী। JavaScript ও React দিয়ে ইন্টারফেস তৈরি করি এবং প্রোটোটাইপের মাধ্যমে AI নিয়ে কাজ করি।",
    "View projects and code": "প্রজেক্ট ও কোড দেখুন",
    "Contact me by email": "ইমেইলে যোগাযোগ করুন",
    "Project experience": "প্রজেক্টের অভিজ্ঞতা",
    "Team prototypes": "দলের প্রোটোটাইপ",
    "Security labs": "সাইবার নিরাপত্তার অনুশীলন",
    "Scroll to explore": "আরও দেখতে স্ক্রল করুন",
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
    "The site you are exploring: reusable components, persistent themes, accessible navigation and a local chatbot with no external API.":
      "আপনি যে সাইটটি দেখছেন: পুনর্ব্যবহারযোগ্য কম্পোনেন্ট, মনে রাখা থিম, সহজগম্য নেভিগেশন এবং বাইরের API ছাড়া স্থানীয় চ্যাটবট।",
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
    "A React application with expandable technical case studies, direct contact links, light and dark themes, and local answers about my profile.":
      "React-এ তৈরি অ্যাপ্লিকেশনটিতে বিস্তারিত প্রযুক্তিগত কেস স্টাডি, সরাসরি যোগাযোগের লিংক, লাইট ও ডার্ক থিম এবং আমার পরিচয় সম্পর্কে স্থানীয় উত্তর রয়েছে।",
    "This portfolio brings together my work and projects. The current interface is an interactive example of the behaviours described here.":
      "এই পোর্টফোলিওতে আমার কাজ ও প্রজেক্টগুলো একসঙ্গে তুলে ধরা হয়েছে। এখানে বর্ণিত সুবিধাগুলোর ইন্টারেক্টিভ উদাহরণও এই ইন্টারফেসে দেখা যায়।",
    "Content is separated from components. Animations respect reduced-motion preferences, while the chatbot works without external requests and includes tests for its rules.":
      "কনটেন্ট ও কম্পোনেন্ট আলাদা রাখা হয়েছে। অ্যানিমেশন কমানোর পছন্দকে সম্মান করা হয়। চ্যাটবট বাইরের সার্ভারে অনুরোধ না পাঠিয়ে চলে এবং এর নিয়মগুলোর পরীক্ষা আছে।",
    "You can test the theme, suggested questions, Escape-key behaviour and keyboard navigation directly on this page.":
      "এই পেজেই থিম, প্রস্তাবিত প্রশ্ন, Escape কী-এর আচরণ এবং কিবোর্ড নেভিগেশন পরীক্ষা করে দেখতে পারেন।",
    "The chatbot uses prepared answers rather than generative AI. I do not claim performance metrics without measuring them.":
      "চ্যাটবটটি জেনারেটিভ এআইয়ের বদলে আগে থেকে তৈরি উত্তর ব্যবহার করে। মাপা হয়নি এমন পারফরম্যান্সের পরিসংখ্যান আমি দাবি করি না।",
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
    "I am a web development student. The experience shown in my portfolio comes from academic projects and team prototypes. I do not claim a specific number of years of professional experience.":
      "আমি ওয়েব ডেভেলপমেন্টের শিক্ষার্থী। পোর্টফোলিওতে দেখানো অভিজ্ঞতা শিক্ষামূলক প্রজেক্ট ও দলগত প্রোটোটাইপ থেকে এসেছে। পেশাগত অভিজ্ঞতার নির্দিষ্ট বছর দাবি করি না।",
    "Those professional details are not currently published in my portfolio. You can contact me to ask about my availability, CV or internship project.":
      "আমার পেশাগত এই তথ্যগুলো এখনো পোর্টফোলিওতে প্রকাশ করিনি। আমার কাজের সুযোগ, সিভি বা ইন্টার্নশিপের প্রজেক্ট সম্পর্কে জানতে যোগাযোগ করতে পারেন।",
    "I studied FTP service security using msfconsole, the Metasploit Framework console. I analysed potential vulnerabilities in a lab environment and documented recommendations for securing the service.":
      "Metasploit Framework-এর কনসোল msfconsole ব্যবহার করে FTP পরিষেবার নিরাপত্তা নিয়ে কাজ করেছি। ল্যাব পরিবেশে সম্ভাব্য দুর্বলতা বিশ্লেষণ করে পরিষেবাটি সুরক্ষিত করার সুপারিশ নথিবদ্ধ করেছি।",
    "I analysed SQL injection vulnerabilities in a training application and their potential impact on database access. I documented the findings and studied input validation as a protective measure.":
      "প্রশিক্ষণ অ্যাপ্লিকেশনে SQL injection-এর দুর্বলতা ও ডেটাবেসে প্রবেশের ওপর এর সম্ভাব্য প্রভাব বিশ্লেষণ করেছি। পর্যবেক্ষণগুলো নথিবদ্ধ করেছি এবং সুরক্ষার উপায় হিসেবে ইনপুট যাচাই নিয়ে কাজ করেছি।",
    "I collaborated with Team Resolva on Cangur, a locally powered AI maths tutor prototype built on Arduino UNO Q, and helped prepare the jury presentation. The team presentation is available, but there is no web demo.":
      "Arduino UNO Q-তে তৈরি স্থানীয় এআই গণিত-শিক্ষক প্রোটোটাইপ Cangur-এ Team Resolva-র সঙ্গে কাজ করেছি এবং বিচারকমণ্ডলীর উপস্থাপনা তৈরিতে সাহায্য করেছি। দলের উপস্থাপনাটি আছে, তবে ওয়েব ডেমো নেই।",
    "I took part in a three-person team that built AI Support Agent. The prototype helps classify support requests and review answers using documentation. The team repository describes a React and TypeScript frontend with a FastAPI backend. My detailed technical contribution is not yet published.":
      "AI Support Agent তৈরি করা তিনজনের দলের একজন ছিলাম। প্রোটোটাইপটি সাপোর্ট অনুরোধ শ্রেণিবদ্ধ করে এবং নথির সাহায্যে উত্তর পর্যালোচনা করতে সাহায্য করে। দলের রিপোজিটরিতে React ও TypeScript ফ্রন্টএন্ড এবং FastAPI ব্যাকএন্ডের কথা আছে। আমার বিস্তারিত প্রযুক্তিগত অবদান এখনো প্রকাশ করা হয়নি।",
    "I built an in-browser image classifier with JavaScript, TensorFlow.js and MobileNet. I tested different images and added prediction confidence to make the results easier to interpret. Its demo and source code are not yet linked here.":
      "JavaScript, TensorFlow.js ও MobileNet দিয়ে ব্রাউজারভিত্তিক ছবি শনাক্তকরণ অ্যাপ তৈরি করেছি। বিভিন্ন ছবি দিয়ে পরীক্ষা করে ফল বোঝা সহজ করতে পূর্বাভাসের আত্মবিশ্বাসের মাত্রা যোগ করেছি। এর ডেমো ও সোর্স কোডের লিংক এখানে এখনো নেই।",
    "My cybersecurity labs include SQL injection vulnerability analysis and FTP service security using Metasploit Framework and msfconsole.":
      "আমার সাইবার নিরাপত্তার ল্যাবে SQL injection দুর্বলতা বিশ্লেষণ এবং Metasploit Framework ও msfconsole দিয়ে FTP পরিষেবার নিরাপত্তা পরীক্ষা রয়েছে।",
    "I am 19 years old and was born in 2007.":
      "আমার বয়স ১৯ বছর; আমার জন্ম ২০০৭ সালে।",
    "My favourite colour is green, which is why it plays such a prominent role in my portfolio.":
      "সবুজ আমার প্রিয় রং—তাই পোর্টফোলিওতেও এই রংটি বেশি ব্যবহার করেছি।",
    "I enjoy going to the gym. I also love programming and exploring computer science—it is my passion.":
      "আমি জিমে যেতে পছন্দ করি। প্রোগ্রামিং ও কম্পিউটার বিজ্ঞান নিয়েও জানতে ভালোবাসি—এটাই আমার passion।",
    "Programming and computer science are my passion. I enjoy experimenting and finding out how my projects behave through real examples.":
      "প্রোগ্রামিং ও কম্পিউটার বিজ্ঞানই আমার passion। পরীক্ষা-নিরীক্ষা করে বাস্তব উদাহরণে আমার প্রজেক্টগুলো কীভাবে কাজ করে তা দেখতে ভালো লাগে।",
    [`You can email me at ${profile.email}, connect with me on LinkedIn or explore my work on GitHub.`]: `আমাকে ${profile.email} ঠিকানায় ইমেইল করতে পারেন, LinkedIn-এ যোগাযোগ করতে পারেন, অথবা GitHub-এ আমার কাজ দেখতে পারেন।`,
    "My projects include AI Support Agent, Cangur, Image Classifier and this React portfolio. I also have academic cybersecurity labs. Each case clearly states the available evidence and its limitations.":
      "আমার প্রজেক্টের মধ্যে আছে AI Support Agent, Cangur, Image Classifier এবং এই React পোর্টফোলিও। শিক্ষামূলক সাইবার নিরাপত্তার ল্যাবও করেছি। প্রতিটি কেসে কী প্রমাণ আছে এবং তার সীমাবদ্ধতা স্পষ্ট করে বলা হয়েছে।",
    "I use HTML, CSS, JavaScript, TypeScript, React, Git, Python, SQL and AI tools. The portfolio shows which technologies belong to each project; not all of them represent professional experience.":
      "আমি HTML, CSS, JavaScript, TypeScript, React, Git, Python, SQL ও এআই টুল ব্যবহার করি। কোন প্রজেক্টে কোন প্রযুক্তি ব্যবহার হয়েছে তা পোর্টফোলিওতে দেখানো আছে; এগুলো সব পেশাগত অভিজ্ঞতার অংশ নয়।",
    "I am Jalal Hazi Miah, a web development student based in Barcelona. I am interested in frontend development and AI prototypes. Through my projects, I test ideas, observe their limitations and find clearer ways to explain them in the interface.":
      "আমি জালাল হাজি মিয়া, বার্সেলোনায় বসবাসরত ওয়েব ডেভেলপমেন্টের শিক্ষার্থী। ফ্রন্টএন্ড ডেভেলপমেন্ট ও এআই প্রোটোটাইপে আমার আগ্রহ। প্রজেক্টে ধারণা পরীক্ষা করি, সীমাবদ্ধতা দেখি এবং ইন্টারফেসে সেগুলো আরও পরিষ্কারভাবে বোঝানোর উপায় খুঁজি।",
    "Hello! Ask me about my projects, skills, education or contact details. This chatbot uses prepared answers rather than generative AI.":
      "হ্যালো! আমার প্রজেক্ট, দক্ষতা, পড়াশোনা বা যোগাযোগের তথ্য সম্পর্কে জিজ্ঞাসা করুন। এই চ্যাটবট জেনারেটিভ এআই নয়, আগে থেকে তৈরি উত্তর ব্যবহার করে।",
    "Thanks for visiting my portfolio! Feel free to contact me if you would like to learn more about my work.":
      "আমার পোর্টফোলিও দেখার জন্য ধন্যবাদ! আমার কাজ সম্পর্কে আরও জানতে চাইলে নির্দ্বিধায় যোগাযোগ করুন।",
    "Type a question or choose one of the suggestions.":
      "একটি প্রশ্ন লিখুন অথবা প্রস্তাবিত প্রশ্ন থেকে বেছে নিন।",
    "I do not have a prepared answer for that question. I can talk about my projects, skills and education. For anything else, you can contact me directly.":
      "এই প্রশ্নের জন্য আমার তৈরি করা উত্তর নেই। আমার প্রজেক্ট, দক্ষতা ও পড়াশোনা সম্পর্কে বলতে পারি। অন্য কোনো বিষয়ে জানতে সরাসরি যোগাযোগ করুন।",
    "2x + 3 = 11": "2x + 3 = 11",
    "2x = 8": "2x = 8",
    "x = 4": "x = 4",
    SFTP: "SFTP",
    Skills: "দক্ষতা",
    "Professional contact": "পেশাগত যোগাযোগ",
    "Academic labs completed in training environments as a complement to my web development studies.":
      "ওয়েব ডেভেলপমেন্ট পড়াশোনার পাশাপাশি প্রশিক্ষণ পরিবেশে করা শিক্ষামূলক ল্যাব।",
    "Press Space": "Space চাপুন",
    "View my GitHub profile": "আমার GitHub প্রোফাইল দেখুন",
    SKILLS: "দক্ষতা",
    "Tools with": "প্রেক্ষাপটসহ",
    "context.": "প্রযুক্তি।",
    "PROFESSIONAL CONTACT": "যোগাযোগ",
    "Get in touch to discuss my projects,":
      "আমার প্রজেক্ট নিয়ে কথা বলতে যোগাযোগ করুন,",
    "my studies or a professional opportunity.":
      "আমার পড়াশোনা বা কাজের সুযোগ সম্পর্কেও।",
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
    "Get to know me.": "আমার সম্পর্কে জানুন।",
  },
};
