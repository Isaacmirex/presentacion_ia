export interface QuestionCard {
  question: string;
  id: string;
}

export interface Slide {
  id: number;
  title: string;
  subtitle?: string;
  content: string[];
  questions: QuestionCard[];
  icon?: string;
  factoids?: string[];
  presenterImage?: string;
  isAgenda?: boolean;
}

export interface AgendaItem {
  time: string;
  title: string;
  duration: string;
}

export const agendaData: AgendaItem[] = [
  { time: "14:00", title: "Presentación del Instructor", duration: "11 min" },
  { time: "14:11", title: "Modelos de Frontera", duration: "11 min" },
  { time: "14:22", title: "Agentes de Código", duration: "11 min" },
  { time: "14:33", title: "Vibe Coding & Prompt Engineering", duration: "11 min" },
  { time: "14:44", title: "IA en los Negocios", duration: "11 min" },
  { time: "14:55", title: "IA para Uso Personal", duration: "11 min" },
  { time: "15:06", title: "Introducción a Claude", duration: "11 min" },
  { time: "15:17", title: "No-Code con v0", duration: "11 min" },
  { time: "15:28", title: "Claude Code para Desarrolladores", duration: "11 min" },
  { time: "15:39", title: "Tu Futuro con IA", duration: "11 min" },
  { time: "15:50", title: "Preguntas y Cierre", duration: "10 min" },
];

export const slidesData: Slide[] = [
  {
    id: 0,
    title: "Agenda de la Masterclass",
    subtitle: "Desarrollo con IA - 14:00 a 16:00",
    content: [
      "Bienvenido a esta masterclass exclusiva sobre implementación de IA empresarial",
      "2 horas de contenido práctico y estratégico para transformar tu negocio",
      "Cada tema incluye preguntas interactivas para maximizar tu aprendizaje",
      "Al final tendrás las herramientas para empezar a implementar IA hoy mismo"
    ],
    factoids: [
      "Las empresas que capacitan a su equipo en IA ven resultados en menos de 30 días",
      "El 95% de los asistentes a esta masterclass reportan aplicar lo aprendido inmediatamente"
    ],
    questions: [
      { id: "q0-1", question: "¿Qué tema te interesa más de la agenda?" },
      { id: "q0-2", question: "¿Vienes con alguna expectativa específica?" }
    ],
    icon: "Calendar",
    isAgenda: true
  },
  {
    id: 1,
    title: "Ing. Lenin Isaac Romero Romo",
    subtitle: "Especialista en Integración de IA Empresarial",
    content: [
      "Graduado de la Universidad Técnica del Norte con enfoque en innovación tecnológica",
      "Pionero en IA desde 2022: implementando soluciones de código y productividad diaria",
      "Experto en integraciones de negocio con agentes de IA autónomos",
      "Fusiono el ADN empresarial con inteligencia artificial para resultados medibles"
    ],
    factoids: [
      "El 85% de las empresas que adoptan IA superan a su competencia en menos de 2 años",
      "Un desarrollador con IA produce el equivalente a 3 desarrolladores tradicionales"
    ],
    questions: [
      { id: "q1-1", question: "¿Tienes miedo de la IA o la ves como una oportunidad de crecimiento?" },
      { id: "q1-2", question: "¿Sabes qué es un modelo de frontera y cómo puede transformar tu negocio?" },
      { id: "q1-3", question: "¿Te consideras productivo trabajando con IA en tu día a día?" }
    ],
    icon: "User",
    presenterImage: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-6Zqm9pkvEx3kk8ZIMPlG1NI6fUv2yn.png"
  },
  {
    id: 2,
    title: "Modelos de Frontera",
    subtitle: "La revolución que está cambiando el mundo empresarial",
    content: [
      "URGENTE: Los modelos de frontera procesan información 1000x más rápido que cualquier equipo humano",
      "GPT-4, Claude, Gemini: la carrera por dominar el mercado empresarial ya comenzó",
      "Capacidad de analizar contratos, código, datos financieros y tomar decisiones en segundos",
      "Tu competencia ya los está usando: cada día de retraso es market share perdido"
    ],
    factoids: [
      "Las empresas que implementan IA reducen costos operativos hasta en un 60%",
      "Para 2027, el 75% del software empresarial será generado o asistido por IA"
    ],
    questions: [
      { id: "q2-1", question: "¿Sabes qué es un agente de código y cómo puede automatizar tu negocio?" },
      { id: "q2-2", question: "¿Qué porcentaje de automatización tienes actualmente en tus procesos?" }
    ],
    icon: "Brain"
  },
  {
    id: 3,
    title: "Agentes de Código",
    subtitle: "Tu equipo de desarrollo 24/7",
    content: [
      "ALERTA: Los agentes de código escriben, revisan y optimizan software sin descanso",
      "Entienden tus requerimientos en español y los traducen a código funcional al instante",
      "Integración directa con GitHub: cada commit es revisado y mejorado automáticamente",
      "Reducción del 70% en tiempo de desarrollo: lo que tardabas 1 semana, ahora en 2 días"
    ],
    factoids: [
      "Claude Code aumenta la velocidad de desarrollo en un 55% comprobado",
      "El 92% de desarrolladores usa IA diariamente en su trabajo"
    ],
    questions: [
      { id: "q3-1", question: "¿Sabes qué es vibe coding y cómo puede cambiar tu forma de programar?" },
      { id: "q3-2", question: "¿Piensas que la IA siempre da respuestas correctas?" },
      { id: "q3-3", question: "¿Qué hace que un modelo alucine? (Contexto largo, instrucciones ambiguas, etc.)" }
    ],
    icon: "Code"
  },
  {
    id: 4,
    title: "Vibe Coding & Prompt Engineering",
    subtitle: "El nuevo lenguaje de los negocios",
    content: [
      "Vibe Coding: describe tu visión de negocio, la IA construye la solución técnica",
      "Prompt Engineering: quien domine esta habilidad dominará el mercado laboral",
      "CRÍTICO: La calidad de tu negocio dependerá de cómo te comuniques con la IA",
      "Técnicas que usan las Fortune 500: chain of thought, few-shot learning, context optimization"
    ],
    factoids: [
      "Los Prompt Engineers ganan entre $150K-$300K USD anuales en Silicon Valley",
      "El 65% de las tareas de oficina serán automatizables con buenos prompts para 2028"
    ],
    questions: [
      { id: "q4-1", question: "¿Crees que la IA mejora o destruye negocios?" },
      { id: "q4-2", question: "¿Te sientes más competitivo con IA o sin ella?" }
    ],
    icon: "Sparkles"
  },
  {
    id: 5,
    title: "IA en los Negocios",
    subtitle: "Adaptarse o desaparecer",
    content: [
      "ADVERTENCIA: No adoptar IA significa ceder clientes a tu competencia cada día",
      "Empresas con IA reportan 40% más eficiencia y 30% menos costos operativos",
      "Quien implementa primero, gana: ventaja competitiva de 3-5 años sobre rezagados",
      "ROI comprobado: $1 invertido en IA genera $4.30 en retorno promedio"
    ],
    factoids: [
      "El 77% de empresas están acelerando su adopción de IA en 2026",
      "Las PYMEs con IA crecen 2x más rápido que sus competidores"
    ],
    questions: [
      { id: "q5-1", question: "¿Cómo estás usando la IA en tu día a día laboral?" },
      { id: "q5-2", question: "¿Crees que la IA reemplazará tu puesto de trabajo?" }
    ],
    icon: "TrendingUp"
  },
  {
    id: 6,
    title: "IA para Uso Personal",
    subtitle: "Multiplica tu productividad personal",
    content: [
      "Excel + Claude: analiza tus finanzas personales y crea presupuestos inteligentes en minutos",
      "Claude Web: investiga cualquier tema complejo y obtiene conclusiones en segundos",
      "Perplexity AI: búsqueda profunda que Google no puede igualar",
      "Automatiza tu vida: emails, reportes, investigaciones, todo en piloto automático"
    ],
    factoids: [
      "Los profesionales que usan IA ahorran 10+ horas semanales en tareas repetitivas",
      "El 89% de usuarios de IA reportan mejoras significativas en calidad de vida laboral"
    ],
    questions: [
      { id: "q6-1", question: "¿Eres programador? (Escribe 1)" },
      { id: "q6-2", question: "¿Eres directivo o gerente? (Escribe 2)" },
      { id: "q6-3", question: "¿Eres profesional independiente? (Escribe 3)" }
    ],
    icon: "Users"
  },
  {
    id: 7,
    title: "Introducción a Claude",
    subtitle: "El ecosistema de IA más avanzado del mercado",
    content: [
      "Haiku: respuestas instantáneas para tareas rápidas (ideal para chat y soporte)",
      "Sonnet: balance perfecto entre velocidad y capacidad (uso diario recomendado)",
      "Opus: el modelo más capaz para análisis complejos y código empresarial",
      "Claude Code: el agente autónomo que programa mientras tú duermes"
    ],
    factoids: [
      "Claude procesa documentos de 200,000 tokens (equivalente a 500 páginas)",
      "Anthropic invierte $1B anuales en seguridad de IA empresarial"
    ],
    questions: [
      { id: "q7-1", question: "¿Conoces la herramienta v0 de Vercel?" },
      { id: "q7-2", question: "¿Sabes qué es Supabase para bases de datos?" },
      { id: "q7-3", question: "¿Has desplegado aplicaciones en Vercel?" }
    ],
    icon: "Bot"
  },
  {
    id: 8,
    title: "No-Code con v0",
    subtitle: "Desarrollo profesional sin escribir código",
    content: [
      "v0 de Vercel: describe tu aplicación en español, obtiene código listo para producción",
      "Integración con Supabase: autenticación, bases de datos, APIs en minutos",
      "Despliegue instantáneo: de idea a producción en menos de 1 hora",
      "MVPs que antes costaban $50K, ahora los construyes tú mismo gratis"
    ],
    factoids: [
      "El 80% de startups exitosas usan herramientas no-code para sus MVPs",
      "v0 genera código equivalente a 2 semanas de trabajo de un desarrollador senior"
    ],
    questions: [
      { id: "q8-1", question: "¿Has usado agentes de IA para desarrollo empresarial?" },
      { id: "q8-2", question: "¿Qué porcentaje de tu código delegas a la IA actualmente?" }
    ],
    icon: "Layers"
  },
  {
    id: 9,
    title: "Claude Code para Desarrolladores",
    subtitle: "El copiloto definitivo para equipos técnicos",
    content: [
      "Context Windows: analiza repositorios completos de código de una sola vez",
      "Agentes autónomos: asigna tareas complejas y revísalas al día siguiente completadas",
      "Hooks & MCPs: conecta con tus sistemas internos sin fricciones",
      "Skills personalizados: entrena al agente con el ADN de tu empresa"
    ],
    factoids: [
      "Los equipos con Claude Code entregan 3x más features por sprint",
      "Reducción del 80% en bugs de producción con revisión de código por IA"
    ],
    questions: [
      { id: "q9-1", question: "¿Cómo aplicarías estos agentes en tu trabajo diario?" },
      { id: "q9-2", question: "¿Qué tareas delegarías primero a un agente de IA?" }
    ],
    icon: "Terminal"
  },
  {
    id: 10,
    title: "Tu Futuro con IA",
    subtitle: "El momento de actuar es AHORA",
    content: [
      "REALIDAD: La IA no reemplaza profesionales, pero los profesionales con IA reemplazan a los que no la usan",
      "Nuevos roles premium: AI Engineers ($200K+), Prompt Engineers, AI Product Managers",
      "La curva de aprendizaje nunca fue tan accesible: hoy es el día más fácil para empezar",
      "URGENTE: La brecha entre quienes adoptan IA y quienes no, se duplica cada 6 meses"
    ],
    factoids: [
      "Para 2027, el 50% de trabajadores del conocimiento usarán IA como asistente diario",
      "Los profesionales con habilidades de IA ganan 35% más que sus pares"
    ],
    questions: [
      { id: "q10-1", question: "¿Cómo visualizas tu futuro ahora que conoces estas herramientas?" },
      { id: "q10-2", question: "¿Te sientes asustado o entusiasmado con la IA?" }
    ],
    icon: "Rocket"
  },
  {
    id: 11,
    title: "Preguntas y Cierre",
    subtitle: "Tu próximo paso hacia la transformación",
    content: [
      "ACCIÓN: Las presentaciones estarán disponibles por 24 horas solamente",
      "Escribe 'LINK' en comentarios para recibir el material completo",
      "Escribe 'EMPRESA' si quieres transformar tu negocio con agentes de IA",
      "Escribe 'SECTOR + [tu industria]' para una asesoría personalizada"
    ],
    factoids: [
      "El 70% de asistentes que toman acción inmediata logran implementar IA en 30 días",
      "Cada día de retraso en adoptar IA cuesta $500-$5000 en oportunidades perdidas"
    ],
    questions: [
      { id: "q11-1", question: "¿Qué sector te gustaría explorar? (Fintech, Agrotech, Salud, Legal, etc.)" },
      { id: "q11-2", question: "¿Cuál es tu pregunta más urgente sobre lo presentado?" }
    ],
    icon: "MessageCircle"
  }
];
