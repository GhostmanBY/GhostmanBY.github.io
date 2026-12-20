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
  parrafos?: string[];
  items?: string[];
}

export interface Proyecto {
  slug: string;
  contexto: string;
  nombre: string;
  statement: string;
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
    contexto: 'Beemore · Agro apícola',
    nombre: 'Appi.AR',
    statement: 'Gestión apícola de campo, del teléfono al dashboard.',
    resumen:
      'Producto de Beemore para gestionar una explotación apícola: la app registra el trabajo de campo y el dashboard web lo ordena.',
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
          'Appi.AR es el producto de Beemore para gestionar una explotación apícola. La app móvil registra el trabajo en el campo —incluso sin conexión— y el dashboard web lo organiza en apiarios, colmenas, producción y reportes.',
        ],
      },
      {
        titulo: 'Mi trabajo',
        parrafos: [
          'Desarrollé las tres piezas del producto. En la app móvil trabajé relevamientos, cosecha, sanidad y tambores, con fotos, videos, ubicación y modo offline; en el dashboard, apiarios, producción, reportes y exportación a Excel en tres idiomas; y en la API, autenticación, datos del negocio y reportes programados.',
        ],
      },
      {
        titulo: 'Decisiones técnicas',
        parrafos: [
          'API en FastAPI por capas, con Firebase Admin, Firestore, reportes XLSX y pruebas con pytest. Dashboard con React, TanStack Query, MUI, Leaflet y Recharts.',
        ],
      },
      {
        titulo: 'Resultado',
        parrafos: [
          'En producción. Obtuvo el 3.er premio en el Concurso Latinoamericano de Innovaciones e Inventos Apícolas (FILAPI 2026).',
        ],
      },
    ],
  },
  {
    slug: 'blackfire',
    contexto: 'E-commerce · Tienda online',
    nombre: 'Blackfire',
    statement: 'Un e-commerce completo, migrado de Django a FastAPI.',
    resumen:
      'Tienda online completa: catálogo, pagos con Mercado Pago, envíos y panel de administración.',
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
          'Blackfire es una tienda online completa: vende, cobra con Mercado Pago, gestiona envíos y devoluciones, y administra productos, pedidos y reportes desde su propio panel.',
        ],
      },
      {
        titulo: 'Mi trabajo',
        parrafos: [
          'Trabajé en toda la tienda: el frontend con React, Vite, Tailwind y Radix UI, el backend con FastAPI y PostgreSQL para catálogo, órdenes, pagos, envíos y scraping mayorista, y la migración de Django a FastAPI sobre la misma base, con rollback documentado.',
        ],
      },
      {
        titulo: 'Decisiones técnicas',
        parrafos: [
          'Pagos con SDK de Mercado Pago y webhooks; auth con JWT, refresh token y Argon2. Deploy con systemd, Nginx y healthcheck.',
        ],
      },
    ],
  },
];
