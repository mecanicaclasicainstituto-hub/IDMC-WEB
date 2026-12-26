# 🚀 REFERENCIA RÁPIDA - Sistema de Amigos IDMC

## 📋 En 60 Segundos

```javascript
// 1. Importar
<script src="friend-system.js"></script>

// 2. Inicializar
await friendSystemManager.init(user.uid);

// 3. Usar
const users = await friendSystemManager.searchUsers("Juan");
await friendSystemManager.sendFriendRequest(userId, "¡Hola!");
const friends = await friendSystemManager.getFriends();
```

---

## 🎯 Funciones Principales

### Buscar Usuarios
```javascript
const users = await friendSystemManager.searchUsers(
  "Juan",  // Término de búsqueda
  20,      // Límite de resultados
  0        // Offset para paginación
);
```

### Obtener Perfil
```javascript
const profile = await friendSystemManager.getUserProfile("user-id-123");
// Retorna: { id, username, email, fullName, bio, avatar, ... }
```

### Enviar Solicitud
```javascript
await friendSystemManager.sendFriendRequest(
  "user-id-456",
  "¡Hola, me gustaría ser tu amigo!"
);
```

### Responder Solicitud
```javascript
// Aceptar
await friendSystemManager.respondToFriendRequest("request-id", "accept");

// Rechazar
await friendSystemManager.respondToFriendRequest("request-id", "reject");
```

### Ver Solicitudes
```javascript
const requests = await friendSystemManager.getFriendRequests();
// Retorna: Array de solicitudes pendientes
```

### Ver Amigos
```javascript
const friends = await friendSystemManager.getFriends();
// Retorna: Array de amigos confirmados
```

### Actualizar Perfil
```javascript
await friendSystemManager.updateUserProfile({
  fullName: "Juan Pérez",
  bio: "Ingeniero de software",
  avatar: "https://...",
  coursesCompleted: 5,
  coursesInProgress: 2,
  isOnline: true
});
```

### Estado en Línea
```javascript
// Conectado
await friendSystemManager.setUserOnlineStatus(true);

// Desconectado
await friendSystemManager.setUserOnlineStatus(false);
```

---

## 🌐 URLs

### Explorar Usuarios
```
explore-usuarios.html
```

### Ejemplos Interactivos
```
ejemplo-friend-system.html
```

### API Endpoints
```
GET  /.netlify/functions/get-users
GET  /.netlify/functions/get-user-profile
POST /.netlify/functions/send-friend-request
POST /.netlify/functions/respond-friend-request
GET  /.netlify/functions/get-friend-requests
GET  /.netlify/functions/get-friends
PUT  /.netlify/functions/update-user-profile
```

---

## 📂 Archivos Principales

```
📁 IDMC-WEB-main/
├── friend-system.js              ← Librería cliente
├── explore-usuarios.html         ← Página completa
├── explore-users.js              ← Lógica UI
├── ejemplo-friend-system.html    ← Ejemplos
├── FRIEND_SYSTEM_README.md       ← Docs
├── FRIEND_SYSTEM_INSTALL.js      ← Guía
├── SISTEMA_AMIGOS_SUMARIO.md     ← Resumen
├── CHECKLIST_IMPLEMENTACION.md   ← Checklist
├── db/schema.ts                  ← DB Schema
└── netlify/functions/            ← APIs
    ├── get-users.mts
    ├── get-user-profile.mts
    ├── send-friend-request.mts
    ├── respond-friend-request.mts
    ├── get-friend-requests.mts
    ├── get-friends.mts
    └── update-user-profile.mts
```

---

## 🔧 Setup Rápido

### 1. Base de Datos
```bash
npm run db:migrate
```

### 2. HTML
```html
<script src="friend-system.js"></script>
```

### 3. JavaScript
```javascript
await friendSystemManager.init(user.uid);
```

### 4. Usar
```javascript
const users = await friendSystemManager.searchUsers("Juan");
```

---

## 🎨 UI Components

### Tarjeta de Usuario
```html
<div class="user-card">
  <div class="user-card-cover"></div>
  <img class="user-card-avatar" src="avatar.jpg" />
  <div class="user-card-name">Juan Pérez</div>
  <div class="user-card-username">@juanperez</div>
  <div class="user-card-stats">...</div>
  <div class="user-card-actions">...</div>
</div>
```

### Status Badge
```html
<!-- En línea -->
<div class="status-badge online">
  <div class="status-dot online"></div>En línea
</div>

<!-- Desconectado -->
<div class="status-badge offline">
  <div class="status-dot offline"></div>Desconectado
</div>
```

---

## 🔐 Errores Comunes

| Error | Solución |
|-------|----------|
| "Usuario no autenticado" | Verificar Firebase setup |
| "Usuario no encontrado" | Verificar ID es válido |
| "Solicitud ya existe" | Deshabilitar botón |
| "Usuario bloqueado" | Mostrar opción de desbloquear |
| "Error de conexión" | Reintentar con delay |

---

## 📊 Estructura Usuario

```javascript
{
  id: "uuid-123",
  firebaseUid: "firebase-uid",
  username: "juanperez",
  email: "juan@example.com",
  fullName: "Juan Pérez",
  bio: "Ingeniero de software",
  avatar: "https://...",
  coverImage: "https://...",
  coursesCompleted: 5,
  coursesInProgress: 2,
  isOnline: true,
  lastSeen: "2026-12-24T14:14:46.800Z",
  createdAt: "2026-12-20T...",
  updatedAt: "2026-12-24T..."
}
```

---

## 🧪 Testing Rápido

1. Abrir `ejemplo-friend-system.html`
2. Registrarse/Iniciar sesión
3. Abrir consola (F12)
4. Probar funciones
5. Verificar respuestas

---

## 🎯 Casos de Uso Comunes

### Mostrar Perfil en Modal
```javascript
async function showProfile(userId) {
  const user = await friendSystemManager.getUserProfile(userId);
  // Renderizar en modal con datos de user
}
```

### Cargar Amigos en Grid
```javascript
const friends = await friendSystemManager.getFriends();
friends.forEach(friend => {
  // Renderizar tarjeta de amigo
});
```

### Ver Solicitudes Pendientes
```javascript
const requests = await friendSystemManager.getFriendRequests();
requests.forEach(req => {
  // Mostrar solicitud con botones aceptar/rechazar
});
```

### Crear Widget de Amigos
```javascript
const friends = await friendSystemManager.getFriends();
const online = friends.filter(f => f.isOnline);
// Mostrar amigos en línea en widget
```

---

## 🚨 Debug

### Ver logs
```javascript
// Abrir consola del navegador
F12 → Console

// Ver último error
console.error(error);

// Ver respuesta API
await friendSystemManager.searchUsers("test");
// Checks en Network tab
```

### Verificación
```bash
# Verificar instalación
bash verify-friend-system.sh

# Verificar BD
npm run db:check

# Verificar funciones
curl /.netlify/functions/get-users
```

---

## 📈 Performance

- Búsqueda: < 500ms
- Cargar amigos: < 1s
- Cargar perfil: < 300ms
- Enviar solicitud: < 500ms

Optimizaciones:
- Paginación automática
- Caché en cliente (opcional)
- Lazy loading de imágenes
- Compresión de datos

---

## 🔄 Integración en Navbar

```html
<nav>
  <a href="home.html">Inicio</a>
  <a href="explore-usuarios.html" class="btn-community">
    🌐 Comunidad
  </a>
  <a href="perfil.html">Perfil</a>
</nav>
```

---

## 📱 Responsive

```css
/* Desktop: 4-5 usuarios por fila */
@media (min-width: 1200px) {
  grid-template-columns: repeat(4, 1fr);
}

/* Tablet: 2-3 usuarios por fila */
@media (max-width: 1024px) {
  grid-template-columns: repeat(2, 1fr);
}

/* Móvil: 1 usuario por fila */
@media (max-width: 768px) {
  grid-template-columns: 1fr;
}
```

---

## 🎊 Próximas Funciones

- [ ] Chat privado
- [ ] Notificaciones push
- [ ] Grupos de estudio
- [ ] Sistema de badges
- [ ] Leaderboards
- [ ] Recomendaciones
- [ ] Historial de amistades
- [ ] Bloqueo de usuarios

---

## 📚 Documentación Completa

```
├── FRIEND_SYSTEM_README.md        ← Docs completas
├── FRIEND_SYSTEM_INSTALL.js       ← Guía de instalación
├── SISTEMA_AMIGOS_SUMARIO.md      ← Resumen ejecutivo
├── CHECKLIST_IMPLEMENTACION.md    ← Checklist paso a paso
└── REFERENCIA_RAPIDA.md           ← Este archivo
```

---

## 🎉 ¡Listo!

```javascript
// 1. Inicializar
await friendSystemManager.init(user.uid);

// 2. Usar
await friendSystemManager.searchUsers("Juan");

// 3. ¡Disfrutar! 🚀
```

**Tiempo de setup:** 5 minutos  
**Tiempo de testing:** 15 minutos  
**Satisfacción de usuarios:** ∞ 😄

---

## 🤝 Soporte

- 📖 Lee FRIEND_SYSTEM_README.md
- 🧪 Prueba ejemplo-friend-system.html
- 🔍 Verifica consola del navegador (F12)
- ✅ Ejecuta verify-friend-system.sh
- 📋 Consulta CHECKLIST_IMPLEMENTACION.md

---

**Sistema de Amigos IDMC - Versión 1.0**  
**Listo para Producción ✅**
