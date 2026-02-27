// ========================================
// PORTAFOLIO DE EVIDENCIAS - JAVASCRIPT
// ========================================

// Variables globales
let unidadActual = '';
let pdfActual = '';

// Nombres de las unidades
const nombresUnidades = {
    'U1': 'Introducción al Desarrollo Web Orientado a Servicios',
    'U2': 'Implementación de Interfaz de Programación de Aplicaciones (API)',
    'U3': 'Desarrollo de una Interfaz de Programación de Aplicaciones (API)',
    'U4': 'Implementación'
};

// Contenido completo por unidad
const contenidoPorUnidad = {
    'U1': null,
    'U2': null,
    'U3': {
        temas: [
            {
                titulo: 'Frameworks para el desarrollo de interfaces de programación de aplicaciones',
                descripcion: 'Un framework es un conjunto de herramientas, librerías, convenciones y mejores prácticas que facilitan el desarrollo de software. En el contexto de las APIs, los frameworks proveen una estructura base que agiliza la creación, el manejo de rutas, la validación de datos, la seguridad y la generación de respuestas. Elegir el framework adecuado puede reducir significativamente el tiempo de desarrollo, mejorar la seguridad y facilitar el mantenimiento del proyecto a largo plazo. Los frameworks para APIs se clasifican en microframeworks (livianos, mínima configuración) y frameworks completos (con más funcionalidades integradas).',
                conceptos: [
                    { nombre: '¿Qué es un Framework?', definicion: 'Un framework es una plataforma reutilizable que define la estructura base de una aplicación. Incluye librerías, patrones de diseño y herramientas predefinidas que el desarrollador extiende y personaliza. A diferencia de una librería, el framework es quien "llama" al código del programador (inversión de control), no al revés.' },
                    { nombre: 'Microframework vs Framework completo', definicion: 'Un microframework (Express, Flask, FastAPI) ofrece solo lo esencial: enrutamiento y manejo de peticiones, dejando al desarrollador elegir las herramientas adicionales. Un framework completo (Spring Boot, Laravel, NestJS) incluye ORM, autenticación, validación, caché y más, listo para usar desde el inicio.' },
                    { nombre: 'Express.js', definicion: 'Framework minimalista y flexible para Node.js. Permite crear servidores HTTP y definir rutas con muy poco código. Su ecosistema de middlewares (Morgan, Helmet, Cors, Multer) lo hace muy versátil. Es el más descargado del ecosistema JavaScript y base de frameworks más grandes como NestJS.' },
                    { nombre: 'NestJS', definicion: 'Framework de Node.js basado en TypeScript que sigue la arquitectura modular de Angular. Usa decoradores (@Controller, @Get, @Post) para definir rutas y servicios. Incluye inyección de dependencias, soporte nativo para GraphQL, WebSockets y microservicios. Ideal para aplicaciones empresariales grandes.' },
                    { nombre: 'FastAPI (Python)', definicion: 'Framework moderno de Python de altísimo rendimiento, comparable con Node.js y Go. Usa tipado estático con Pydantic para validar automáticamente todos los datos de entrada y salida. Genera documentación interactiva Swagger y ReDoc sin configuración adicional. Perfecto para APIs de Machine Learning.' },
                    { nombre: 'Django REST Framework (DRF)', definicion: 'Extensión de Django para construir APIs web de forma rápida. Sus serializadores convierten modelos de base de datos a JSON y viceversa. Incluye autenticación por sesión, tokens y JWT, paginación automática, filtros avanzados y una interfaz web para explorar la API (browsable API). Muy usado en startups y proyectos de escala media.' },
                    { nombre: 'Flask (Python)', definicion: 'Microframework minimalista de Python. No incluye ORM ni sistema de autenticación por defecto, pero su simplicidad lo hace ideal para APIs pequeñas y prototipos rápidos. Con extensiones como Flask-RESTful, Flask-JWT-Extended y SQLAlchemy se convierte en una solución muy completa.' },
                    { nombre: 'Spring Boot (Java)', definicion: 'Framework empresarial de Java que simplifica la configuración mediante "convención sobre configuración". Usa anotaciones (@RestController, @GetMapping, @PostMapping) para definir endpoints. Spring Security provee autenticación OAuth2 y JWT. Hibernate gestiona la base de datos. Estándar en la industria bancaria y corporativa.' },
                    { nombre: 'Laravel (PHP)', definicion: 'Framework PHP con sintaxis elegante. Eloquent ORM facilita las operaciones de base de datos. Laravel Sanctum gestiona la autenticación de SPAs y apps móviles con tokens. Laravel Passport implementa OAuth2 completo. Su CLI (Artisan) genera controladores, modelos y migraciones automáticamente.' },
                    { nombre: 'Ruby on Rails (modo API)', definicion: 'Framework de Ruby en modo API que elimina las capas de vistas y se enfoca en respuestas JSON. Su filosofía "Convention over Configuration" minimiza el código repetitivo. Active Record ORM, sistema de migraciones, serialización con Active Model Serializers y autenticación con Devise + JWT lo hacen muy productivo.' },
                    { nombre: 'ASP.NET Core (C#)', definicion: 'Framework de Microsoft para crear APIs REST con C#. Es multiplataforma (Windows, Linux, macOS), de alto rendimiento y con soporte nativo para inyección de dependencias. Entity Framework Core gestiona la base de datos. Se integra perfectamente con Azure y el ecosistema Microsoft.' },
                    { nombre: 'Gin (Go)', definicion: 'Microframework web para Go. Destaca por su rendimiento extremo (hasta 40x más rápido que Martini) con uso mínimo de memoria. Su API es similar a Express.js. Incluye enrutamiento, binding JSON, validación de parámetros y middleware. Muy usado para microservicios de alta disponibilidad.' },
                    { nombre: 'Hapi.js', definicion: 'Framework de Node.js centrado en la configuración y la seguridad. Su sistema de plugins permite extender funcionalidades de forma ordenada. Joi (su librería de validación) es estándar de la industria. Incluye caché integrado, autenticación por esquemas y manejo detallado de errores.' },
                    { nombre: 'Koa.js', definicion: 'Framework creado por el equipo de Express.js que usa async/await de forma nativa. Su arquitectura de middlewares en cascada (onion model) permite un control muy preciso del flujo de peticiones. Es más moderno que Express pero menos maduro en ecosistema.' },
                    { nombre: 'Arquitectura MVC en APIs', definicion: 'Model-View-Controller aplicado a APIs: el Modelo gestiona los datos y la lógica de negocio, el Controlador procesa las peticiones HTTP y coordina la respuesta, y la "Vista" en APIs es el JSON de respuesta. Casi todos los frameworks para APIs implementan esta separación de responsabilidades.' },
                    { nombre: 'ORM (Object-Relational Mapping)', definicion: 'Herramienta incluida o compatible con la mayoría de frameworks que permite interactuar con bases de datos relacionales usando objetos del lenguaje de programación en lugar de SQL puro. Ejemplos: Sequelize (Node), SQLAlchemy (Python), Hibernate (Java), Eloquent (PHP), ActiveRecord (Ruby).' },
                    { nombre: 'Inyección de dependencias', definicion: 'Patrón de diseño que permite a un framework gestionar la creación y el ciclo de vida de los objetos (servicios, repositorios, conexiones). Reduce el acoplamiento entre componentes y facilita las pruebas unitarias. Presente en Spring Boot, NestJS y ASP.NET Core.' },
                    { nombre: 'CLI y generadores de código', definicion: 'Herramientas de línea de comandos incluidas en los frameworks para generar automáticamente código repetitivo: controladores, modelos, migraciones, tests. Ejemplos: Artisan (Laravel), Nest CLI (NestJS), Spring Initializr (Spring Boot), Rails CLI (Ruby on Rails).' }
                ]
            },
            {
                titulo: 'Desarrollo de una interfaz de programación de aplicaciones (API)',
                descripcion: 'Una API (Application Programming Interface) es un contrato de comunicación entre sistemas: define qué datos se pueden solicitar, cómo pedirlos y qué formato tendrán las respuestas. El desarrollo de una API involucra múltiples etapas: análisis de requerimientos, diseño de la arquitectura, implementación de endpoints, seguridad, pruebas, documentación y despliegue. Una API bien diseñada es consistente, predecible, segura, eficiente y fácil de usar para otros desarrolladores.',
                conceptos: [
                    { nombre: '¿Qué es una API?', definicion: 'Application Programming Interface: conjunto de reglas, protocolos y definiciones que permiten que dos aplicaciones se comuniquen entre sí. Una API actúa como intermediario: el cliente (app móvil, web, otro servidor) solicita datos o acciones, y la API los procesa y responde sin exponer la lógica interna del sistema.' },
                    { nombre: 'Tipos de APIs', definicion: 'REST API: usa HTTP y JSON, es la más común. SOAP: usa XML y es más rígida, común en sistemas bancarios. GraphQL: el cliente especifica exactamente qué datos necesita. gRPC: usa Protocol Buffers y HTTP/2, ideal para microservicios de alto rendimiento. WebSockets: para comunicación bidireccional en tiempo real.' },
                    { nombre: 'Arquitectura REST', definicion: 'Representational State Transfer. Conjunto de principios para diseñar APIs: (1) Interfaz uniforme con URLs descriptivas. (2) Sin estado (stateless): cada petición contiene toda la información necesaria. (3) Cacheable: las respuestas pueden ser almacenadas en caché. (4) Sistema en capas: el cliente no sabe si habla con el servidor final o un intermediario.' },
                    { nombre: 'Endpoint y recurso', definicion: 'Un recurso es cualquier entidad de información que la API expone (usuarios, productos, pedidos). Un endpoint es la URL que identifica ese recurso: /api/v1/productos. Las buenas prácticas dictan usar sustantivos en plural, minúsculas y sin verbos en la URL (el verbo lo da el método HTTP).' },
                    { nombre: 'Métodos HTTP y semántica', definicion: 'GET: obtener recurso(s), idempotente, no modifica datos. POST: crear nuevo recurso, devuelve 201 Created. PUT: reemplazar recurso completo, idempotente. PATCH: actualizar campos específicos del recurso. DELETE: eliminar recurso, idempotente. OPTIONS: consultar métodos disponibles (usado en CORS preflight).' },
                    { nombre: 'Estructura de una petición HTTP', definicion: 'Toda petición HTTP tiene: (1) URL con el endpoint y parámetros de consulta (?page=1&limit=10). (2) Método HTTP (GET, POST, etc.). (3) Headers: metadatos como Content-Type, Authorization, Accept. (4) Body (cuerpo): datos enviados en POST/PUT/PATCH, generalmente en formato JSON.' },
                    { nombre: 'Estructura de una respuesta JSON', definicion: 'Una respuesta bien estructurada incluye: status (éxito o error), data (el recurso o lista de recursos), message (descripción legible del resultado) y en caso de error, un campo errors con detalles. Ejemplo: { "status": "success", "data": { "id": 1, "nombre": "Oscar" }, "message": "Usuario encontrado" }.' },
                    { nombre: 'Códigos de estado HTTP', definicion: '200 OK: solicitud exitosa. 201 Created: recurso creado. 204 No Content: éxito sin cuerpo de respuesta. 400 Bad Request: datos de entrada inválidos. 401 Unauthorized: no autenticado. 403 Forbidden: autenticado pero sin permiso. 404 Not Found: recurso no existe. 409 Conflict: conflicto (ej. email duplicado). 422 Unprocessable Entity: validación fallida. 500 Internal Server Error: error del servidor.' },
                    { nombre: 'JSON (JavaScript Object Notation)', definicion: 'Formato estándar y ligero para el intercambio de datos. Soporta tipos: string, number, boolean, null, array y object. Es independiente del lenguaje, legible por humanos y procesable por cualquier tecnología moderna. Alternativas como XML o YAML existen pero JSON domina el ecosistema de APIs REST.' },
                    { nombre: 'CRUD y operaciones básicas', definicion: 'Create (POST /recursos): crea un nuevo registro. Read (GET /recursos): lista todos. Read (GET /recursos/:id): obtiene uno. Update (PUT /recursos/:id): reemplaza completo. Update (PATCH /recursos/:id): modifica parcialmente. Delete (DELETE /recursos/:id): elimina. Estas 5-6 operaciones forman la base de cualquier API de gestión de datos.' },
                    { nombre: 'Parámetros de URL y Query Params', definicion: 'Path params (/usuarios/:id): identifican un recurso específico. Query params (/usuarios?rol=admin&activo=true): filtran, ordenan o paginan resultados. Body params: datos enviados en el cuerpo de la petición para POST/PUT/PATCH. Headers params: tokens de autenticación, tipo de contenido esperado.' },
                    { nombre: 'Validación de datos', definicion: 'Proceso de verificar que los datos recibidos en el cuerpo de la petición cumplen con las reglas esperadas: tipos correctos, campos obligatorios presentes, longitudes válidas, formatos específicos (email, fecha). La validación siempre debe hacerse en el servidor, nunca confiar solo en el frontend.' },
                    { nombre: 'Autenticación vs Autorización', definicion: 'Autenticación: proceso de verificar la identidad del usuario ("¿quién eres?"). Se implementa con usuario/contraseña, tokens, OAuth. Autorización: proceso de verificar qué puede hacer ese usuario ("¿qué puedes hacer?"). Se implementa con roles (admin, usuario, moderador) y permisos específicos sobre recursos.' },
                    { nombre: 'JWT (JSON Web Token)', definicion: 'Estándar RFC 7519 para tokens de autenticación. Estructura: Header.Payload.Signature, todo en Base64URL. El Header indica el algoritmo (HS256). El Payload contiene los claims (userId, rol, expiración). La Signature verifica que el token no fue alterado. Es stateless: el servidor no necesita guardar sesiones.' },
                    { nombre: 'OAuth 2.0', definicion: 'Protocolo estándar de autorización que permite a una aplicación acceder a recursos de otra en nombre del usuario sin compartir contraseñas. Flujos principales: Authorization Code (para web apps), Client Credentials (para servidor a servidor), Implicit (para SPAs, deprecado). Base de "Iniciar sesión con Google/Facebook".' },
                    { nombre: 'Middleware en APIs', definicion: 'Funciones que se ejecutan en la cadena de procesamiento de una petición antes de llegar al controlador final. Usos: verificar JWT, registrar logs, comprimir respuestas (gzip), limitar peticiones (rate limiting), validar Content-Type, manejar CORS. Se encadenan y pueden detener la petición si algo falla.' },
                    { nombre: 'CORS (Cross-Origin Resource Sharing)', definicion: 'Política de seguridad del navegador que bloquea peticiones desde un dominio diferente al del servidor. En desarrollo de APIs se configura qué dominios tienen acceso (Access-Control-Allow-Origin), qué métodos están permitidos y qué headers se aceptan. Siempre debe configurarse explícitamente en el servidor.' },
                    { nombre: 'Rate Limiting', definicion: 'Técnica para limitar el número de peticiones que un cliente puede hacer a la API en un período de tiempo determinado. Protege contra ataques de fuerza bruta y abuso del servicio. Se implementa con middlewares como express-rate-limit (Node) o con servicios como Redis para contadores distribuidos.' },
                    { nombre: 'Paginación de resultados', definicion: 'Estrategia para dividir grandes conjuntos de datos en páginas manejables. Tipos: offset-based (?page=2&limit=20 → OFFSET 20 LIMIT 20), cursor-based (más eficiente en grandes volúmenes, usa un cursor del último elemento), keyset pagination. La respuesta debe incluir total de registros, página actual y links a siguiente/anterior.' },
                    { nombre: 'Manejo de errores', definicion: 'Una API debe manejar todos los errores de forma consistente y descriptiva. Los errores deben incluir: código HTTP apropiado, mensaje legible para el desarrollador, código de error interno (opcional) y campo específico que falló (para errores de validación). Nunca exponer stack traces ni información del servidor en producción.' },
                    { nombre: 'Versionado de APIs', definicion: 'Estrategia para evolucionar una API sin romper a los clientes existentes. Métodos: URL versioning (/api/v1/, /api/v2/), Header versioning (Api-Version: 2), Query param versioning (?version=2). Se recomienda mantener al menos la versión anterior activa durante un período de deprecación anunciado.' },
                    { nombre: 'Documentación con Swagger/OpenAPI', definicion: 'OpenAPI Specification (OAS) es el estándar para describir APIs REST en formato YAML o JSON. Define endpoints, parámetros, tipos de datos, respuestas y esquemas de seguridad. Swagger UI genera una interfaz visual e interactiva desde esa especificación. Postman puede importar la especificación OpenAPI automáticamente.' },
                    { nombre: 'Pruebas de APIs', definicion: 'Tipos de pruebas: unitarias (lógica de negocio aislada), de integración (endpoints con base de datos real), de contrato (verifican que la API cumple su especificación), de carga (comportamiento bajo alto tráfico con herramientas como k6 o JMeter). Herramientas manuales: Postman, Insomnia, curl, Thunder Client.' },
                    { nombre: 'Arquitectura de capas en una API', definicion: 'Separación de responsabilidades en capas: (1) Capa de presentación/rutas: recibe la petición HTTP y envía la respuesta. (2) Capa de servicios/lógica de negocio: aplica las reglas del dominio. (3) Capa de acceso a datos/repositorio: interactúa con la base de datos. Esta separación facilita el mantenimiento, las pruebas y la escalabilidad.' },
                    { nombre: 'Bases de datos en APIs', definicion: 'Relacionales (MySQL, PostgreSQL): para datos estructurados con relaciones complejas. No relacionales (MongoDB, Redis): para datos flexibles o de alta velocidad. La API debe usar un ORM o query builder para interactuar con la base de datos de forma segura, evitando inyecciones SQL y facilitando el cambio de motor de base de datos.' },
                    { nombre: 'Despliegue de una API', definicion: 'Proceso de publicar la API en un servidor accesible. Opciones: VPS (DigitalOcean, Linode) con PM2 para Node o Gunicorn para Python. Plataformas PaaS (Heroku, Railway, Render). Contenedores (Docker + Kubernetes). Serverless (AWS Lambda, Google Cloud Functions). Se debe configurar HTTPS, variables de entorno y monitoreo.' }
                ]
            }
        ],
        saber: [
            {
                indicacion: 'Identificar frameworks en el desarrollo de aplicaciones orientadas a servicios',
                descripcion: 'El estudiante debe ser capaz de reconocer, comparar y justificar la elección de los principales frameworks para el desarrollo de APIs. Esto incluye analizar sus características técnicas, ecosistemas, ventajas y casos de uso reales según el lenguaje de programación, el tipo de proyecto y los requerimientos del equipo de desarrollo.',
                criterios: [
                    'Conocer y describir al menos 5 frameworks para desarrollo de APIs: Express.js, FastAPI, Spring Boot, Laravel, NestJS',
                    'Distinguir las características principales de cada framework: rendimiento, tipado, curva de aprendizaje y comunidad',
                    'Comparar frameworks según el lenguaje: JavaScript/TypeScript (Express, NestJS), Python (FastAPI, DRF), Java (Spring Boot), PHP (Laravel)',
                    'Evaluar criterios de selección: rendimiento bajo carga, documentación oficial, soporte de la comunidad y facilidad de integración',
                    'Identificar el ecosistema de cada framework: gestor de paquetes (npm, pip, composer, maven), dependencias y herramientas complementarias',
                    'Reconocer cuándo es apropiado usar un microframework (Express, FastAPI) vs un framework completo (Spring Boot, Laravel)',
                    'Describir cómo cada framework implementa el manejo de rutas, middlewares, validación y autenticación',
                    'Conocer herramientas de prueba y documentación asociadas a cada framework (Swagger, Postman, Insomnia)'
                ]
            },
            {
                indicacion: 'Identificar el proceso de desarrollo de programación de aplicaciones (API)',
                descripcion: 'El estudiante debe comprender, documentar y ser capaz de ejecutar el ciclo completo de vida de una API: desde el análisis de requerimientos y diseño de recursos hasta la implementación, pruebas, documentación y despliegue, siguiendo buenas prácticas de la industria y principios REST.',
                criterios: [
                    'Comprender el diseño RESTful: identificar recursos, definir nombres de endpoints en plural y estructurar URLs jerárquicas',
                    'Mapear correctamente los métodos HTTP a operaciones CRUD: GET→Read, POST→Create, PUT/PATCH→Update, DELETE→Delete',
                    'Conocer el flujo completo de una petición: cliente → servidor → capa de negocio → base de datos → respuesta JSON',
                    'Implementar autenticación con JWT: generación del token, validación en el middleware y manejo de expiración',
                    'Diseñar respuestas consistentes: estructura estándar con campos status, data, message y errors',
                    'Manejar errores correctamente usando los códigos de estado HTTP apropiados (400, 401, 403, 404, 422, 500)',
                    'Utilizar herramientas de prueba como Postman o Insomnia para probar endpoints en todas sus variantes',
                    'Documentar la API con OpenAPI/Swagger: describir cada endpoint, sus parámetros, cuerpo de petición y posibles respuestas',
                    'Aplicar validación de datos de entrada en el servidor para prevenir errores e inyecciones',
                    'Implementar paginación en endpoints que devuelven listas de recursos (?page=1&limit=10)',
                    'Conocer el concepto de versionado de APIs y su importancia para mantener compatibilidad con clientes existentes',
                    'Configurar CORS correctamente para permitir el consumo de la API desde aplicaciones frontend en diferentes dominios'
                ]
            }
        ]
    },
    'U4': null
};

// PDFs por unidad (configuración)
const pdfsPorUnidad = {
    'U1': [
        { nombre: 'Introducción a Servicios Web', archivo: 'pdfs/U1/introduccion_servicios.pdf' },
    ],
    'U2': [
        { nombre: 'Arquitectura REST', archivo: 'pdfs/U2/arquitectura_rest.pdf' },
        { nombre: 'Protocolos de Comunicación', archivo: 'pdfs/U2/protocolos.pdf' },
        { nombre: 'Implementación de API REST', archivo: 'pdfs/U2/api_rest.pdf' }
    ],
    'U3': [
        { nombre: 'Desarrollo Backend', archivo: 'pdfs/U3/backend.pdf' },
        { nombre: 'Bases de Datos y APIs', archivo: 'pdfs/U3/bd_apis.pdf' },
        { nombre: 'Proyecto API Completa', archivo: 'pdfs/U3/proyecto_api.pdf' }
    ],
    'U4': [
        { nombre: 'Despliegue de Aplicaciones', archivo: 'pdfs/U4/despliegue.pdf' },
        { nombre: 'Seguridad en APIs', archivo: 'pdfs/U4/seguridad.pdf' },
        { nombre: 'Proyecto Final', archivo: 'pdfs/U4/proyecto_final.pdf' }
    ]
};

// ========== NAVEGACIÓN PRINCIPAL ==========
function navegarA(seccion) {
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(s => s.classList.remove('active'));
    
    const seccionElemento = document.getElementById(`seccion-${seccion}`);
    if (seccionElemento) {
        seccionElemento.classList.add('active');
    }
    
    const botones = document.querySelectorAll('.nav-btn');
    botones.forEach(btn => btn.classList.remove('active'));
    
    const botonActivo = document.getElementById(`btn-${seccion}`);
    if (botonActivo) {
        botonActivo.classList.add('active');
    }
}

// ========== MENÚ MÓVIL ==========
function toggleMenu() {
    const navMobile = document.getElementById('navMobile');
    navMobile.classList.toggle('active');
}

// ========== ABRIR UNIDAD ==========
function abrirUnidad(unidad) {
    unidadActual = unidad;
    
    document.getElementById('seccion-inicio').classList.remove('active');
    document.getElementById('seccion-unidades').classList.add('active');
    
    document.getElementById('unidadTitulo').textContent = `Unidad ${unidad.replace('U', '')}`;
    document.getElementById('unidadDescripcion').textContent = nombresUnidades[unidad];
    document.getElementById('evidenciaTitulo').textContent = `${unidadActual} - Evidencias`;
    
    mostrarContenidoUnidad();
    mostrarPDFsDisponibles();
}

// ========== VOLVER A INICIO ==========
function volverInicio() {
    document.getElementById('seccion-unidades').classList.remove('active');
    document.getElementById('seccion-inicio').classList.add('active');
    unidadActual = '';
}

// ========== MOSTRAR CONTENIDO DE UNIDAD (TEMAS + SABER) ==========
function mostrarContenidoUnidad() {
    const contenido = contenidoPorUnidad[unidadActual];
    const contenidoSection = document.getElementById('contenidoUnidad');

    if (!contenido) {
        contenidoSection.style.display = 'none';
        return;
    }

    let html = '';

    // ---- TEMAS ----
    if (contenido.temas && contenido.temas.length > 0) {
        html += `
        <div class="bloque-seccion">
            <div class="bloque-header temas-header-color">
                <span class="bloque-icono">&#128218;</span>
                <div>
                    <h4 class="bloque-titulo">Temas de la Unidad</h4>
                    <p class="bloque-subtitulo">Contenidos temáticos desarrollados en esta unidad</p>
                </div>
            </div>
            <div class="bloque-body">
        `;

        contenido.temas.forEach((tema, i) => {
            html += `
            <div class="tema-card">
                <div class="tema-card-header" onclick="toggleCard('tema-${i}')">
                    <div class="tema-card-titulo">
                        <span class="tema-numero">${i + 1}</span>
                        <span>${tema.titulo}</span>
                    </div>
                    <span class="toggle-icon" id="icon-tema-${i}">&#9660;</span>
                </div>
                <div class="tema-card-body" id="tema-${i}">
                    <p class="tema-descripcion">${tema.descripcion}</p>
                    <div class="conceptos-grid">
                        ${tema.conceptos.map(c => `
                            <div class="concepto-item">
                                <div class="concepto-nombre">&#128312; ${c.nombre}</div>
                                <div class="concepto-def">${c.definicion}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            `;
        });

        html += `</div></div>`;
    }

    // ---- SABER ----
    if (contenido.saber && contenido.saber.length > 0) {
        html += `
        <div class="bloque-seccion">
            <div class="bloque-header saber-header-color">
                <span class="bloque-icono">&#127919;</span>
                <div>
                    <h4 class="bloque-titulo">Indicaciones del SABER</h4>
                    <p class="bloque-subtitulo">Agregar los siguientes temas al Portafolio Web</p>
                </div>
            </div>
            <div class="bloque-body">
        `;

        contenido.saber.forEach((item, i) => {
            html += `
            <div class="saber-card">
                <div class="saber-card-header" onclick="toggleCard('saber-${i}')">
                    <div class="saber-card-titulo">
                        <span class="saber-badge">&#9989;</span>
                        <span>${item.indicacion}</span>
                    </div>
                    <span class="toggle-icon" id="icon-saber-${i}">&#9660;</span>
                </div>
                <div class="saber-card-body" id="saber-${i}">
                    <p class="saber-descripcion">${item.descripcion}</p>
                    <div class="criterios-lista">
                        <p class="criterios-titulo">Criterios de evaluación:</p>
                        ${item.criterios.map(c => `
                            <div class="criterio-item">
                                <span class="criterio-check">&#9670;</span>
                                <span>${c}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            `;
        });

        html += `</div></div>`;
    }

    contenidoSection.innerHTML = html;
    contenidoSection.style.display = 'block';
}

// ========== TOGGLE TARJETAS EXPANDIBLES ==========
function toggleCard(id) {
    const body = document.getElementById(id);
    const icon = document.getElementById('icon-' + id);
    const isOpen = body.classList.contains('open');
    body.classList.toggle('open', !isOpen);
    if (icon) icon.innerHTML = isOpen ? '&#9660;' : '&#9650;';
}

// ========== MOSTRAR PDFs DISPONIBLES ==========
function mostrarPDFsDisponibles() {
    const pdfs = pdfsPorUnidad[unidadActual] || [];
    const listaArchivos = document.getElementById('listaArchivos');
    
    if (pdfs.length === 0) {
        listaArchivos.innerHTML = '<p class="no-archivos">No hay documentos PDF para esta unidad</p>';
        return;
    }
    
    let html = '<div class="archivos-container">';
    pdfs.forEach((pdf) => {
        html += `
            <div class="archivo-item" onclick="abrirPdfModal('${pdf.archivo}', '${pdf.nombre}')">
                <div class="archivo-icon">&#128196;</div>
                <div class="archivo-info">
                    <div class="archivo-nombre">${pdf.nombre}</div>
                    <div class="archivo-detalles">PDF &bull; Click para visualizar</div>
                </div>
                <div class="archivo-ver">
                    <span class="btn-ver">&#128065;&#65039; Ver</span>
                </div>
            </div>
        `;
    });
    html += '</div>';
    listaArchivos.innerHTML = html;
}

// ========== ABRIR MODAL PDF ==========
function abrirPdfModal(rutaPdf, nombrePdf) {
    pdfActual = rutaPdf;
    const modal = document.getElementById('pdfModal');
    const pdfViewer = document.getElementById('pdfViewer');
    const modalTitle = document.getElementById('pdfModalTitle');
    modalTitle.textContent = nombrePdf;
    pdfViewer.src = rutaPdf;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ========== CERRAR MODAL PDF ==========
function cerrarPdfModal() {
    const modal = document.getElementById('pdfModal');
    const pdfViewer = document.getElementById('pdfViewer');
    modal.classList.remove('active');
    pdfViewer.src = '';
    pdfActual = '';
    document.body.style.overflow = 'auto';
}

// ========== DESCARGAR PDF ACTUAL ==========
function descargarPdfActual() {
    if (pdfActual) {
        const link = document.createElement('a');
        link.href = pdfActual;
        link.download = pdfActual.split('/').pop();
        link.click();
    }
}

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function() {
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const modal = document.getElementById('pdfModal');
            if (modal && modal.classList.contains('active')) cerrarPdfModal();
        }
    });
    
    const pdfModal = document.getElementById('pdfModal');
    if (pdfModal) {
        pdfModal.addEventListener('click', function(event) {
            if (event.target === pdfModal) cerrarPdfModal();
        });
    }
    
    console.log('Portafolio de Evidencias cargado correctamente');
});

// ========== CERRAR MENÚ MÓVIL AL HACER CLICK FUERA ==========
document.addEventListener('click', function(event) {
    const navMobile = document.getElementById('navMobile');
    const menuToggle = document.getElementById('menuToggle');
    if (navMobile && menuToggle) {
        if (!navMobile.contains(event.target) && !menuToggle.contains(event.target)) {
            navMobile.classList.remove('active');
        }
    }
});