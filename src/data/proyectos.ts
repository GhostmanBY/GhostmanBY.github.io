import type { ImageMetadata } from 'astro';

import appiarBeemore from '../assets/capturas/appiar-beemore.png';
import appiarApiarios from '../assets/capturas/appiar-apiarios.png';
import appiarDetalle from '../assets/capturas/appiar-detalle.png';
import appiarMobileInicio from '../assets/capturas/appiar-mobile/appiar-mobile-inicio.jpg';
import appiarMobileTambores from '../assets/capturas/appiar-mobile/appiar-mobile-tambores.jpg';
import appiarMobileRelevamiento from '../assets/capturas/appiar-mobile/appiar-mobile-relevamiento.jpg';
import blackfireFaq from '../assets/capturas/blackfire-faq.png';
import blackfireLogin from '../assets/capturas/blackfire-login.png';
import blackfireRegister from '../assets/capturas/blackfire-register.png';

export type Hilo = 'beemore' | 'blackfire';

export interface Captura {
  src: ImageMetadata;
  alt: string;
  pie: string;
  marco: 'navegador' | 'ninguno' | 'movil';
  /** Texto corto en la barra del marco de navegador. */
  marcoLabel?: string;
}

export interface Bloque {
  titulo: string;
  parrafos: string[];
  items?: string[];
}

export interface Proyecto {
  slug: string;
  indice: string;
  contexto: string;
  nombre: string;
  statement: string;
  ledger: string;
  resumen: string;
  estado: 'En producción';
  anio: string;
  rol: string;
  hilo: Hilo;
  enlace: { label: string; href: string };
  capturas: {
    principal: Captura;
    secundarias: Captura[];
    mobile?: Captura[];
  };
  bloques: Bloque[];
}

export const proyectos: Proyecto[] = [
  {
    slug: 'appiar',
    indice: '01',
    contexto: 'Beemore · Agro apícola',
    nombre: 'Appi.AR',
    statement: 'Gestión apícola de campo, del teléfono al dashboard.',
    ledger: 'App móvil, dashboard y API para gestión apícola.',
    resumen:
      'Appi.AR es el producto de Beemore para gestionar una explotación apícola: la app móvil registra el trabajo en el campo y el dashboard web lo ordena en apiarios, colmenas, tambores y producción.',
    estado: 'En producción',
    anio: '2026',
    rol: 'Móvil · Frontend · Backend · Datos',
    hilo: 'beemore',
    enlace: { label: 'beemore.com.ar', href: 'https://beemore.com.ar/' },
    capturas: {
      principal: {
        src: appiarBeemore,
        alt: 'Portada de beemore.com.ar con el logo de Beemore, el título "Beemore Consultores Agro Apícolas" sobre una foto de panal y un teléfono con la marca Beemore.',
        pie: 'Beemore · Portada del sitio institucional en beemore.com.ar.',
        marco: 'navegador',
        marcoLabel: 'beemore.com.ar',
      },
      secundarias: [
        {
          src: appiarApiarios,
          alt: 'Listado de apiarios en Appi.AR con salud, semáforo, cantidad de colmenas, último relevamiento y estado de sincronización.',
          pie: 'Apiarios · Salud, colmenas, último relevamiento y sincronización.',
          marco: 'navegador',
          marcoLabel: 'Appi.AR · Apiarios',
        },
        {
          src: appiarDetalle,
          alt: 'Detalle de un apiario en Appi.AR con gráficos de mortalidad y cobertura de abejas, y tabla de relevamientos.',
          pie: 'Detalle · Mortalidad, cobertura de abejas e historial de relevamientos.',
          marco: 'navegador',
          marcoLabel: 'Appi.AR · Detalle de apiario',
        },
      ],
      mobile: [
        {
          src: appiarMobileInicio,
          alt: 'Pantalla de inicio de la app Appi.AR con la lista de Mis Apiarios y Apiarios Compartidos, y accesos a Perfil, Tambores y Video.',
          pie: 'App móvil · Inicio: apiarios propios y compartidos.',
          marco: 'movil',
        },
        {
          src: appiarMobileTambores,
          alt: 'Pantalla Mis tambores de la app Appi.AR con tambores ofertados, sin asignar y su ubicación.',
          pie: 'App móvil · Tambores: estado y ubicación.',
          marco: 'movil',
        },
        {
          src: appiarMobileRelevamiento,
          alt: 'Pantalla de Relevamiento de la app Appi.AR con campos de datos, selección de sanidad —VARROA, Nosemosis, Loque Americana, Loque Europea, Cria Yesificada y Otros— y observaciones.',
          pie: 'App móvil · Relevamiento: datos y sanidad.',
          marco: 'movil',
        },
      ],
    },
    bloques: [
      {
        titulo: 'Qué es',
        parrafos: [
          'Appi.AR es el producto de Beemore para el trabajo apícola de campo. La app móvil permite cargar relevamientos, cosechas, multiplicaciones y sanidad directamente en el apiario, con fotos, videos y ubicación; el dashboard web reúne esa información para seguir apiarios, colmenas, tambores, producción de miel y reportes.',
          'El sistema se compone de una app móvil en Flutter, un dashboard web en React y una API REST en FastAPI con Firestore. La app está pensada para trabajar en el campo, incluso sin conexión, y el panel incluye soporte de tres idiomas (español, inglés e italiano). El producto está en producción y se presenta en beemore.com.ar.',
        ],
      },
      {
        titulo: 'Mi trabajo',
        parrafos: [
          'Trabajé en las tres piezas del producto: la app móvil, el dashboard web y la API REST. En todas desarrollé funcionalidades completas, de la interfaz a la persistencia:',
        ],
        items: [
          'App móvil: relevamientos, cosecha, multiplicación, sanidad, tambores y apiarios compartidos, con captura de fotos y videos, geolocalización y cálculo de colmenas.',
          'Modo offline: detección de conectividad real, cola de cambios pendientes, reintento y sincronización al reconectar o abrir la app, incluyendo archivos multimedia pendientes.',
          'Dashboard web: módulos de perfil, dashboard, apiarios, producción de miel, tambores y compartidos, con soporte de español, inglés e italiano.',
          'Paneles y reportes: resumen de apiarios y colmenas, alertas de salud, gráficos de evolución, reportes, reportes programados y exportación a Excel.',
          'API REST: autenticación y usuarios, apiarios, tambores, producción, compartidos, dashboard, reportes, reportes programados y exportación.',
          'Integración del dashboard con la API mediante Axios y TanStack Query, con manejo de estados de carga y error.',
        ],
      },
      {
        titulo: 'Decisiones técnicas',
        parrafos: [
          'La API está organizada por capas —Router, Controller, Service y Repository— con interfaces entre ellas para poder probar y reemplazar piezas sin tocar los controladores. Los reportes programados y la exportación generan archivos XLSX con openpyxl, y la API usa Firebase Admin para autenticación y acceso a Firestore.',
          'El dashboard usa React y TypeScript con TanStack Query para el estado del servidor, MUI para los componentes, Leaflet para los mapas y Recharts para los gráficos. La API se sirve con Gunicorn y Uvicorn sobre Python 3.12, con SlowAPI para limitar peticiones, Resend para correo y un Dockerfile para el entorno.',
        ],
        items: [
          'Pruebas de API con pytest y httpx, más una colección de Bruno para verificar los endpoints manualmente.',
          'Manejo de errores centralizado con correlation ID para seguir cada petición en los logs.',
          'La app móvil usa Flutter con Firebase y está preparada para trabajar sin conexión: las escrituras y los archivos multimedia quedan como pendientes y se sincronizan al recuperar conectividad, con el estado visible para el usuario.',
        ],
      },
      {
        titulo: 'Resultado',
        parrafos: [
          'Appi.AR está en producción y se presenta públicamente como el producto de Beemore para la gestión apícola: la app, el dashboard y la API están en uso.',
          'El producto obtuvo el 3.er premio en el Concurso Latinoamericano de Innovaciones e Inventos Apícolas (FILAPI 2026).',
        ],
      },
    ],
  },
  {
    slug: 'blackfire',
    indice: '02',
    contexto: 'E-commerce · Tienda online',
    nombre: 'Blackfire',
    statement: 'Un e-commerce completo, migrado de Django a FastAPI.',
    ledger: 'Tienda online, backend y panel de administración.',
    resumen:
      'Blackfire es una tienda online completa: catálogo, carrito, pagos con Mercado Pago, envíos, devoluciones y un panel de administración con inventario, pedidos, cupones y reportes.',
    estado: 'En producción',
    anio: '2026',
    rol: 'Frontend · Backend · Deploy',
    hilo: 'blackfire',
    enlace: { label: 'blackfire.com.ar', href: 'https://blackfire.com.ar/' },
    capturas: {
      principal: {
        src: blackfireFaq,
        alt: 'Página de preguntas frecuentes de Blackfire con buscador y categorías de ayuda.',
        pie: 'Tienda · Preguntas frecuentes con búsqueda y categorías.',
        marco: 'navegador',
        marcoLabel: 'blackfire.com.ar/faq',
      },
      secundarias: [
        {
          src: blackfireLogin,
          alt: 'Pantalla de acceso a Blackfire con correo electrónico y contraseña.',
          pie: 'Cuenta · Inicio de sesión.',
          marco: 'navegador',
          marcoLabel: 'blackfire.com.ar/login',
        },
        {
          src: blackfireRegister,
          alt: 'Pantalla de registro de Blackfire con nombre, correo, teléfono y contraseña.',
          pie: 'Cuenta · Crear cuenta.',
          marco: 'navegador',
          marcoLabel: 'blackfire.com.ar/register',
        },
      ],
    },
    bloques: [
      {
        titulo: 'Qué es',
        parrafos: [
          'Blackfire es una tienda online completa. Del lado público tiene catálogo con categorías, subcategorías y marcas, búsqueda, descuentos, carrito, cupones, wishlist, reseñas, checkout con Mercado Pago, seguimiento de pedidos, devoluciones, blog, comunidad, mayorista y preguntas frecuentes.',
          'Detrás tiene un panel de administración para productos, pedidos, inventario, precios, cupones, envíos, usuarios, marketing, integraciones, reportes y analytics. La tienda está en producción en blackfire.com.ar.',
        ],
      },
      {
        titulo: 'Mi trabajo',
        parrafos: [
          'Participé en las tres capas del producto: la tienda y el panel, el backend y el despliegue.',
        ],
        items: [
          'Frontend: tienda pública, cuenta de usuario y panel de administración —productos, pedidos, inventario, cupones, marketing, reportes y configuración— con React 18, Vite, Tailwind CSS y Radix UI. Incluye checkout, verificación de edad, escáner de códigos de barras y exportación de reportes.',
          'Backend: rutas y servicios de catálogo, carrito, órdenes, pagos, envíos, cupones, wishlist, reseñas, notificaciones, contacto y scraping de catálogo mayorista; modelos con SQLAlchemy 2 y migraciones con Alembic.',
          'Migración y deploy: pasé el backend de Django a FastAPI sobre la misma base PostgreSQL. El deploy corre en siete pasos —backup, API, migración, build del frontend, Nginx, systemd y healthcheck— y deja una salida de rollback a Django.',
        ],
      },
      {
        titulo: 'Decisiones técnicas',
        parrafos: [
          'La migración se hizo sobre la base PostgreSQL existente, sin cambiar el esquema de datos: SQLAdmin reemplazó al admin de Django y el backend viejo quedó detenido como respaldo. Si el healthcheck no responde, el script de rollback restaura el servicio anterior.',
          'Los pagos se integran con el SDK de Mercado Pago y webhooks para confirmar el estado de cada orden. La autenticación usa JWT con refresh token y contraseñas hasheadas con Argon2; el panel y la tienda validan formularios con React Hook Form y Zod.',
        ],
        items: [
          'API con FastAPI, Pydantic v2, SQLAlchemy 2, Alembic, Loguru, pandas y httpx.',
          'Suite de pruebas con pytest sobre autenticación, catálogo, carrito, órdenes, pagos, envíos, cupones, wishlist, reseñas y administración.',
          'Servicio systemd propio (blackfire-fastapi.service), configuración de Nginx y healthcheck local.',
        ],
      },
      {
        titulo: 'Resultado',
        parrafos: [
          'La tienda está en producción con el backend en FastAPI, la migración completada y un procedimiento de deploy y rollback documentado.',
        ],
      },
    ],
  },
];
