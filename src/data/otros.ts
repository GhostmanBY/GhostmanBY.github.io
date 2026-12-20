export interface OtroProyecto {
  nombre: string;
  anio: string;
  lenguaje: string;
  descripcion: string;
  href: string;
}

export const otrosProyectos: OtroProyecto[] = [
  {
    nombre: 'Shadow-Folder',
    anio: '2025',
    lenguaje: 'Python',
    descripcion:
      'Gestor de archivos con interfaz gráfica en PySide6: navegación, copiar y pegar, y búsqueda.',
    href: 'https://github.com/GhostmanBY/Shadow-Folder',
  },
  {
    nombre: 'GenerarDB',
    anio: '2025',
    lenguaje: 'Python',
    descripcion:
      'Wrapper de SQLite para crear tablas, insertar, actualizar, eliminar y consultar con protección contra inyección SQL.',
    href: 'https://github.com/GhostmanBY/GenerarDB',
  },
  {
    nombre: 'Teclado y mouse por WiFi',
    anio: '2026',
    lenguaje: 'Kotlin + Python',
    descripcion:
      'Usa el teléfono como teclado y mouse del PC: app Android y servidor en Python.',
    href: 'https://github.com/GhostmanBY/Keyboard-Mouse-APP',
  },
];
