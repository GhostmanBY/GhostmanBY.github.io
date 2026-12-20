export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const site = {
  name: 'Nahuel Romero',
  ubicacion: 'Mar del Plata, Argentina',
  email: 'nahuelromero2709@gmail.com',
  github: 'https://github.com/GhostmanBY',
  linkedin: 'https://www.linkedin.com/in/nahuel-romero-778b1a309/',
  descripcion:
    'Portafolio de Nahuel Romero, desarrollador de software: casos reales en producción como Appi.AR (Beemore) y Blackfire. Web, móvil, escritorio y servicios.',
  nav: [
    { label: 'Sobre mí', href: '#sobre-mi', id: 'sobre-mi' },
    { label: 'Productos', href: '#trabajo', id: 'trabajo' },
    { label: 'Proyectos', href: '#proyectos', id: 'proyectos' },
    { label: 'Stack', href: '#stack', id: 'stack' },
    { label: 'Contacto', href: '#contacto', id: 'contacto' },
  ] satisfies NavItem[],
} as const;
