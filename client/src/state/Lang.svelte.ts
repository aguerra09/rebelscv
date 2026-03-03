const es = {
  analyze: 'Analizar',
  analyzingCV: 'Analizando CV...',
  analyzingJob: 'Analizando oferta de trabajo...',
  areYouSure: 'Estas seguro?',
  browseDevice: 'Busca en tu dispositivo',
  compromiseLink: 'Nuestro compromiso',
  compromiseTitle: 'Nuestros compromisos contigo',
  compromiseCopyA: 'Este proyecto nace con la idea de ayudar a los candidatos a conseguir el trabajo que desean.',
  compromiseCopyB: 'Tu privacidad primero: RebelsCV funciona sin crear cuentas ni guarda datos personales.',
  compromiseCopyC: 'RevelsCV está entrenado con miles de curriculums y ofertas reales para ayudarte a obtener una respuesta positiva.',
  compromiseCopyD: 'No utilizaremos tus datos bajo ningún concepto para otro propósito que no sea proponerte mejoras, ya que nuestra prioridad es tu satisfacción y tu confianza.',
  computingOptimizations: 'Calculando optimizaciones...',
  contact: 'Información de contacto',
  contactAddress: 'Dirección',
  contactEmail: 'Email',
  contactLinkedin: 'Perfil de LinkedIn',
  contactPhone: 'Teléfono',
  cookiesPolicy: 'Política de cookies',
  copyAll: 'Copiar todas',
  copied: '¡Copiadas!',
  copyPrimary: 'Mejora tu CV con',
  copySecondary: 'Inteligencia Artificial',
  copyTertiary: 'Entre el 60% y el 80% de los CVs se descartan antes de que un humano los vea simplemente por no usar las keywords adecuadas. RebelsCV te ayuda a mejorar tu currículum, resaltando las habilidades clave que los reclutadores quieren ver.',
  cv: 'CV',
  dropCV: 'Arrastra tu CV aquí',
  feedbackTitle: 'Déjanos tu opinión',
  feedbackCopyA: 'Pruébalo gratis y da el salto hacia un CV más claro y competitivo. Descubre qué busca realmente cada oferta y ajusta tu perfil en segundos.',
  feedbackCopyB: '¡El camino a tu próxima entrevista empieza aquí!',
  feedbackPlaceholder: 'Escribe tu opinión aquí',
  feedbackSend: 'Enviar',
  feedbackSending: 'Enviando...',
  hardSkills: 'Hard Skills',
  infoLink: 'Entiende el proceso',
  infoTitle: 'Descubre por qué tu CV no supera el filtro de Recursos Humanos.',
  infoCopy: 'Las empresas escanean tu CV usando Inteligencia Artificial en busca de keywords y habilidades solicitadas en la descripción de la oferta.',
  infoListCopyA: 'La IA calcula una puntuación según cuántas coincidencias encuentra.',
  infoListCopyB: 'Solo los CV con mayor puntuación pasan al reclutador, que son los contactados por personas reales.',
  infoListCopyC: 'El resto de Curriculums quedan automáticamente descartados del proceso.',
  jobDescription: 'Oferta de trabajo',
  keywords: 'Palabras clave',
  or: 'o',
  privacyPolicy: 'Política de privacidad',
  processingData: 'Procesando datos...',
  reupload: 'Subir y reanalizar',
  searchability: 'Capacidad de búsqueda',
  sections: 'Formato de datos',
  sectionsAbstract: 'Resumen',
  sectionsEducation: 'Educación',
  sectionsExperience: 'Experiencia laboral',
  sectionsSkills: 'Habilidades',
  softSkills: 'Soft Skills',
  supportedFormats: 'Formatos soportados',
  stepA: 'Sube tu CV',
  stepB: 'Descripción de la oferta',
  stepC: 'Consulta tu informe',
  trialTitle: 'Prueba gratis RebelsCV',
  trialCopyA: 'Pruébalo gratis y da el salto hacia un CV más claro y competitivo.',
  trialCopyB: 'Descubre qué busca realmente cada oferta y ajusta tu perfil en segundos.',
  trialCopyC: '¡El camino a tu próxima entrevista empieza aquí!',
  trialCost: 'Sin coste, sin registro',
  typeJobDescription: 'Copia y pega la descripción del trabajo...',
  uploadYourCV: 'Sube tu CV',
  uploadYourCVNow: 'Sube tu CV ahora',
};

const locales = { es };

const key = 'augmentcv::locale';

let locale = $state((() => {
  let locale: keyof typeof locales = 'es';
  const stored = localStorage.getItem(key) as keyof typeof locales;
  if (locales[stored]) {
    locale = stored;
  } else {
    const languages = (navigator.languages || [navigator.language]);
    for (let i = 0, l = languages.length; i < l; i++) {
      const lang = languages[i].split('-')[0].toLowerCase() as keyof typeof locales;
      if (locales[lang]) {
        locale = lang;
        break;
      }
    }
  }
  return locale;
})());

let current = $derived(locales[locale]);

export const Lang = {
  get current() { return current },
  get locale() { return locale },
  set locale(value: keyof typeof locales) {
    locale = value;
    localStorage.setItem(key, locale);
  }
};
