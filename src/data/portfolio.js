// Verifiable content. Add personal technical contributions only after they are confirmed.
export const profile = {
  name: "Jalal Hazi Miah",
  email: "jalailsahakter@gmail.com",
  github: "https://github.com/jalaisitu",
  linkedin: "https://www.linkedin.com/in/jalal-hazi-miah-619590335/",
};

export const projects = [
  {
    id: "support",
    name: "AI Support Agent",
    kind: "Team project · Swiss AI Weeks 2026",
    description:
      "A copilot that classifies support tickets and helps teams review suggested answers using reference documentation.",
    tags: ["React", "TypeScript", "Python", "FastAPI", "RAG"],
    problem:
      "Support teams need to classify requests and find relevant information before proposing a solution.",
    solution:
      "The prototype combines ticket triage, retrieval of previous cases and AI-assisted answers. Analysts can review and edit every suggestion.",
    role: "I took part in a three-person team for the Swiss Life challenge. The architecture described here belongs to the team project.",
    decisions:
      "According to the team README, the frontend uses React and TypeScript, while the backend uses FastAPI. Suggestions are generated with Azure OpenAI.",
    result:
      "A hackathon prototype with public source code and setup instructions. It is not presented as a production service.",
    limitation:
      "Running the full project requires configuring the services listed in the repository. No public live demo is currently available.",
    evidence: {
      label: "Code and documentation",
      url: "https://github.com/sOdreams/swiss-AI-Support-forOperational-Service-Desk",
    },
  },
  {
    id: "hilvan",
    name: "Hilván",
    kind: "Team project · bitsxLaMarató 2026",
    description:
      "A clinical trial scheduler that proposes changes when something goes wrong and checks every proposal against the protocol before a person approves it.",
    tags: ["Python", "OR-Tools CP-SAT", "JavaScript", "Optimisation"],
    problem:
      "A clinical trial has to fit many visits, tests and shared equipment into strict protocol windows. When a scanner breaks down or a participant cannot come, reorganising the schedule by hand is slow and error-prone.",
    solution:
      "Hilván builds the schedule with a CP-SAT solver and, for each incident, proposes alternatives that show which appointments would move and how many extra days participants would have to come. The coordination team decides which one to apply.",
    role: "I wrote the coordinator tools: explaining why an appointment is where it is, suggesting what to relax when a test has no free slot, the participant's easy-read itinerary with calendar export, the data importer and the local web interface. I also compared Hilván with booking each test in the first free slot and worked on the demo app.",
    decisions:
      "Protocols are described as data, so a second study can share equipment with the first. A separate verifier, which does not reuse the solver's model, checks every proposal and blocks the ones that break a rule.",
    evidence: {
      label: "Code and documentation",
      url: "https://github.com/sOdreams/maratox-scheduler",
    },
  },
  {
    id: "cangur",
    name: "Cangur",
    kind: "Team project · FME Datathon 2026",
    description:
      "An offline, locally powered AI maths tutor designed to guide students through problems step by step.",
    tags: ["Arduino UNO Q", "Local AI", "Prototyping"],
    problem:
      "Provide guidance for solving maths problems without relying on an internet connection.",
    solution:
      "A tutor prototype built on Arduino UNO Q that provides hints to support students as they work through exercises.",
    role: "I collaborated with Team Resolva on the prototype and helped prepare the presentation for the jury.",
    decisions:
      "The project explores running AI locally on physical hardware. The presentation documents the team's proposal.",
    result:
      "The prototype was presented to the FME Datathon 2026 jury. The team presentation is available below.",
    limitation:
      "There is no web demo. The repository link previously provided is no longer accessible, so the presentation remains the available evidence.",
    evidence: {
      label: "View presentation (PDF)",
      url: "/cangur-presentation.pdf",
    },
  },
  {
    id: "classifier",
    name: "Image Classifier",
    kind: "Individual project · Research 2024–2025",
    description:
      "In-browser image classification with confidence scores that make the model's predictions easier to interpret.",
    tags: ["JavaScript", "TensorFlow.js", "MobileNet"],
    problem:
      "Show what a model predicts from an image and help users understand how confident it is in that answer.",
    solution:
      "A browser application that classifies images and displays a confidence score for each prediction.",
    role: "I built the application, tested it with different images and documented its limitations.",
    decisions:
      "I used TensorFlow.js and MobileNet to run classification in the browser, then added prediction confidence to the interface.",
    result:
      "Testing exposed model failures and made its uncertainty visible to the user.",
    limitation:
      "I do not publish accuracy figures without a reproducible evaluation. The source code and demo are not yet linked from this portfolio.",
  },
  {
    id: "portfolio",
    name: "This portfolio",
    kind: "Frontend · React",
    description:
      "The site you are exploring: reusable components, persistent light and dark themes, four languages and accessible navigation.",
    tags: ["React", "Responsive CSS", "Accessibility"],
    problem:
      "Present projects and evidence clearly, quickly and accessibly across mobile and desktop devices.",
    solution:
      "A React application with expandable technical case studies, direct contact links, light and dark themes and four languages.",
    role: "This portfolio brings together my work and projects. The current interface is an interactive example of the behaviours described here.",
    decisions:
      "Content is separated from components, and animations respect reduced-motion preferences.",
    result:
      "You can test the theme, the language switcher and keyboard navigation directly on this page.",
    limitation: "I do not claim performance metrics without measuring them.",
    live: true,
  },
];

export const labs = [
  {
    id: "ftp",
    name: "FTP service security with Metasploit Framework",
    problem: "Assess the security of FTP services in a lab environment.",
    work: "I used msfconsole, the Metasploit Framework console, to analyse the FTP service and study potential vulnerabilities.",
    result:
      "I documented recommendations for securing the service. The report is not published in this portfolio.",
    tags: ["FTP", "Metasploit Framework", "msfconsole"],
  },
  {
    id: "sql",
    name: "SQL injection vulnerability analysis",
    problem:
      "Study the risks of SQL injection in a purpose-built training application.",
    work: "I analysed SQL injection vulnerabilities and their potential impact on database access in a training application.",
    result:
      "I documented the lab findings and studied input validation as a protective measure.",
    tags: ["SQL injection", "Input validation", "Data security"],
  },
];

// Internship. Every line below is backed by the commit history of the
// company's private repository (Oct 2026 onwards): only work by Jalal is
// listed, the shared parts say so, and the AWS work is described as prepared,
// because it is not switched on. The company is deliberately not named.
export const experience = {
  kind: "Internship",
  role: "Full stack developer",
  since: "October 2026",
  place: "Barcelona",
  team: "2 people",
  work: [
    "Built the mobile apps with React Native and Expo: bookings and session packs for clients, the agenda and clock-in with a location check for trainers, and arrivals for reception.",
    "The staff web app and its server were a shared effort. My parts: the daily cash register, pending payments, stock, permission templates by role and support for several centres.",
    "Prepared the AWS integration: Cognito sign-in for the apps, agenda alerts through SNS and a secure connection to a shared RDS database. It is ready in code but not switched on yet.",
    "Wrote the script that moves clients, session packs, appointments and shifts from the gym's previous software. I also added encrypted backups, pre-deployment checks and automated tests.",
  ],
  tags: [
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "React Native",
    "Expo",
    "AWS",
    "Docker",
  ],
};

export const skills = [
  {
    number: "01",
    name: "Frontend development",
    text: "Interfaces and web application logic. React is used in the support project and throughout this portfolio.",
    tags: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React"],
  },
  {
    number: "02",
    name: "Data and tools",
    text: "Tools used across AI prototypes, academic research and collaborative software projects.",
    tags: ["Git", "AWS", "Python", "SQL", "TensorFlow", "pandas", "NumPy"],
  },
  {
    number: "03",
    name: "Teamwork",
    text: "Experience in FME Datathon and Swiss AI Weeks, including prototype testing and jury presentations.",
    tags: ["Collaboration", "Hackathons", "Documentation", "Presentations"],
  },
];
