# Sistema de Votación Electoral - La Unión

Una aplicación web completa para la gestión de procesos electorales, diseñada para administradores y registradores de votación.

## 🚀 Características Principales

### Para Administradores
- **Panel de Control**: Interfaz intuitiva para gestionar todo el proceso electoral
- **Gestión de Candidatos**: Registro y administración de candidatos y partidos
- **Gestión de Lugares**: Configuración de puntos de votación por sector/ciudad
- **Resultados en Tiempo Real**: Dashboard con estadísticas actualizadas automáticamente
- **Exportación de Datos**: Generación de reportes en formato CSV

### Para Registradores
- **Autenticación Segura**: Sistema de login con validación de credenciales
- **Registro de Votos**: Interfaz optimizada para capturar votos rápidamente
- **Geolocalización**: Registro automático de coordenadas GPS
- **Validación de Duplicados**: Prevención de votos duplicados por persona y lugar
- **Interfaz Responsiva**: Funciona en tablets, smartphones y desktops

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 19** - Biblioteca de interfaz de usuario
- **React Router 7** - Navegación entre páginas
- **Vite** - Entorno de desarrollo rápido
- **Lucide React** - Iconos modernos
- **React Toastify** - Notificaciones al usuario
- **BcryptJS** - Encriptación de contraseñas

### Backend & Base de Datos
- **Supabase** - Base de datos PostgreSQL en la nube
- **Real-time Subscriptions** - Actualizaciones en tiempo real
- **Row Level Security** - Seguridad a nivel de fila

### Estilos
- **CSS3** - Estilos personalizados y responsivos
- **Gradient Design** - Interfaz moderna y atractiva
- **Mobile First** - Diseño optimizado para móviles

## 📋 Requisitos del Sistema

### Para el Desarrollo
- Node.js 18+ 
- npm o yarn
- Acceso a Supabase (para la base de datos)

### Para la Producción
- Conexión a internet estable
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Acceso a geolocalización (para registro de coordenadas)

## 🚀 Instalación y Configuración

### 1. Clonar el Repositorio
```bash
git clone <url-del-repositorio>
cd encuesta-electoral-la-union
```

### 2. Instalar Dependencias
```bash
npm install
```

### 3. Configurar Variables de Entorno
Crear un archivo `.env.local` en la raíz del proyecto:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Configurar Base de Datos
Ejecutar el script `database-schema.sql` en tu base de datos Supabase para crear:
- Tablas con relaciones y restricciones
- Índices para mejor performance
- Vistas para estadísticas
- Datos de muestra para pruebas

### 5. Iniciar el Desarrollo
```bash
npm run dev
```

## 🏗️ Estructura del Proyecto

```
src/
├── components/           # Componentes reutilizables
│   ├── ToastProvider.jsx # Sistema de notificaciones
│   ├── LoadingSpinner.jsx # Indicadores de carga
│   ├── ConfirmationModal.jsx # Modales de confirmación
│   └── EnhancedNavbar.jsx # Barra de navegación
├── pages/               # Páginas principales
│   ├── EnhancedPanelVotacion.jsx # Panel de votación principal
│   ├── EnhancedVerResultados.jsx # Dashboard de resultados
│   ├── CargarCandidatos.jsx # Gestión de candidatos
│   ├── CargarLugares.jsx # Gestión de lugares
│   └── RegistroManual.jsx # Registro de administradores
├── lib/                 # Lógica de negocio
│   ├── supabase.js      # Configuración de Supabase
│   └── auth.js         # Autenticación y validación
├── App.jsx             # Componente principal
├── App.css             # Estilos principales
└── main.jsx           # Punto de entrada
```

## 🔐 Seguridad Implementada

### Autenticación
- **Encriptación de Contraseñas**: bcrypt con 12 rounds
- **Validación de Credenciales**: Comparación segura de hashes
- **Sesiones Seguras**: No se almacenan contraseñas en texto plano

### Validación de Datos
- **Validación Frontend**: Validación en tiempo real de formularios
- **Validación Backend**: Restricciones en la base de datos
- **Prevención de Duplicados**: Claves únicas para evitar votos duplicados

### Seguridad de la Base de Datos
- **Relaciones Referenciales**: Claves foráneas para integridad de datos
- **Restricciones de Unicidad**: Evita votos duplicados
- **Índices Optimizados**: Mejor performance en consultas

## 📊 Base de Datos

### Tablas Principales

#### `registradores` (Administradores)
- Gestión de usuarios con permisos de administración
- Contraseñas encriptadas
- Registro de actividad

#### `candidates` (Candidatos)
- Información de candidatos y partidos
- Relación con votos registrados

#### `locations` (Lugares de Votación)
- Puntos de votación por sector/ciudad
- Dirección y detalles del lugar

#### `responses` (Votos)
- Registro de cada voto con geolocalización
- Relación con administrador que registró el voto
- Prevención de duplicados

### Vistas Importantes

#### `results_summary`
- Resumen de resultados por candidato
- Porcentajes de votación
- Ordenamiento por cantidad de votos

#### `voting_statistics`
- Estadísticas generales del proceso
- Conteo de votantes, ubicaciones y administradores
- Rango de tiempo de votación

## 🎨 Interfaz de Usuario

### Diseño Moderno
- **Colores**: Gradientes azules con acentos dorados
- **Tipografía**: Sistema de tipografía limpia y legible
- **Espaciado**: Márgenes y paddings consistentes
- **Iconografía**: Iconos de Lucide para mejor UX

### Experiencia de Usuario
- **Carga de Datos**: Spinners y estados de carga
- **Notificaciones**: Toasts para feedback inmediato
- **Confirmaciones**: Modales para acciones críticas
- **Validación**: Mensajes de error claros y útiles

### Responsive Design
- **Mobile First**: Optimizado para dispositivos móviles
- **Tablet**: Interfaz adaptada para tablets
- **Desktop**: Experiencia completa en escritorio
- **Touch Friendly**: Botones grandes y táctiles

## 🔧 Personalización

### Temas de Color
Modificar los colores en `src/App.css`:
```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --accent-color: #ffd700;
}
```

### Textos y Etiquetas
Editar los textos en los componentes según necesidades locales:
- Nombres de campos
- Mensajes de error
- Textos de botones
- Títulos y encabezados

### Funcionalidades Adicionales
- **Exportación PDF**: Añadir generación de reportes PDF
- **Gráficos**: Integrar librerías de gráficos para visualización
- **Filtros Avanzados**: Filtros por fecha, sector, etc.
- **Roles de Usuario**: Diferentes niveles de permisos

## 🚀 Despliegue en Producción

### Build para Producción
```bash
npm run build
```

### Servidor Web
La aplicación puede ser servida en cualquier servidor web estático:
- Netlify
- Vercel
- AWS S3 + CloudFront
- GitHub Pages
- Servidor Apache/Nginx

### Configuración SSL
- **HTTPS Obligatorio**: Para funcionalidad de geolocalización
- **Dominio Personalizado**: Configurar en el proveedor de hosting
- **Certificados SSL**: Let's Encrypt o certificados del proveedor

## 🐛 Resolución de Problemas

### Problemas Comunes

#### Geolocalización no funciona
- **Causa**: No se permite el acceso a la ubicación
- **Solución**: Verificar permisos del navegador y usar HTTPS

#### Errores de conexión a Supabase
- **Causa**: Variables de entorno incorrectas
- **Solución**: Verificar URL y API Key en `.env.local`

#### Votos duplicados
- **Causa**: Mismo apellido en mismo lugar
- **Solución**: Validar con nombres completos o DNI

### Logs y Debugging
- **Console Logs**: Mensajes de error detallados
- **Toast Notifications**: Feedback al usuario
- **Validación Frontend**: Errores en tiempo real

## 📞 Soporte Técnico

### Contacto
Para soporte técnico o consultas sobre la implementación:
- Documentación detallada en este README
- Comentarios en el código fuente
- Issues en el repositorio (si aplica)

### Actualizaciones
- Mantener dependencias actualizadas
- Monitorear seguridad de Supabase
- Actualizar a nuevas versiones de React

## 📄 Licencia

Este proyecto es de código abierto y puede ser utilizado según las necesidades del proceso electoral. Se recomienda mantener los créditos de desarrollo y contribuir con mejoras.

---

**Desarrollado con ❤️ para el proceso electoral de La Unión**