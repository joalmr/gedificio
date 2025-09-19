# Sistema de Gestión de Reservas de Áreas Comunes

Sistema web para la gestión y reserva de áreas comunes en edificios residenciales y condominios. Permite a administradores, propietarios y residentes gestionar de manera eficiente el uso de espacios compartidos como salas SUM, gimnasios, zonas de parrillas, salas gourmet y más.

## 🏢 Características Principales

### Gestión Multi-Edificio
- Soporte para múltiples edificios desde una sola plataforma
- Administración independiente por edificio
- Control centralizado para superadministradores

### Sistema de Roles y Permisos
- **Superadmin**: Control total del sistema y todos los edificios
- **Admin**: Gestión completa de su edificio específico
- **Propietario**: Gestión propia y de sus inquilinos
- **Residente**: Acceso limitado según permisos otorgados

### Gestión de Áreas Comunes
- Configuración flexible de horarios y disponibilidad
- Reservas por día completo o por horas
- Gestión de juegos específicos dentro de áreas (billar, poker, fulbito)
- Sistema de bloqueos para mantenimiento
- Control de capacidad máxima por área

### Sistema de Reservas Inteligente
- Visualización de disponibilidad en tiempo real
- Validación automática de conflictos
- Reglas configurables de anticipación
- Límites de duración personalizables
- Notificaciones automáticas

## 🛠️ Tecnologías Utilizadas

- **Frontend**: [Astro](https://astro.build/) + [Solid.js](https://www.solidjs.com/)
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
- **Validación**: [Zod](https://zod.dev/)
- **Autenticación**: bcryptjs para hash de contraseñas
- **Lenguaje**: TypeScript

## 📋 Áreas Comunes Soportadas

### Reservas por Día Completo
- **Sala SUM**: Para eventos sociales y familiares
- **Zona de Parrillas**: Para asados y reuniones al aire libre
- **Sala Gourmet**: Para preparación de comidas especiales

### Reservas por Horas
- **Sala de Niños**: Para fiestas infantiles y actividades
- **Gimnasio**: Para rutinas de ejercicio

### Juegos Específicos (dentro de Sala SUM)
- Mesa de Billar
- Mesa de Poker
- Cancha de Fulbito

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 18 o superior)
- pnpm (recomendado) o npm

### Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd edif

# Instalar dependencias
pnpm install

# Ejecutar en modo desarrollo
pnpm dev
```

### Scripts Disponibles

```bash
# Desarrollo
pnpm dev

# Construcción para producción
pnpm build

# Vista previa de la construcción
pnpm preview
```

## 📁 Estructura del Proyecto

```
src/
├── actions/          # Acciones del servidor (login, etc.)
├── collections/      # Datos JSON para desarrollo
├── components/       # Componentes reutilizables
├── layouts/          # Layouts de página
├── middleware.ts     # Middleware de autenticación
├── pages/           # Páginas de la aplicación
├── styles/          # Estilos globales
├── types/           # Definiciones de tipos TypeScript
└── utils/           # Utilidades y validaciones

docs/
├── requerimientos_funcionales.md
├── database_design_reservas.md
└── user_stories_reservas.md
```

## 🔐 Sistema de Autenticación

- Autenticación basada en email/contraseña
- Contraseñas encriptadas con bcryptjs
- Bloqueo temporal después de 5 intentos fallidos
- Gestión de sesiones con timeout automático
- Recuperación de contraseña por email

## 📊 Funcionalidades por Rol

### Superadministrador
- Gestión de edificios y administradores
- Acceso a logs y auditorías
- Configuración de parámetros globales
- Reportes consolidados del sistema

### Administrador de Edificio
- Registro y gestión de propietarios/residentes
- Configuración de áreas comunes y horarios
- Gestión de permisos por usuario
- Bloqueo de áreas para mantenimiento
- Reportes de uso y estadísticas
- Gestión completa de reservas

### Propietario
- Registro de inquilinos
- Gestión de permisos para inquilinos
- Reservas de áreas autorizadas
- Visualización de reservas de inquilinos
- Historial personal de reservas

### Residente/Inquilino
- Reservas según permisos otorgados
- Visualización de disponibilidad
- Gestión de reservas personales
- Consulta de historial

## 📋 Reglas de Negocio

### Reservas
- Anticipación mínima y máxima configurable por área
- Duración mínima y máxima por tipo de reserva
- Validación automática de conflictos de horarios
- Límites de reservas por usuario/mes
- Cancelación con políticas específicas

### Permisos
- Herencia automática de permisos propietario → inquilino
- Restricciones adicionales por propietario
- Límites de horas por día por usuario
- Períodos de validez configurables

## 🔄 Estados del Sistema

### Reservas
- **Pendiente**: Reserva creada, esperando confirmación
- **Confirmada**: Reserva aprobada y activa
- **En Uso**: Reserva en curso
- **Completada**: Reserva finalizada exitosamente
- **Cancelada**: Reserva cancelada por usuario/admin
- **No Show**: Usuario no se presentó

### Usuarios
- **Activo**: Usuario con acceso completo
- **Inactivo**: Usuario temporalmente deshabilitado
- **Bloqueado**: Usuario bloqueado por infracciones

## 📈 Reportes y Estadísticas

- Uso por área común
- Usuarios más activos
- Ingresos por reservas (si aplica)
- Estadísticas de ocupación
- Exportación en PDF/Excel

## 🔧 Configuración Avanzada

### Variables de Entorno
Crear archivo `.env` con:

```env
# Configuración de base de datos
DATABASE_URL=

# Configuración de email
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=

# Configuración de sesiones
SESSION_SECRET=
SESSION_TIMEOUT=
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Para soporte técnico o consultas sobre el sistema, contactar al equipo de desarrollo.

---

**Versión**: 0.0.1  
**Estado**: En Desarrollo  
**Última Actualización**: 2025