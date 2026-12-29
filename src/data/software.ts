import type { Software } from './types';

const img = (name: string) => `/assets/img/${name}`;
const seq = (pattern: (i: number) => string, from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, k) => img(pattern(from + k)));

/**
 * CATÁLOGO DE SOFTWARE TJGO
 * ─────────────────────────
 * Para añadir un programa nuevo, copia un bloque y edítalo. La interfaz
 * (catálogo, filtros, búsqueda y página de detalle) se genera sola.
 *
 * Reglas: solo capturas reales (carpeta assets/img), solo tecnologías
 * verificadas y solo enlaces existentes. Si aún no hay información,
 * usa status: 'ficha-pendiente' y deja images: [].
 */
export const software: Software[] = [
  {
    slug: 'hydrotjgo',
    name: 'HYDROTJGO',
    version: 'v1',
    category: 'Hidrología',
    areas: ['hidrologia', 'software'],
    status: 'estable',
    featured: true,
    summary: 'Sistema integral de análisis de cuencas hidrográficas: delimitación automática, morfometría y reportes.',
    description: [
      'HYDROTJGO es un sistema integral desarrollado para la delimitación automática de cuencas hidrográficas y el análisis geomorfológico e hidrológico, orientado a estudios de ingeniería civil, hidrología, carreteras y expedientes técnicos.',
      'El programa permite procesar modelos digitales de elevación (DEM) y generar información técnica confiable para la toma de decisiones en proyectos de infraestructura y recursos hídricos.',
    ],
    features: [
      'Interfaz gráfica orientada a ingenieros y estudiantes.',
      'Carga y procesamiento de Modelos Digitales de Elevación (DEM).',
      'Delimitación automática de cuencas mediante dirección de flujo (D8).',
      'Generación de la red de drenaje y orden de corrientes.',
      'Parámetros morfométricos: área, perímetro, pendiente media, longitud del cauce principal, entre otros.',
      'Curvas hipsométricas y perfiles longitudinales.',
      'Visualización cartográfica de cuencas, redes de flujo y resultados.',
      'Mapas y reportes técnicos automáticos en LaTeX.',
    ],
    tech: ['Python 3.6.13', 'PyQt / Qt Designer', 'Rasterio', 'NumPy', 'LaTeX'],
    images: seq((i) => `HTJGO (${i}).png`, 1, 35),
    links: [
      { kind: 'pdf', label: 'Reporte de ejemplo (PDF)', href: '/PDF/HYDROTJGO.pdf' },
      { kind: 'github', label: 'Repositorio CUENCASPRO', href: 'https://github.com/TJGO-JDD/CUENCASPRO' },
    ],
  },
  {
    slug: 'hydrotjgo-report',
    name: 'HYDROTJGO REPORT',
    version: 'v1',
    category: 'Reportes técnicos',
    areas: ['hidrologia', 'software'],
    status: 'estable',
    featured: true,
    summary: 'Memoria técnica hidrológica y geomorfológica en LaTeX, con interpretación automática de resultados.',
    description: [
      'El módulo de Reporte Automático de HYDROTJGO genera memorias técnicas hidrológicas y geomorfológicas en formato LaTeX, integrando automáticamente los resultados del análisis de cuencas.',
      'No solo exporta tablas y figuras: interpreta los valores calculados y redacta conclusiones técnicas coherentes, reduciendo la intervención manual y asegurando consistencia metodológica.',
    ],
    features: [
      'Informes técnicos completos en LaTeX.',
      'Inserción estructurada de mapas, gráficos, tablas y figuras.',
      'Interpretación automática de parámetros morfométricos e hidrológicos.',
      'Conclusiones según área, pendiente, forma, red de drenaje e hipsometría.',
      'Clasificación de la cuenca por tamaño y forma.',
      'Interpretación de la curva hipsométrica y la madurez geomorfológica.',
      'Compatible con formatos de tesis, informes profesionales y estudios hidrológicos.',
    ],
    tech: ['Python', 'LaTeX'],
    images: seq((i) => `RP (${i}).png`, 1, 10),
    links: [
      { kind: 'pdf', label: 'Reporte de ejemplo (PDF)', href: '/PDF/HYDROTJGO.pdf' },
      { kind: 'github', label: 'Repositorio CUENCASPRO', href: 'https://github.com/TJGO-JDD/CUENCASPRO' },
    ],
  },
  {
    slug: 'maps-tjgo',
    name: 'MAPS TJGO',
    version: 'v1',
    category: 'Cartografía / GIS',
    areas: ['topografia', 'software'],
    status: 'estable',
    featured: true,
    summary: 'Generador automático de mapas de ubicación a partir de Shapefiles. Gratuito y sin licencia.',
    description: [
      'MAPS TJGO (TJGO MAP v1) es un software gratuito para la generación automática de mapas de ubicación, orientado a profesionales y estudiantes de Ingeniería Civil, Topografía y áreas afines.',
      'Automatiza la creación de mapas cartográficos listos para documentación técnica en los niveles departamental, provincial, distrital y de ubicación específica del proyecto, a partir de archivos SHP.',
    ],
    features: [
      'Lectura y procesamiento de archivos SHP (Shapefile).',
      'Etiquetado automático de entidades geográficas.',
      'Escala gráfica, norte, marco y leyenda automáticos.',
      'Exportación directa en PDF y PNG.',
      'Requiere sistema de coordenadas definido (p. ej. UTM WGS84).',
      'No requiere licencia ni suscripción.',
    ],
    tech: ['Python', 'Shapefile (SHP)'],
    images: [img('MAPS.png'), ...seq((i) => `MAPS${i}.jfif`, 1, 4)],
    links: [{ kind: 'github', label: 'GitHub TJGO-JDD', href: 'https://github.com/TJGO-JDD' }],
  },
  {
    slug: 'trafix',
    name: 'TRAFIX',
    version: 'v1',
    category: 'Ingeniería vial',
    areas: ['vial', 'software'],
    status: 'estable',
    featured: true,
    summary: 'Estudio de tráfico y cálculo de ESAL según el Manual de Carreteras (R.D. N° 10-2014-MTC/14), con reporte en LaTeX.',
    description: [
      'TRAFIX gestiona la información de tráfico vehicular y realiza el cálculo de ESAL (ejes equivalentes de 8.2 t) para estudios de carreteras y expedientes técnicos.',
      'Proporciona herramientas para analizar el impacto del tránsito sobre la vía y evaluar su durabilidad, y genera la memoria del estudio en LaTeX.',
    ],
    features: [
      'Carga de conteo vehicular según el ANEXO 5 – Ficha estándar del MTC.',
      'Demanda proyectada con gráficos de variación horaria y diaria.',
      'Factores de corrección para vehículos pesados y ligeros por mes y unidad de peaje.',
      'Tasa de crecimiento regional para vehículos de carga por departamento.',
      'ESAL según el Manual de Carreteras: Suelos, Geología, Geotecnia y Pavimentos (R.D. N° 10-2014-MTC/14).',
      'Reporte completo del estudio de tráfico y ESAL en LaTeX.',
    ],
    tech: ['Python', 'LaTeX'],
    images: seq((i) => `TRAFIX${i}.png`, 1, 6),
    links: [
      { kind: 'pdf', label: 'Reporte de ejemplo (PDF)', href: '/PDF/TRAFIXREPORT.pdf' },
      { kind: 'github', label: 'Repositorio TRAFIX_V1', href: 'https://github.com/TJGO-JDD/TRAFIX_V1' },
    ],
  },
  {
    slug: 'tjgo-bridge-tools',
    name: 'TJGO BRIDGE TOOLS',
    category: 'Estructuras',
    areas: ['estructuras', 'software'],
    status: 'en-desarrollo',
    featured: true,
    summary: 'Plataforma para el cálculo automático de líneas de influencia, momentos, cortantes y cargas de carril en puentes.',
    description: [
      'TJGO Bridge Tools es una plataforma para el cálculo automático de líneas de influencia, momentos flectores, fuerzas cortantes y cargas de carril en puentes.',
      'La geometría del puente se define por tramos (inicio, fin, módulo E e inercia I); el usuario elige el punto de análisis y obtiene la línea de influencia con sus métricas principales: valor máximo, área positiva y área negativa.',
    ],
    features: [
      'Definición de geometría por tramos con E e I.',
      'Selección interactiva del punto de análisis.',
      'Línea de influencia de momentos con valor máximo y áreas.',
    ],
    tech: ['Python'],
    images: [img('BRIDGE.png')],
    links: [{ kind: 'github', label: 'WEB DIDACTICA', href: 'https://tjgo-lineasdeinfluencia.streamlit.app/' }],
  },
  {
    slug: 'bmex',
    name: 'BMEX',
    category: 'Reportes técnicos',
    areas: ['topografia', 'software'],
    status: 'estable',
    summary: 'Fichas técnicas de BMs en Word con imágenes satelitales automáticas.',
    description: [
      'Software desarrollado para automatizar la creación de fichas técnicas de BMs mediante Python y Word, integrando imágenes satelitales de manera automática.',
      'Su objetivo es optimizar la documentación técnica, reduciendo el tiempo de elaboración y minimizando errores manuales.',
    ],
    features: [
      'Fichas en Word a partir de una plantilla predefinida.',
      'Obtención automatizada de imágenes de ubicaciones específicas.',
      'Compatibilidad con diversas fuentes de imágenes satelitales.',
      'Marcadores de Word para adaptar el contenido dinámicamente.',
      'Plantillas modificables y exportación con un clic.',
    ],
    tech: ['Python', 'Microsoft Word'],
    images: seq((i) => `BMX${i}.png`, 1, 4),
    links: [
      { kind: 'pdf', label: 'Ficha de ejemplo (PDF)', href: '/PDF/BMEX1.pdf' },
      { kind: 'github', label: 'Repositorio BMEX', href: 'https://github.com/TJGO-JDD/BMEX' },
    ],
  },
  {
    slug: 'zapatas-hp-prime',
    name: 'ZAPATAS HP PRIME',
    category: 'Estructuras',
    areas: ['geotecnia', 'estructuras', 'software'],
    status: 'estable',
    featured: true,
    summary: 'Diseño y detallado de zapatas aisladas, combinadas, conectadas y para muros en la calculadora HP Prime.',
    description: [
      'Programas para el diseño y detallado de zapatas en la calculadora HP Prime: integran distribución de esfuerzos, capacidad portante del suelo y dimensionamiento para obtener automáticamente los parámetros de diseño.',
      'Permiten realizar estos cálculos de forma rápida y precisa sin necesidad de software especializado.',
    ],
    features: ['Zapatas aisladas.', 'Zapatas combinadas.', 'Zapatas conectadas.', 'Zapatas para muros.'],
    tech: ['HP Prime (PPL)'],
    images: [
      ...seq((i) => `ZAP${i}.png`, 1, 2),
      img('ZAPATAAISLADA.gif'),
      ...seq((i) => `ZAP${i}.png`, 3, 11),
      img('ZAPATACOMBINADA.gif'),
      ...seq((i) => `ZAP${i}.png`, 12, 17),
      img('ZAPATACONECTADA.gif'),
      ...seq((i) => `ZAP${i}.png`, 18, 20),
      img('ZAPATASMUROS.gif'),
    ],
    links: [
      { kind: 'github', label: 'Repositorio ZAPATAS-HP-PRIME', href: 'https://github.com/TJGO-JDD/ZAPATAS-HP-PRIME' },
      { kind: 'drive', label: 'Descarga (Google Drive)', href: 'https://drive.google.com/drive/folders/1kXZPhPcEOJm0wNkLVXE5Ml3qUSBW-hq9?usp=drive_link' },
    ],
  },
  {
    slug: 'lineas-de-influencia',
    name: 'LÍNEAS DE INFLUENCIA N TRAMOS',
    category: 'Estructuras',
    areas: ['estructuras', 'software'],
    status: 'estable',
    summary: 'Líneas de influencia de momentos, cortantes y reacciones para vigas y puentes de múltiples tramos.',
    description: [
      'Programas que calculan automáticamente momentos flectores, cortantes y reacciones en los apoyos para cada tramo de la estructura, y generan las gráficas de las líneas de influencia en función de la posición de la carga.',
      'La visualización facilita la interpretación de resultados y la toma de decisiones en el diseño y la evaluación de puentes.',
    ],
    tech: ['Python', 'Jupyter'],
    images: seq((i) => `PG${i}.gif`, 1, 12),
    links: [
      { kind: 'pdf', label: 'Documento (PDF)', href: '/PDF/LI.pdf' },
      { kind: 'github', label: 'Repositorio', href: 'https://github.com/TJGO-JDD/LineasDeInfluenciPython' },
    ],
  },
  {
    slug: 'dg-2018-report',
    name: 'DG-2018 REPORT',
    category: 'Ingeniería vial',
    areas: ['vial', 'software'],
    status: 'en-desarrollo',
    summary: 'Memoria de diseño geométrico de carreteras (DG-2018) generada con Python y LaTeX.',
    description: [
      'Script para la generación de la memoria de diseño geométrico de carreteras: Python realiza los cálculos del diseño (curvas, pendientes, alineaciones y secciones transversales) y LaTeX produce un reporte estructurado con fórmulas, tablas, gráficos y texto explicativo.',
    ],
    tech: ['Python', 'LaTeX'],
    images: seq((i) => `DG${i}.png`, 1, 3),
    links: [
      { kind: 'pdf', label: 'Memoria de ejemplo (PDF)', href: '/PDF/DG2018.pdf' },
      { kind: 'github', label: 'Repositorio', href: 'https://github.com/TJGO-JDD/LATEX-DG-2018-' },
    ],
  },
  {
    slug: 'distribuciones-teoricas',
    name: 'DISTRIBUCIONES TEÓRICAS',
    category: 'Hidrología',
    areas: ['hidrologia', 'software'],
    status: 'estable',
    summary: 'Reporte automático de ajuste de distribuciones teóricas de precipitación (Python + LaTeX).',
    description: [
      'Script para el análisis de registros históricos de precipitación: compara distribuciones probabilísticas teóricas con la posición de Weibull y valida los resultados con programas especializados como Hidronomon e Hidroesta.',
      'Produce un reporte técnico completo con gráficos, tablas y análisis estadísticos.',
    ],
    tech: ['Python', 'LaTeX'],
    images: [img('DE.png'), ...seq((i) => `DE_${i}.png`, 1, 8)],
    links: [
      { kind: 'pdf', label: 'Reporte de ejemplo (PDF)', href: '/PDF/DE.pdf' },
      { kind: 'github', label: 'Repositorio', href: 'https://github.com/TJGO-JDD/DISTRIBUCIONES-TEORICAS-PYTHON---LATEX' },
    ],
  },
  {
    slug: 'reportes-python-latex',
    name: 'REPORT ENGINE PY·TEX',
    category: 'Reportes técnicos',
    areas: ['software'],
    status: 'estable',
    summary: 'Plantilla de generación de reportes técnicos con interoperabilidad Python ↔ LaTeX.',
    description: [
      'Motor de reportes automáticos con interoperabilidad entre Python y LaTeX. Python procesa datos, realiza cálculos y genera gráficos; LaTeX estructura y da formato al documento final.',
      'Usado originalmente para fichas técnicas de BMs y generalizable a cualquier reporte técnico de ingeniería, investigación o gestión de proyectos.',
    ],
    tech: ['Python', 'LaTeX'],
    images: seq((i) => `BMAUTO${i}.png`, 1, 4),
    links: [
      { kind: 'pdf', label: 'Ejemplo (PDF)', href: '/PDF/BMS.pdf' },
      { kind: 'github', label: 'Repositorio', href: 'https://github.com/TJGO-JDD/GENERACION-DE-REPORTES-AUTOMATICOS-PYTHON---LATEX' },
    ],
  },
  {
    slug: 'sdof-matlab',
    name: 'SDOF DYNAMICS',
    category: 'Estructuras',
    areas: ['estructuras', 'software'],
    status: 'estable',
    summary: 'Interfaz MATLAB para simular la respuesta dinámica de un sistema de un grado de libertad.',
    description: [
      'Interfaz gráfica en MATLAB para simular y visualizar el comportamiento dinámico de sistemas con un solo grado de libertad, ajustando masa, rigidez, amortiguamiento y excitación.',
      'Genera en tiempo real las gráficas de desplazamiento, velocidad y aceleración.',
    ],
    tech: ['MATLAB'],
    images: seq((i) => `MATLAB${i}.jpeg`, 1, 3),
    links: [{ kind: 'github', label: 'Repositorio', href: 'https://github.com/TJGO-JDD/SISTEMA-DE-UN-GRADO-DE-LIBERTAD' }],
  },
  {
    slug: 'tjgo-stats',
    name: 'TJGO STATS',
    category: 'Hidrología',
    areas: ['hidrologia', 'software'],
    status: 'estable',
    summary: 'Análisis estadístico hidrológico con reporte automático en Word: 8 distribuciones teóricas y conclusiones.',
    description: [
      'Programa en Python que genera un reporte automático en Word con el análisis de 8 distribuciones teóricas y sus conclusiones.',
      'Video de demostración en preparación para el canal de YouTube.',
    ],
    tech: ['Python', 'Microsoft Word'],
    images: seq((i) => `HE (${i}).png`, 1, 10),
    links: [{ kind: 'youtube', label: 'Ver tutorial', href: 'https://www.youtube.com/watch?v=PMN0Hvymqlc' }],
  },
  {
    slug: 'prec-tjgo',
    name: 'PREC TJGO',
    category: 'Hidrología',
    areas: ['hidrologia', 'software'],
    status: 'estable',
    summary: 'Ficha técnica en preparación.',
    description: ['La documentación de este programa se publicará próximamente.'],
    tech: [],
    images: seq((i) => `PREC (${i}).png`, 1, 12),
    links: [{ kind: 'youtube', label: 'Ver tutorial', href: 'https://www.youtube.com/watch?v=lkQoI2HbHck&t=2s' }],
  },
  {
    slug: 'tjgo-panel-excel',
    name: 'TJGO PANEL EXCEL',
    category: 'Productividad',
    areas: ['software'],
    status: 'estable',
    summary: 'Ficha técnica en preparación.',
    description: ['La documentación de este programa se publicará próximamente.'],
    tech: ['Microsoft Excel'],
    images: seq((i) => `PANEL EXCEL (${i}).png`, 1, 4),
    links: [{ kind: 'youtube', label: 'Ver tutorial', href: 'https://www.youtube.com/watch?v=iGBMukLckmY&t=305s' }],
  },
  {
    slug: 'tjgo-panel-word',
    name: 'TJGO PANEL WORD',
    category: 'Productividad',
    areas: ['software'],
    status: 'estable',
    summary: 'Ficha técnica en preparación.',
    description: ['La documentación de este programa se publicará próximamente.'],
    tech: ['Microsoft Word'],
    images: seq((i) => `PANELWORD (${i}).png`, 1, 4),
    links: [{ kind: 'youtube', label: 'Ver tutorial', href: 'https://www.youtube.com/watch?v=CHyJNEsGhnk&t=599s' }],
  },
    {
    slug: 'vibracion-libre-hp-prime',
    name: 'VIBRACIÓN LIBRE 1GDL',
    category: 'Estructuras',
    areas: ['estructuras', 'software'],
    status: 'estable',
    featured: true,
    summary: 'Vibración libre de sistemas de 1 GDL en HP Prime: casos no amortiguado, subamortiguado y sobreamortiguado, con desarrollo paso a paso.',
    description: [
      'Programa para la calculadora HP Prime que resuelve la vibración libre de un sistema de un grado de libertad a partir del periodo T y el factor de amortiguamiento ξ, o de la masa, rigidez y amortiguamiento (m, k, c).',
      'Identifica automáticamente el caso de amortiguamiento, muestra el desarrollo completo de la ecuación de movimiento, grafica la respuesta q(t) con sus envolventes y calcula ξ mediante el decremento logarítmico. Incluye ejemplos del libro de Aguiar.',
    ],
    features: [
      'Casos: sin amortiguamiento, subamortiguado y sobreamortiguado.',
      'Datos por T y ξ o por m, k y c; condiciones iniciales q0 y v0.',
      'Desarrollo paso a paso: ecuación de movimiento, ωn, ξ y solución.',
      'Gráfica de la respuesta q(t) con envolventes de decaimiento.',
      'Cálculo de ξ por decremento logarítmico a partir de dos amplitudes.',
      'Comparación de casos y ejemplos precargados.',
    ],
    tech: ['HP Prime (PPL)', 'Nabla GUI API'],
    images: seq((i) => `SIS${i}.jpg`, 1, 10),
    links: [{ kind: 'github', label: 'Descargar programa', href: 'https://github.com/TJGO-JDD/VIBRACION_LIBRE_1GDL' }],
  },
  {
    slug: 'vibracion-forzada-hp-prime',
    name: 'VIBRACIÓN FORZADA ARMÓNICA',
    category: 'Estructuras',
    areas: ['estructuras', 'software'],
    status: 'estable',
    featured: true,
    summary: 'Respuesta de un sistema de 1 GDL ante excitación armónica F0·sen(ωt) en HP Prime: factor de amplificación y transmisibilidad.',
    description: [
      'Programa para la calculadora HP Prime que analiza un sistema de un grado de libertad sometido a una fuerza armónica F(t) = F0·sen(ωt).',
      'Calcula la relación de frecuencias r = ω/ωn, el factor de amplificación dinámica α y la transmisibilidad τ, con desarrollo paso a paso y gráficas de la respuesta permanente, la excitación y las curvas de FAD y transmisibilidad para distintos valores de ξ.',
    ],
    features: [
      'Datos del sistema (m, k, ξ, c) y de la excitación (F0, periodo Ta).',
      'Desarrollo paso a paso de la ecuación del movimiento.',
      'Gráficas de la respuesta permanente q(t) y de la excitación F(t).',
      'Curvas del factor de amplificación α para varios ξ.',
      'Curvas de transmisibilidad τ = FT/F0.',
      'Resumen de resultados: r, α y τ.',
    ],
    tech: ['HP Prime (PPL)', 'Nabla GUI API'],
        images: seq((i) => `VL${i}.jpg`, 1, 7),
    links: [{ kind: 'github', label: 'Descargar programa', href: 'https://github.com/TJGO-JDD/VIBRACION_LIBRE_1GDL_FORZADO' }],
  },

{
  slug: 'E030-2026-hp-prime',
  name: 'E.030-2026 TJGO',
  category: 'Estructuras',
  areas: ['estructuras', 'software'],
  status: 'estable',
  featured: true,
  summary: 'Aplicación para el análisis sísmico estático y espectro de diseño según la Norma E.030-2026, desarrollada para HP Prime.',
  description: [
    'E.030-2026 TJGO es una aplicación desarrollada en HP Prime (HP PPL) para facilitar el desarrollo del análisis sísmico de edificaciones conforme a la Norma Técnica E.030 del Reglamento Nacional de Edificaciones.',
    'Integra una interfaz gráfica interactiva basada en la API NABLA TJGO, que permite ingresar los parámetros de la edificación, realizar los cálculos y visualizar los resultados mediante tablas, gráficos y una memoria de cálculo.'
  ],
  features: [
    'Selección de ubicación geográfica y determinación de la zona sísmica.',
    'Definición del perfil de suelo y parámetros correspondientes.',
    'Selección de categoría de uso y factor de importancia U.',
    'Definición del sistema estructural y factores de irregularidad.',
    'Cálculo del periodo fundamental de vibración.',
    'Análisis sísmico estático en las direcciones X e Y.',
    'Generación y visualización del espectro de diseño.',
    'Tabla de valores del espectro: T, C, Sa, Sv y Sd.',
    'Distribución de fuerzas sísmicas por niveles.',
    'Gráficos de fuerzas, cortantes y momentos de volteo.',
    'Memoria de cálculo con desarrollo paso a paso.'
  ],
  tech: ['HP Prime (PPL)', 'API NABLA TJGO'],
  images: seq((i) => `E030 (${i}).jpg`, 1, 23),
  links: [
    {
      kind: 'github',
      label: 'Descargar programa TJGO',
      href: 'https://github.com/TJGO-JDD/ZAPATAS-HP-PRIME'
    }
  ]
},

  
];




export const softwareCategories = Array.from(new Set(software.map((s) => s.category)));
export const findSoftware = (slug: string) => software.find((s) => s.slug === slug);
