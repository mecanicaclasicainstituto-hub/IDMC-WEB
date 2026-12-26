# Sistema de Amigos y Perfiles de Usuarios - IDMC

## 📋 Descripción

Sistema completo de gestión de perfiles de usuarios, búsqueda de usuarios y solicitudes de amistad en tiempo real para la plataforma IDMC. Permite a los usuarios:

- ✅ Ver perfiles de otros usuarios (en línea y desconectados)
- ✅ Buscar usuarios por nombre o usuario
- ✅ Enviar solicitudes de amistad
- ✅ Aceptar o rechazar solicitudes
- ✅ Ver lista de amigos
- ✅ Ver estado en línea de otros usuarios
- ✅ Actualizar perfil personal

## 🏗️ Arquitectura

### Base de Datos

**Tablas principales:**

1. **users** - Perfil de usuarios con información extendida
   - Firebase UID, username, email, nombre completo
   - Bio, avatar, imagen de portada
   - Contador de cursos completados/en progreso
   - Estado en línea y última conexión

2. **friend_requests** - Solicitudes de amistad
   - De/hacia usuario ID
   - Estado: pending, accepted, rejected, blocked
   - Mensaje opcional

3. **friendships** - Amistades confirmadas (bidireccional)
   - Usuario 1 y Usuario 2

4. **blocked_users** - Usuarios bloqueados
   - ID del bloqueador y bloqueado

### APIs Netlify Functions

```
GET  /.netlify/functions/get-users              - Buscar usuarios
GET  /.netlify/functions/get-user-profile       - Obtener perfil específico
GET  /.netlify/functions/get-friends            - Listar amigos del usuario
GET  /.netlify/functions/get-friend-requests    - Obtener solicitudes pendientes
POST /.netlify/functions/send-friend-request    - Enviar solicitud de amistad
POST /.netlify/functions/respond-friend-request - Aceptar/rechazar solicitud
PUT  /.netlify/functions/update-user-profile    - Actualizar perfil
```

### Frontend

- **friend-system.js** - Librería cliente para manejar la API
- **explore-usuarios.html** - Página principal de exploración
- **explore-users.js** - Lógica de interfaz de usuario

## 🚀 Instalación

### 1. Actualizar Base de Datos

```bash
# Ejecutar migración
npm run db:migrate

# O si usas Drizzle Kit
drizzle-kit push:pg
```

### 2. Verificar Schema

Asegúrate de que el archivo `db/schema.ts` contenga todas las tablas nuevas.

### 3. Integrar en la Aplicación

#### En tu HTML principal (index.html, home.html, etc.):

```html
<!-- Al final del body -->
<script src="friend-system.js"></script>
```

#### Para acceder desde cualquier página:

```javascript
// Inicializar
await friendSystemManager.init(currentUser.uid);

// Usar funciones
const users = await friendSystemManager.searchUsers("Juan");
const profile = await friendSystemManager.getUserProfile(userId);
await friendSystemManager.sendFriendRequest(toUserId, "Hola!");
```

## 📄 Páginas Principales

### Explorar Usuarios (`explore-usuarios.html`)

Página completa con:
- Búsqueda de usuarios
- Visualización de perfiles en tarjetas
- Modal de perfil detallado
- Pestaña de amigos
- Pestaña de solicitudes pendientes
- Notificaciones de solicitudes

**Acceso:**
```html
<a href="explore-usuarios.html">Explorar Comunidad</a>
```

## 🔌 Funciones API Disponibles

### `searchUsers(searchTerm, limit, offset)`

Busca usuarios por nombre o usuario.

```javascript
const users = await friendSystemManager.searchUsers("Juan", 20, 0);
// Retorna: Array de usuarios
```

### `getUserProfile(userId)`

Obtiene el perfil completo de un usuario.

```javascript
const profile = await friendSystemManager.getUserProfile("user-id-123");
// Retorna: Objeto usuario con todos los detalles
```

### `sendFriendRequest(toUserId, message)`

Envía una solicitud de amistad.

```javascript
await friendSystemManager.sendFriendRequest("user-id-456", "¡Hola!");
```

### `respondToFriendRequest(requestId, action)`

Responde a una solicitud (accept/reject).

```javascript
await friendSystemManager.respondToFriendRequest("request-id", "accept");
```

### `getFriendRequests()`

Obtiene todas las solicitudes pendientes.

```javascript
const requests = await friendSystemManager.getFriendRequests();
```

### `getFriends()`

Obtiene la lista de amigos del usuario actual.

```javascript
const friends = await friendSystemManager.getFriends();
```

### `updateUserProfile(profileData)`

Actualiza el perfil del usuario.

```javascript
await friendSystemManager.updateUserProfile({
  bio: "Ingeniero apasionado",
  avatar: "https://...",
  fullName: "Juan Pérez",
  coursesCompleted: 5,
  coursesInProgress: 2,
  isOnline: true
});
```

### `setUserOnlineStatus(isOnline)`

Actualiza el estado en línea del usuario.

```javascript
await friendSystemManager.setUserOnlineStatus(true);
```

## 🎨 Componentes UI

### Tarjeta de Usuario

```html
<div class="user-card">
  <div class="user-card-cover"></div>
  <img class="user-card-avatar" src="avatar.jpg" />
  <div class="user-card-name">Juan Pérez</div>
  <div class="user-card-username">@juanperez</div>
  <div class="user-card-bio">Ingeniero pasionado</div>
  <div class="user-card-stats">
    <!-- Cursos completados/en progreso -->
  </div>
  <div class="status-badge online">En línea</div>
</div>
```

### Modal de Perfil

Muestra información detallada con:
- Avatar grande
- Nombre y usuario
- Estado en línea
- Biografía
- Estadísticas de cursos
- Botones de acción (Agregar amigo, etc.)

## 🔐 Seguridad

- ✅ Validación de autenticación Firebase
- ✅ Protección contra solicitudes duplicadas
- ✅ Bloqueo de auto-solicitudes
- ✅ Manejo de usuarios bloqueados
- ✅ Sanitización de entrada HTML
- ✅ Manejo seguro de errores

## 📊 Estados

### Usuario
- `isOnline: boolean` - En línea actualmente
- `lastSeen: timestamp` - Última conexión registrada

### Solicitud de Amistad
- `pending` - Esperando respuesta
- `accepted` - Amistad confirmada
- `rejected` - Rechazada
- `blocked` - Usuario bloqueado

## 🎯 Funcionalidades Adicionales

### Auto-actualización de Estado

El sistema actualiza automáticamente:
- Estado en línea al entrar a la página
- Última conexión al salir
- Detecta cambios de visibilidad

```javascript
// Se llama automáticamente
friendSystemManager.setUserOnlineStatus(true);  // Al cargar
friendSystemManager.setUserOnlineStatus(false); // Al salir
```

### Notificaciones

El icono de campana muestra:
- Badge con cantidad de solicitudes pendientes
- Actualización en tiempo real

### Búsqueda Mejorada

- Búsqueda en nombre completo y usuario
- Paginación automática
- Excluye al usuario actual
- Case-insensitive

## 📱 Responsive Design

El sistema es completamente responsive:
- Tablets (768px+)
- Móviles (320px+)
- Desktop (1200px+)

Grid de usuarios se adapta automáticamente:
```css
grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))
```

## 🐛 Troubleshooting

### "Usuario no encontrado"
- Verifica que el ID del usuario sea válido
- Asegúrate de que esté registrado en la base de datos

### "Error al enviar solicitud"
- Comprueba que no exista una solicitud pendiente
- Verifica que no esté bloqueado

### "Perfiles no cargan"
- Revisa que Firebase esté correctamente configurado
- Verifica permisos de base de datos en Netlify

## 📝 Configuración Firebase

Asegúrate de tener habilitadas estas reglas:

```json
{
  "rules": {
    "users": {
      ".read": "auth != null",
      ".write": "auth.uid === $uid"
    }
  }
}
```

## 🔄 Actualizar Perfil Usuario

Integra en tu página de perfil:

```javascript
// Al guardar cambios
await friendSystemManager.updateUserProfile({
  fullName: document.getElementById("fullName").value,
  bio: document.getElementById("bio").value,
  avatar: avatarUrl,
  coursesCompleted: 5
});
```

## 📚 Ejemplos de Uso

### Integración Completa

```javascript
// 1. Inicializar al cargar la página
firebase.auth().onAuthStateChanged(async (user) => {
  if (user) {
    await friendSystemManager.init(user.uid);
    
    // 2. Cargar datos del usuario
    const profile = await friendSystemManager.getUserProfile(user.uid);
    
    // 3. Buscar amigos
    const friends = await friendSystemManager.getFriends();
    
    // 4. Ver solicitudes
    const requests = await friendSystemManager.getFriendRequests();
  }
});

// 5. Enviar solicitud de amistad
function sendRequest(userId) {
  friendSystemManager.sendFriendRequest(userId, "¡Hola!")
    .then(() => alert("Solicitud enviada"))
    .catch(err => alert("Error: " + err.message));
}

// 6. Responder solicitud
function acceptRequest(requestId) {
  friendSystemManager.respondToFriendRequest(requestId, "accept")
    .then(() => location.reload())
    .catch(err => alert("Error: " + err.message));
}
```

## 🎉 ¡Listo!

El sistema está completamente configurado. Los usuarios pueden ahora:
1. Explorar otros usuarios
2. Ver perfiles detallados
3. Enviar solicitudes de amistad
4. Gestionar amigos
5. Ver quién está en línea

¡Disfruta tu nueva funcionalidad social! 🚀
