/* Progressive enhancement + Bilingual EN/ES system for Johana Pena, MD */

(function () {
  'use strict';

  // Enable progressive reveal animations only when JS is active
  document.documentElement.classList.add('js-enabled');

  const currentYear = String(new Date().getFullYear());
  const setYear = () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = currentYear;
  };
  setYear();

  /* ------------------------------------------------------------------------
     1. Bilingual English / Spanish Toggle (Warm Clinical Spanish)
     ------------------------------------------------------------------------ */
  const ES = {
    _title: 'Johana Pena, MD | Psiquiatra Infantil, Adolescente y de Adultos Jóvenes en Los Ángeles',
    skip_link: 'Saltar al contenido principal',
    brand_meta: 'Psiquiatría Infantil y Adolescente · Los Ángeles',
    nav_approach: 'Enfoque',
    nav_services: 'Servicios',
    nav_about: 'Sobre Mí',
    nav_fees: 'Honorarios',
    nav_referrals: 'Referencias',
    nav_faq: 'Preguntas',
    nav_cta: 'Solicitar Llamada',
    menu_btn: 'Menú',
    close_btn: 'Cerrar',
    mnav_approach: 'Enfoque Clínico',
    mnav_services: 'Servicios y Especialidades',
    mnav_about: 'Sobre la Dra. Pena',
    mnav_process: 'Cómo Comienza la Atención',
    mnav_fees: 'Honorarios y Reembolso PPO',
    mnav_referrals: 'Para Médicos y Terapeutas',
    mnav_faq: 'Preguntas Frecuentes',
    dialog_note: 'West Los Angeles y Telemedicina en California · Inglés y Español',

    hero_eyebrow: 'West Los Angeles y Telemedicina en California · Atención en Inglés y Español',
    hero_h1: 'Psiquiatría cálida y centrada en la familia para niños, adolescentes y <em>adultos jóvenes.</em>',
    hero_lead:
      'Soy la Dra. Johana Pena, psiquiatra infantil y adolescente formada en UCLA con un número deliberadamente limitado de pacientes. Ofrezco evaluaciones sin prisas, segundas opiniones, psicoterapia integrada y manejo cuidadoso de medicamentos en West Los Angeles y por telemedicina en California, incluyendo horarios después de clases.',
    hero_cta: 'Solicitar Llamada Gratis de 15 Min',
    hero_secondary: 'Conocer mi enfoque',
    hero_chip_sub: 'Co-Jefa de Subespecialidad en UCLA Semel · Conozca a la Dra. Pena &rarr;',
    hero_caption:
      'Un espacio tranquilo y confidencial pensado para conversar con calma, disponible de forma presencial en West Los Angeles y por telemedicina segura en todo California.',

    cred_1_dt: 'Subespecialidad',
    cred_1_sub: 'Co-Jefa de Psiquiatría Infantil y Adolescente',
    cred_2_dt: 'Residencia',
    cred_2_sub: 'Residencia en Psiquiatría General',
    cred_3_dt: 'Liderazgo',
    cred_3_sub: 'Junta Directiva · Representante Infantil',
    cred_4_dt: 'Práctica',
    cred_4_dd: 'Licencia Médica CA #A189082',
    cred_4_sub: 'West Los Angeles y Telemedicina CA',

    s1_eyebrow: '01 / Filosofía Clínica',
    s1_h2: 'Un modelo de atención psiquiátrica más humano, sereno y deliberado.',
    s1_lead:
      'Cuando un niño o adolescente atraviesa un momento difícil, las familias rara vez necesitan una consulta apresurada o más referencias fragmentadas. Necesitan una médica que se tome el tiempo de comprender su historia completa, escuche con respeto a padres e hijos y construya un plan claro para toda la familia.',
    p1_h3: 'Práctica Limitada, Privada y Directamente con Su Médica',
    p1_p:
      'Mantengo un cupo deliberadamente pequeño para que cada evaluación, sesión de terapia y seguimiento sea directamente con la Dra. Pena, nunca en una clínica masiva ni en citas de quince minutos dictadas por aseguradoras.',
    p2_h3: 'Cuidado Integrado y Red Seleccionada en Los Ángeles',
    p2_p:
      'Una sola especialista integra terapia y medicación cuando ayuda. Si se requiere apoyo adicional, conecto a cada familia con una red cuidadosamente seleccionada de terapeutas infantiles, neuropsicólogos y especialistas escolares locales.',
    p3_h3: 'Trauma, Cultura y Sistemas Familiares',
    p3_p:
      'Ningún niño crece aislado. La evaluación clínica considera el apego, el entorno escolar, la identidad, las raíces culturales y cómo el estrés o la resiliencia se transmiten entre generaciones.',

    s2_eyebrow: '02 / Servicios y Especialidades',
    s2_h2: 'Atención integral adaptada a cada etapa del desarrollo.',
    s2_lead:
      'Atendiendo a niños (desde los 6 años), adolescentes y adultos jóvenes hasta los 26 años, junto con orientación dedicada para padres en inglés y español.',
    srv1_meta: '60–90 Min · Varias Sesiones',
    srv1_h3: 'Evaluaciones Integrales y Segundas Opiniones',
    srv1_p:
      'Evaluaciones diagnósticas profundas y segundas opiniones con estándar académico UCLA que analizan desarrollo, sueño, desempeño escolar y contexto familiar, con sesiones separadas para padres e hijos y devolución clara.',
    srv1_link: 'Cómo funciona la evaluación pediátrica &rarr;',
    srv2_meta: 'Sesiones de 45–50 Min',
    srv2_h3: 'Psicoterapia y Orientación para Padres',
    srv2_p:
      'Terapia individual basada en evidencia que integra terapia cognitivo-conductual (TCC), enfoque psicodinámico y cuidado informado en trauma, acompañada de orientación práctica para padres y trabajo familiar.',
    srv2_link: 'Enfoque en ansiedad, TOC y TDAH &rarr;',
    srv3_meta: 'Conservador y Colaborativo',
    srv3_h3: 'Medicación Cuidadosa y Simplificación Segura',
    srv3_p:
      'Prescripción basada en evidencia solo cuando está claramente indicada, además de revisión cuidadosa y reducción o simplificación segura cuando un niño o adolescente toma más medicamentos de los necesarios.',
    srv3_link: 'Leer filosofía sobre medicamentos &rarr;',
    srv4_meta: 'Trabajo en Equipo',
    srv4_h3: 'Coordinación Escolar, Pediátrica y Universitaria',
    srv4_p:
      'Con su autorización, coordino directamente con pediatras, psicólogos y equipos escolares, y preparo cartas clínicas claras para respaldar planes IEP, 504 y adaptaciones universitarias en California.',
    srv4_link: 'Telemedicina para universitarios en CA &rarr;',

    focus_eyebrow: 'Áreas de Enfoque Clínico',
    focus_h3: 'Condiciones y transiciones que atendemos con mayor frecuencia',
    f1_h4: 'Ansiedad, Pánico y TOC',
    f1_p: 'Ansiedad generalizada, ansiedad social, evitación escolar, fobias, perfeccionismo y síntomas obsesivo-compulsivos.',
    f2_h4: 'TDAH y Funciones Ejecutivas',
    f2_p: 'Diagnóstico diferencial cuidadoso, apoyo en atención y organización, regulación emocional y confianza académica.',
    f3_h4: 'Depresión y Estado de Ánimo',
    f3_p: 'Tristeza persistente, irritabilidad, aislamiento, alteraciones del sueño y cambios emocionales en adolescentes y jóvenes.',
    f4_h4: 'Trauma y Estrés Intergeneracional',
    f4_p: 'Trauma agudo y relacional, duelos, rupturas de apego y cómo la historia familiar influye en el bienestar actual.',
    f5_h4: 'Identidad Cultural y Sistemas Familiares',
    f5_p: 'Dinámicas familiares multiculturales y de primera generación, estrés bicultural, expectativas y desarrollo de identidad.',
    f6_h4: 'Universidad y Adultos Jóvenes (18–26)',
    f6_p: 'Transición a la universidad, agotamiento académico, independencia y continuidad psiquiátrica en todo California.',
    focus_bridge:
      '¿No está seguro de si las necesidades de su hijo o adolescente entran en estas categorías? Podemos conversarlo sin compromiso en una <a href="#contact">llamada introductoria gratuita de 15 minutos</a>.',

    s3_eyebrow: '03 / Conozca a la Dra. Pena',
    s3_h2: 'Rigor académico unido a calidez, humildad cultural y conexión humana.',
    about_caption_sub: 'Co-Jefa de Psiquiatría Infantil y Adolescente en UCLA',
    bio_p1:
      'Nacida y criada en Oakland, California, entré a la medicina con un profundo respeto por la fortaleza de las familias y con la vocación de hacer que la atención psiquiátrica de excelencia se sienta humana, cercana y cálida.',
    bio_p2:
      'Tras cursar estudios universitarios y de posgrado en UC Berkeley y UC Davis, obtuve mi título de médica en Michigan State University College of Human Medicine. Regresé a California para realizar mi residencia en psiquiatría en el Programa UCLA / West Los Angeles VA, seguida de la subespecialidad en Psiquiatría Infantil y Adolescente en el Instituto Semel de UCLA, donde me desempeño como Co-Jefa de Fellows y Representante ante la Junta Directiva de la Asociación de Facultad Clínica Psiquiátrica de UCLA (PCFA).',
    bio_p3:
      'A lo largo de mi formación clínica me he enfocado en cómo el trauma, la cultura y los sistemas familiares influyen en la salud mental a través de las generaciones, manteniendo también interés en tratamientos psiquiátricos emergentes, la mentoría y el acompañamiento comunitario. En consulta privada, mi propósito es brindar claridad, serenidad y un cuidado médico verdaderamente individualizado.',
    ledger_title: 'Educación, Formación y Credenciales',
    l1_dt: 'Subespecialidad',
    l1_strong: 'Subespecialidad en Psiquiatría Infantil y Adolescente de UCLA',
    l1_span: 'Instituto Semel / Hospital Neuropsiquiátrico Resnick · Co-Jefa de Fellows',
    l2_dt: 'Residencia',
    l2_strong: 'Programa de Residencia en Psiquiatría UCLA / West LA VA',
    l2_span: 'Formación en Psiquiatría General de Adultos',
    l3_dt: 'Liderazgo',
    l3_span: 'Junta Directiva · Co-Jefa de Psiquiatría Infantil y Adolescente',
    l4_dt: 'Medicina',
    l4_span: 'Doctora en Medicina (MD)',
    l5_dt: 'Universidad',
    l5_span: 'Estudios Universitarios y Posgrado',
    l6_dt: 'Licencia',
    l6_strong: 'Junta Médica de California · Médica y Cirujana',
    l6_span: 'Licencia #A189082 · <a href="https://npiregistry.cms.hhs.gov/provider-view/1326789801" target="_blank" rel="noopener noreferrer">NPI 1326789801</a>',
    l7_dt: 'Prensa',
    l7_span: 'Reportaje nacional en The Washington Post sobre la trayectoria médica, fortaleza familiar y liderazgo latino de la Dra. Pena',

    s4_eyebrow: '04 / Cómo Comienza la Atención',
    s4_h2: 'Un comienzo claro y sin prisas en tres pasos.',
    s4_lead:
      'Pedir apoyo para un hijo o adolescente es una decisión importante. Desde nuestra primera llamada, cada etapa es transparente y se adapta al ritmo de su familia.',
    st1_badge: 'Paso 01',
    st1_h3: 'Llamada Introductoria Gratuita de 15 Minutos',
    st1_p:
      'Comenzamos con una breve conversación telefónica para escuchar qué motiva su consulta, explicar mi enfoque clínico y honorarios, y confirmar que somos la mejor opción antes de agendar.',
    st2_badge: 'Paso 02',
    st2_h3: 'Evaluación Diagnóstica en Varias Partes',
    st2_p:
      'En niños y adolescentes, iniciamos con una reunión dedicada con los padres para conversar con libertad, seguida de una sesión tranquila con su hijo o adolescente y una reunión colaborativa de conclusiones.',
    st3_badge: 'Paso 03',
    st3_h3: 'Plan Personalizado y Acompañamiento Continuo',
    st3_p:
      'Juntos definimos un plan a medida: psicoterapia, orientación para padres, apoyo escolar, manejo cuidadoso de medicamentos o coordinación cercana con sus pediatras y terapeutas actuales.',

    s5_eyebrow: '05 / Honorarios y Seguro Médico',
    s5_h2: 'Atención directa diseñada para ofrecer tiempo, privacidad y continuidad.',
    fees_p1:
      'Para garantizar consultas amplias, comunicación directa con su médica y máxima confidencialidad sin que una aseguradora limite el tiempo ni el tratamiento, esta práctica funciona de forma <strong>privada (fuera de red / out-of-network)</strong> y no factura directamente a seguros.',
    fees_p2:
      'Los honorarios exactos se comparten con total claridad durante la llamada introductoria de 15 minutos y por escrito antes de la primera cita. Cada mes recibirá un comprobante detallado (<strong>superbill</strong>) con códigos médicos estándar para solicitar reembolso parcial si cuenta con un plan PPO.',
    est_eyebrow: 'Estimador Interactivo PPO',
    est_h3: 'Estime el costo neto tras reembolso de seguro PPO',
    est_visit_lbl: 'Tipo de consulta ilustrativo',
    est_eval: 'Evaluación (~$750)',
    est_follow: 'Seguimiento (~$400)',
    est_rate_lbl: 'Porcentaje fuera de red de su PPO (tras deducible)',
    est_reimb_lbl: 'Reembolso PPO estimado',
    est_net_lbl: 'Costo neto estimado',
    est_disc:
      'Rango ilustrativo de consulta privada en West LA. Los honorarios exactos se comparten en la llamada introductoria de 15 minutos; el reembolso real depende del monto aprobado y deducible de su plan PPO.',
    gfe_h3: 'Estimación de Buena Fe (Ley No Surprises Act)',
    gfe_p:
      'Bajo la ley federal, los pacientes sin seguro o que eligen atención privada tienen derecho a recibir una Estimación de Buena Fe por escrito explicando los costos esperados antes de iniciar. <a href="privacy.html#gfe">Leer aviso completo</a>.',
    ppo_eyebrow: 'Guía de Reembolso PPO',
    ppo_h3: 'Cuatro preguntas para hacer a su seguro médico',
    ppo_intro:
      'Si tiene un seguro médico PPO, una llamada de cinco minutos al número al reverso de su tarjeta le indicará qué porcentaje puede reembolsarle su plan:',
    ppo_q1:
      '<strong>Cobertura de salud mental fuera de red:</strong><span>“¿Tengo beneficios fuera de red (out-of-network) para psiquiatría ambulatoria presencial y por telemedicina?”</span>',
    ppo_q2:
      '<strong>Deducible anual:</strong><span>“¿Cuál es mi deducible fuera de red y cuánto he cubierto este año?”</span>',
    ppo_q3:
      '<strong>Porcentaje de reembolso:</strong><span>“Una vez cubierto el deducible, ¿qué porcentaje reembolsa el plan para los códigos CPT <code>90792</code> (evaluación psiquiátrica), <code>99214</code> y <code>90833</code> / <code>90836</code> (psicoterapia)?”</span>',
    ppo_q4:
      '<strong>Envío de comprobantes:</strong><span>“¿Cómo puedo enviar mis superbills mensuales en línea o desde la aplicación de mi seguro?”</span>',
    ppo_foot:
      'Generalmente se aceptan tarjetas HSA y FSA para consultas psiquiátricas médicas elegibles.',

    s6_eyebrow: '06 / Para Clínicos, Pediatras y Escuelas',
    s6_h2: 'Una aliada colaborativa para terapeutas, pediatras y equipos escolares.',
    s6_lead:
      'Gran parte de mi práctica crece a través de relaciones directas con pediatras, psicólogos infantiles, LMFTs, LCSWs, terapeutas educativos y consejeros escolares en Los Ángeles. Al referir a un paciente para claridad diagnóstica o medicación, mantengo comunicación oportuna (con autorización firmada) y respeto plenamente su vínculo terapéutico actual.',
    ref_li1:
      '<strong>Solo medicación, segundas opiniones o cuidado integrado:</strong> Con gusto acompaño su psicoterapia existente, o brindo claridad diagnóstica y simplificación segura de medicamentos, sin interrumpir su relación terapéutica.',
    ref_li2:
      '<strong>Red curada de especialistas en Los Ángeles:</strong> Cuando una familia necesita terapia especializada en TOC/ERP, terapia de juego o evaluación neuropsicológica, la conecto con colegas locales seleccionados personalmente.',
    ref_li3:
      '<strong>Talleres para padres y charlas escolares:</strong> Disponible para noches de padres, escuelas independientes y talleres comunitarios sobre ansiedad juvenil, TDAH, trauma y resiliencia en familias biculturales.',
    ref_cta: 'Coordinar referencia o taller escolar',
    areas_eyebrow: 'Comunidades que Atendemos',
    areas_h3: 'West Los Angeles y Telemedicina en California',
    areas_p:
      'Atención presencial cercana a <strong>Santa Monica, Brentwood, Westwood, Beverly Hills, Century City, Pacific Palisades, Culver City</strong> y <strong>Pasadena</strong>, además de consultas seguras por video para familias y estudiantes universitarios en el <strong>Área de la Bahía, Orange County, San Diego</strong> y <strong>Santa Bárbara</strong>.',
    gl_1: 'Guía de Psiquiatría Infantil en LA',
    gl_2: 'Guía de TDAH, Ansiedad y TOC',
    gl_3: 'Telemedicina Universitaria en CA',

    s7_eyebrow: '07 / Preguntas Frecuentes',
    s7_h2: 'Preguntas comunes de padres y adultos jóvenes.',
    s7_lead:
      '¿Tiene otra duda? Compártala en una llamada introductoria gratuita de 15 minutos, sin ningún compromiso.',
    faq1_q: '¿Qué edades atiende?',
    faq1_a:
      'Atiendo a niños (desde los 6 años), adolescentes y adultos jóvenes en transición (de 18 a 26 años), además de consultas dedicadas para padres que buscan orientación para apoyar a sus hijos en casa o en la escuela.',
    faq2_q: '¿Consultar con una psiquiatra infantil significa que necesariamente le recetarán medicamento a mi hijo?',
    faq2_a:
      'De ninguna manera. Muchas evaluaciones muestran que la psicoterapia, estrategias para padres, ajustes de sueño o apoyos escolares son el mejor primer camino. Cuando un medicamento es recomendable, revisamos juntos la evidencia, los beneficios esperados y los posibles efectos secundarios con toda calma.',
    faq3_q: '¿Cómo es la evaluación inicial para un niño o adolescente?',
    faq3_a:
      'Porque padres e hijos aportan perspectivas complementarias, la evaluación suele estructurarse en dos o tres visitas sin prisas: una reunión inicial con los padres para revisar la historia y el contexto familiar, una sesión cómoda con su hijo o adolescente y una reunión de conclusiones para acordar los próximos pasos.',
    faq4_q: '¿Ofrece citas presenciales en Los Ángeles y también por telemedicina?',
    faq4_a:
      'Sí. Las citas están disponibles en persona en West Los Angeles —cerca de Santa Monica, Brentwood, Westwood, Beverly Hills y Century City— así como por video seguro bajo normas HIPAA para familias y universitarios ubicados físicamente en cualquier parte de California.',
    faq5_q: '¿Puede coordinar con el terapeuta, pediatra o escuela de mi hijo?',
    faq5_a:
      'Sí, y lo valoro mucho. Con autorización firmada, me comunico directamente con pediatras, terapeutas, especialistas de aprendizaje y escuelas, y elaboro cartas clínicas para planes IEP, 504 o adaptaciones universitarias cuando corresponde clínicamente.',
    faq6_q: '¿Por qué no muestra reseñas o testimonios de pacientes en su sitio web?',
    faq6_a:
      'Siguiendo los estándares éticos de la Asociación Americana de Psiquiatría (APA) y el estricto respeto por la confidencialidad, nunca solicito reseñas ni publico testimonios de pacientes. La privacidad y la confianza terapéutica siempre son prioridad.',
    faq7_q: '¿Qué debo hacer si mi hijo o familia atraviesa una emergencia psiquiátrica?',
    faq7_a:
      'La consulta ambulatoria privada no cuenta con atención de urgencias las 24 horas. Si usted o su hijo está en peligro inmediato, llame al <strong>911</strong>, acuda a la sala de emergencias más cercana o llame o envíe un mensaje al <strong>988</strong> (Línea de Prevención del Suicidio y Crisis, disponible 24/7 en español e inglés).',

    s8_eyebrow: '08 / Inicie una Conversación',
    s8_h2: 'Solicite una llamada introductoria gratuita de 15 minutos.',
    s8_lead:
      'Escriba mediante el formulario o los datos directos a continuación. Las llamadas introductorias suelen estar disponibles en pocos días y las evaluaciones iniciales en una a dos semanas.',
    contact_doc_note:
      'Cada mensaje de padres, jóvenes y colegas es revisado directamente por la <strong>Dra. Johana Pena</strong>, nunca por un centro de llamadas impersonal.',
    cd_area_dt: 'Área de Atención',
    cd_area_dd:
      'West Los Angeles (sirviendo a Brentwood, Santa Monica, Westwood, Beverly Hills y el Gran Los Ángeles)<br>Telemedicina segura en todo California',
    cd_email_dt: 'Correo Directo',
    cd_phone_dt: 'Teléfono del Consultorio',
    cd_hours_dt: 'Horarios e Idiomas',
    cd_hours_dd: 'Solo con cita previa · Horarios después de clases y telemedicina flexible en CA · Inglés y Español',
    existing_title: 'Pacientes Actuales',
    existing_desc: 'Gestione citas, formularios y mensajes seguros a través del Portal de Pacientes HIPAA.',
    portal_btn: 'Portal de Pacientes',
    crisis_h3: 'Aviso de Privacidad y Emergencias',
    crisis_p:
      'Por su privacidad, evite incluir antecedentes clínicos confidenciales o situaciones urgentes en este formulario. En caso de emergencia médica o psiquiátrica, llame al <strong>911</strong>, acuda a urgencias o comuníquese al <strong>988</strong> (disponible 24/7 en español).',

    form_h3: 'Solicitud de Consulta',
    form_sub: 'Los campos marcados con <span aria-hidden="true">*</span> son obligatorios.',
    form_who_legend: '¿Para quién solicita información? <span aria-hidden="true">*</span>',
    opt_child: 'Niño/a (6–12)',
    opt_teen: 'Adolescente (13–17)',
    opt_ya: 'Adulto Joven (18–26)',
    opt_parent: 'Consulta para Padres',
    opt_ref: 'Clínico Referente / Escuela / Taller para Padres',
    form_fmt_legend: 'Modalidad preferida <span aria-hidden="true">*</span>',
    fmt_inperson: 'Presencial (LA)',
    fmt_telehealth: 'Telemedicina CA',
    fmt_either: 'Cualquiera / Híbrido',
    lbl_name: 'Nombre completo <span aria-hidden="true">*</span>',
    lbl_email: 'Correo electrónico <span aria-hidden="true">*</span>',
    lbl_phone: 'Número de teléfono <span aria-hidden="true">*</span>',
    lbl_msg: 'Breve nota sobre horarios o motivo general <span class="label-optional">(opcional)</span>',
    msg_hint:
      'Para proteger su privacidad, por favor no comparta historiales médicos confidenciales, diagnósticos ni emergencias aquí.',
    lbl_phi:
      'Comprendo que este formulario no es para emergencias y no debe incluir expedientes médicos confidenciales. <span aria-hidden="true">*</span>',

    footer_sub:
      'Psiquiatría Infantil, Adolescente y de Adultos Jóvenes<br>West Los Angeles y Telemedicina Segura en California · Inglés y Español',
    footer_creds: 'Licencia Médica de California #A189082 · NPI 1326789801',
    ft_col1: 'Práctica',
    ft_col2: 'Guías Clínicas',
    ft_privacy: 'Privacidad, HIPAA y Estimación de Buena Fe',
    ft_openpay: 'Aviso Open Payments (CA AB 1278) y Accesibilidad',
    ft_legal:
      '&copy; <span id="current-year">2026</span> Johana Pena, MD. Todos los derechos reservados. La información de este sitio es educativa y no establece una relación médico-paciente.',
    ft_crisis: 'Emergencias: Llame al 911 o llame/envíe mensaje al 988 (Línea de Crisis 24/7 en español).',

    _err_name_empty: 'Por favor ingrese su nombre.',
    _err_name_short: 'Por favor ingrese al menos 2 caracteres.',
    _err_email_empty: 'Por favor ingrese su correo electrónico.',
    _err_email_invalid: 'Por favor ingrese un correo válido (por ejemplo, nombre@ejemplo.com).',
    _err_phone_empty: 'Por favor ingrese un número telefónico de contacto.',
    _err_phone_short: 'Por favor ingrese un número telefónico de 10 dígitos.',
    _err_phi: 'Por favor confirme el aviso de privacidad y no emergencias.',
    _sending: 'Enviando solicitud...',
    _success: (name) =>
      `Gracias, ${name}. Su solicitud para una llamada introductoria gratuita de 15 minutos ha sido registrada. El consultorio de la Dra. Pena suele responder en uno a dos días hábiles. En caso de emergencia, llame al 911 o al 988.`,
    _fail:
      'No pudimos enviar el formulario automáticamente en este momento. Por favor escriba a office@johanapenamd.com o llame al (310) 555-0194.',
  };

  // Capture English defaults from the DOM once before any toggle
  const EN = {
    _title: document.title,
    _err_name_empty: 'Please enter your name.',
    _err_name_short: 'Please enter at least 2 characters.',
    _err_email_empty: 'Please enter your email address.',
    _err_email_invalid: 'Please enter a valid email address (for example, name@example.com).',
    _err_phone_empty: 'Please enter a callback phone number.',
    _err_phone_short: 'Please enter a 10-digit phone number.',
    _err_phi: 'Please confirm the privacy and non-emergency notice.',
    _sending: 'Sending inquiry...',
    _success: (name) =>
      `Thank you, ${name}. Your inquiry for a complimentary 15-minute introductory call has been recorded. Dr. Pena’s office typically responds within one to two business days. For urgent concerns, please call 911 or 988.`,
    _fail:
      'We could not submit the form automatically right now. Please email office@johanapenamd.com or call (310) 555-0194 directly.',
  };

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && !(key in EN)) EN[key] = el.textContent;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (key && !(key in EN)) EN[key] = el.innerHTML;
  });

  let activeLang = 'en';
  const langToggle = document.getElementById('lang-toggle');

  const applyLang = (lang, persist) => {
    activeLang = lang === 'es' ? 'es' : 'en';
    const dict = activeLang === 'es' ? ES : EN;

    document.documentElement.lang = activeLang;
    document.title = dict._title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    setYear();

    if (langToggle) {
      langToggle.setAttribute('aria-checked', String(activeLang === 'es'));
    }

    if (persist) {
      try {
        window.localStorage.setItem('jpmd_lang', activeLang);
      } catch (_e) {
        /* ignore storage restrictions */
      }
    }
  };

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLang(activeLang === 'en' ? 'es' : 'en', true);
    });
  }

  // Respect ?lang=es URL parameter or saved preference
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  let savedLang = null;
  try {
    savedLang = window.localStorage.getItem('jpmd_lang');
  } catch (_e) {
    /* ignore */
  }
  if (urlLang === 'es' || (!urlLang && savedLang === 'es')) {
    applyLang('es', false);
  }

  /* ------------------------------------------------------------------------
     2. Native <dialog> Mobile Navigation Drawer + Safari closedby Fallback
     ------------------------------------------------------------------------ */
  const openBtn = document.getElementById('open-nav-btn');
  const navDialog = document.getElementById('mobile-nav-dialog');

  if (openBtn && navDialog && typeof navDialog.showModal === 'function') {
    openBtn.addEventListener('click', () => {
      navDialog.showModal();
      openBtn.setAttribute('aria-expanded', 'true');
    });

    navDialog.addEventListener('close', () => {
      openBtn.setAttribute('aria-expanded', 'false');
      navDialog.returnValue = '';
    });

    navDialog.querySelectorAll('[data-close-nav]').forEach((link) => {
      link.addEventListener('click', () => {
        if (navDialog.open) navDialog.close();
      });
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      navDialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, navDialog);
      });
      navDialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, navDialog)) {
          navDialog.close();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Subtle Scroll Reveal (respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll('.reveal');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Active Section Highlight in Desktop Navigation
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]'));
  const navSections = navLinks
    .map((link) => ({ link, section: document.querySelector(link.getAttribute('href')) }))
    .filter((item) => Boolean(item.section));

  if (navSections.length) {
    let ticking = false;
    const updateActiveNav = () => {
      ticking = false;
      const scrollMarker = window.scrollY + 160;
      const contactEl = document.getElementById('contact');
      let currentLink = null;

      if (!contactEl || scrollMarker < contactEl.offsetTop) {
        for (const item of navSections) {
          if (scrollMarker >= item.section.offsetTop) {
            currentLink = item.link;
          }
        }
      }

      navLinks.forEach((link) => {
        if (link === currentLink) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateActiveNav);
        }
      },
      { passive: true }
    );
    updateActiveNav();
  }

  /* ------------------------------------------------------------------------
     5. Interactive Out-of-Network PPO Reimbursement Estimator
     ------------------------------------------------------------------------ */
  const visitBtns = Array.from(document.querySelectorAll('[data-est-visit]'));
  const rateBtns = Array.from(document.querySelectorAll('[data-est-rate]'));
  const reimbValEl = document.getElementById('est-reimb-val');
  const netValEl = document.getElementById('est-net-val');

  if (visitBtns.length && rateBtns.length && reimbValEl && netValEl) {
    const feesMap = { eval: 750, followup: 400 };
    let selectedVisit = 'eval';
    let selectedRate = 0.7;

    const renderEstimate = () => {
      const gross = feesMap[selectedVisit] || 750;
      const reimb = Math.round(gross * selectedRate);
      const net = gross - reimb;
      reimbValEl.textContent = `$${reimb}`;
      netValEl.textContent = `$${net}`;
    };

    visitBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedVisit = btn.getAttribute('data-est-visit');
        visitBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderEstimate();
      });
    });

    rateBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedRate = parseFloat(btn.getAttribute('data-est-rate')) || 0.7;
        rateBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderEstimate();
      });
    });

    renderEstimate();
  }

  /* ------------------------------------------------------------------------
     6. Clinician Referral Preset Shortcut
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-preset-group]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetVal = trigger.getAttribute('data-preset-group');
      const radio = document.querySelector(`input[name="patient_group"][value="${targetVal}"]`);
      if (radio) {
        radio.checked = true;
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Accessible Consultation Form Validation (Bilingual Messages)
     ------------------------------------------------------------------------ */
  const form = document.getElementById('consultation-form');
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  if (form && statusEl && submitBtn) {
    const t = () => (activeLang === 'es' ? ES : EN);

    const fields = [
      {
        el: document.getElementById('full-name'),
        err: document.getElementById('full-name-error'),
        validate: (el) => {
          const val = el.value.trim();
          if (!val) return t()._err_name_empty;
          if (val.length < 2) return t()._err_name_short;
          return '';
        },
      },
      {
        el: document.getElementById('email'),
        err: document.getElementById('email-error'),
        validate: (el) => {
          const val = el.value.trim();
          if (!val) return t()._err_email_empty;
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return t()._err_email_invalid;
          return '';
        },
      },
      {
        el: document.getElementById('phone'),
        err: document.getElementById('phone-error'),
        validate: (el) => {
          const digits = el.value.replace(/\D/g, '');
          if (!digits) return t()._err_phone_empty;
          if (digits.length < 10) return t()._err_phone_short;
          return '';
        },
      },
      {
        el: document.getElementById('phi-ack'),
        err: document.getElementById('phi-ack-error'),
        validate: (el) => (el.checked ? '' : t()._err_phi),
      },
    ];

    const setFieldError = (field, message) => {
      if (!field.el || !field.err) return;
      field.err.textContent = message;
      if (message) {
        field.el.setAttribute('aria-invalid', 'true');
      } else {
        field.el.removeAttribute('aria-invalid');
      }
    };

    fields.forEach((field) => {
      if (!field.el) return;
      let touched = false;
      const clearEvent = field.el.type === 'checkbox' ? 'change' : 'input';

      field.el.addEventListener(clearEvent, () => {
        touched = true;
        if (field.el.getAttribute('aria-invalid') === 'true') {
          setFieldError(field, field.validate(field.el));
        }
      });

      field.el.addEventListener('blur', () => {
        if (!touched && field.el.type !== 'checkbox' && !field.el.value.trim()) return;
        setFieldError(field, field.validate(field.el));
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const honeypot = document.getElementById('website-field');
      if (honeypot && honeypot.value.trim() !== '') {
        return;
      }

      let firstInvalid = null;
      fields.forEach((field) => {
        const msg = field.validate(field.el);
        setFieldError(field, msg);
        if (msg && !firstInvalid) {
          firstInvalid = field.el;
        }
      });

      if (firstInvalid) {
        statusEl.hidden = true;
        firstInvalid.focus();
        return;
      }

      const originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = t()._sending;

      const endpointMode = form.getAttribute('data-endpoint');
      const nameValue = document.getElementById('full-name').value.trim();

      try {
        if (endpointMode === 'live' && form.action && !form.action.endsWith('#contact')) {
          const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' },
          });
          if (!response.ok) throw new Error('Submission failed');
        }

        statusEl.classList.remove('is-error');
        statusEl.hidden = false;
        statusEl.textContent = t()._success(nameValue);
        form.reset();
        fields.forEach((f) => setFieldError(f, ''));
      } catch (_err) {
        statusEl.classList.add('is-error');
        statusEl.hidden = false;
        statusEl.textContent = t()._fail;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = t().hero_cta || originalLabel;
      }
    });
  }
})();
