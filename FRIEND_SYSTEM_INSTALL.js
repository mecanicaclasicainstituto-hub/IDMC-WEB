// ═══════════════════════════════════════════════════════════════
// GUÍA DE INSTALACIÓN - Sistema de Amigos
// ═══════════════════════════════════════════════════════════════

/**
 * PASO 1: Agregar la librería a tu HTML principal
 * 
 * Coloca esto al final del <body> de tu HTML:
 * 
 * <script src="friend-system.js"></script>
 * 
 * IMPORTANTE: Colócalo DESPUÉS del firebase-config.js
 */

/**
 * PASO 2: Inicializar en cada página
 * 
 * Cuando el usuario inicia sesión, inicializa el manager:
 * 
 * firebase.auth().onAuthStateChanged(async (user) => {
 *   if (user) {
 *     await friendSystemManager.init(user.uid);
 *   }
 * });
 */

/**
 * PASO 3: Crear Tablas en la Base de Datos
 * 
 * Ejecuta la migración:
 * npm run db:migrate
 * 
 * O manualmente en PostgreSQL:
 * - Copia el contenido de netlify/database/migrations/20261224000000_create_friend_system/migration.sql
 * - Ejecuta en tu base de datos PostgreSQL
 */

/**
 * PASO 4: Integración en Páginas
 * 
 * === BARRA NAVEGACIÓN ===
 * Agrega un enlace en tu menú de navegación:
 * <a href="explore-usuarios.html" class="nav-link">🌐 Comunidad</a>
 * 
 * === PERFIL DE USUARIO ===
 * Integra en perfil.html para ver/editar perfil:
 * <button onclick="updateMyProfile()">Guardar Perfil</button>
 * <script>
 *   async function updateMyProfile() {
 *     const result = await friendSystemManager.updateUserProfile({
 *       fullName: document.getElementById("fullName").value,
 *       bio: document.getElementById("bio").value,
 *       avatar: avatarUrl
 *     });
 *   }
 * </script>
 * 
 * === WIDGET DE AMIGOS (Opcional) ===
 * Muestra amigos en la página de inicio:
 * <div id="friends-widget"></div>
 * <script>
 *   async function loadFriendsWidget() {
 *     const friends = await friendSystemManager.getFriends();
 *     const html = friends.slice(0, 3).map(f => `
 *       <div class="friend-mini" onclick="openUserProfile('${f.id}')">
 *         <img src="${f.avatar}" alt="${f.username}" />
 *         <span>${f.username}</span>
 *       </div>
 *     `).join('');
 *     document.getElementById("friends-widget").innerHTML = html;
 *   }
 * </script>
 */

/**
 * PASO 5: Validación de Autenticación
 * 
 * El sistema requiere que el usuario esté autenticado en Firebase.
 * Si accede sin autenticarse, será redirigido a registro.html
 */

/**
 * ═══════════════════════════════════════════════════════════════
 * API COMPLETA
 * ═══════════════════════════════════════════════════════════════
 */

class FriendSystemAPIReference {
  /**
   * Inicializar el sistema con el UID del usuario
   * @param {string} userId - Firebase UID del usuario
   * @returns {Promise<boolean>}
   */
  async init(userId) {
    // await friendSystemManager.init(currentUser.uid);
  }

  /**
   * Buscar usuarios por nombre o usuario
   * @param {string} searchTerm - Término de búsqueda
   * @param {number} limit - Número de resultados (default: 20)
   * @param {number} offset - Offset para paginación (default: 0)
   * @returns {Promise<Array>} Array de usuarios encontrados
   */
  async searchUsers(searchTerm = "", limit = 20, offset = 0) {
    // const users = await friendSystemManager.searchUsers("Juan", 20, 0);
  }

  /**
   * Obtener perfil de un usuario específico
   * @param {string} userId - ID del usuario
   * @returns {Promise<Object>} Objeto con datos del usuario
   */
  async getUserProfile(userId) {
    // const profile = await friendSystemManager.getUserProfile("user-123");
  }

  /**
   * Enviar solicitud de amistad
   * @param {string} toUserId - ID del usuario destino
   * @param {string} message - Mensaje opcional
   * @returns {Promise<Object>} Datos de la solicitud creada
   * @throws {Error} Si ya existe solicitud o está bloqueado
   */
  async sendFriendRequest(toUserId, message = "") {
    // await friendSystemManager.sendFriendRequest("user-456", "¡Hola!");
  }

  /**
   * Responder a una solicitud de amistad
   * @param {string} requestId - ID de la solicitud
   * @param {string} action - "accept" o "reject"
   * @returns {Promise<Object>}
   */
  async respondToFriendRequest(requestId, action) {
    // await friendSystemManager.respondToFriendRequest("request-123", "accept");
  }

  /**
   * Obtener solicitudes de amistad pendientes
   * @returns {Promise<Array>} Array de solicitudes
   */
  async getFriendRequests() {
    // const requests = await friendSystemManager.getFriendRequests();
  }

  /**
   * Obtener lista de amigos confirmados
   * @returns {Promise<Array>} Array de amigos
   */
  async getFriends() {
    // const friends = await friendSystemManager.getFriends();
  }

  /**
   * Actualizar perfil del usuario actual
   * @param {Object} profileData - Datos a actualizar
   * @returns {Promise<Object>} Perfil actualizado
   * 
   * Campos actualizables:
   * - username: string
   * - fullName: string
   * - bio: string
   * - avatar: string (URL)
   * - coverImage: string (URL)
   * - isOnline: boolean
   * - coursesCompleted: number
   * - coursesInProgress: number
   */
  async updateUserProfile(profileData) {
    // await friendSystemManager.updateUserProfile({
    //   fullName: "Juan Pérez",
    //   bio: "Ingeniero apasionado",
    //   avatar: "https://..."
    // });
  }

  /**
   * Actualizar estado en línea
   * @param {boolean} isOnline - true si está en línea
   * @returns {Promise<void>}
   */
  async setUserOnlineStatus(isOnline) {
    // await friendSystemManager.setUserOnlineStatus(true);
  }
}

/**
 * ═══════════════════════════════════════════════════════════════
 * ESTRUCTURA DE DATOS
 * ═══════════════════════════════════════════════════════════════
 */

/**
 * Usuario (User Object)
 * {
 *   id: string (UUID),
 *   firebaseUid: string,
 *   username: string (único),
 *   email: string (único),
 *   fullName: string | null,
 *   bio: string | null,
 *   avatar: string | null (URL),
 *   coverImage: string | null (URL),
 *   coursesCompleted: number,
 *   coursesInProgress: number,
 *   isOnline: boolean,
 *   lastSeen: timestamp | null,
 *   createdAt: timestamp,
 *   updatedAt: timestamp
 * }
 */

/**
 * Solicitud de Amistad (Friend Request Object)
 * {
 *   id: string (UUID),
 *   fromUserId: string,
 *   toUserId: string,
 *   status: "pending" | "accepted" | "rejected" | "blocked",
 *   message: string | null,
 *   createdAt: timestamp,
 *   updatedAt: timestamp
 * }
 */

/**
 * Amistad Confirmada (Friendship Object)
 * {
 *   id: string (UUID),
 *   userId1: string,
 *   userId2: string,
 *   createdAt: timestamp
 * }
 */

/**
 * ═══════════════════════════════════════════════════════════════
 * EVENTOS Y MANEJO DE ERRORES
 * ═══════════════════════════════════════════════════════════════
 */

/**
 * Errores comunes y cómo manejarlos:
 */

// 1. Usuario no autenticado
// Error: "Usuario no autenticado"
// Solución: Redirigir a login

// 2. Usuario no encontrado
// Error: "Usuario no encontrado"
// Solución: Mostrar mensaje de error en UI

// 3. Solicitud duplicada
// Error: "Solicitud de amistad ya existe"
// Solución: Deshabilitar botón o mostrar estado

// 4. Usuario bloqueado
// Error: "No se puede enviar solicitud debido a bloqueo"
// Solución: Mostrar opción de desbloquear

// 5. Error de red
// Error: "Error de conexión"
// Solución: Reintentar con exponential backoff

/**
 * ═══════════════════════════════════════════════════════════════
 * EJEMPLO COMPLETO
 * ═══════════════════════════════════════════════════════════════
 */

/*
// En tu HTML
<!DOCTYPE html>
<html>
<head>
  <title>Mi Aplicación</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <!-- Navbar con link a comunidad -->
  <nav>
    <a href="home.html">Inicio</a>
    <a href="explore-usuarios.html" class="btn-primary">🌐 Explorar Comunidad</a>
    <a href="perfil.html">👤 Mi Perfil</a>
  </nav>

  <!-- Contenido principal -->
  <div id="content"></div>

  <!-- Scripts Firebase -->
  <script src="firebase-config.js"></script>
  <script src="https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js"></script>
  <script src="https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js"></script>

  <!-- Sistema de Amigos -->
  <script src="friend-system.js"></script>

  <!-- Tu código -->
  <script>
    firebase.initializeApp(IDMC_FIREBASE_CONFIG);
    const auth = firebase.auth();

    auth.onAuthStateChanged(async (user) => {
      if (!user) {
        window.location.href = "registro.html";
        return;
      }

      // Inicializar sistema de amigos
      await friendSystemManager.init(user.uid);

      // Cargar amigos
      const friends = await friendSystemManager.getFriends();
      console.log("Mis amigos:", friends);

      // Cargar solicitudes
      const requests = await friendSystemManager.getFriendRequests();
      console.log("Solicitudes pendientes:", requests);
    });
  </script>
</body>
</html>
*/

console.log("✅ Guía de instalación del Sistema de Amigos cargada");
console.log("📖 Consulta FRIEND_SYSTEM_README.md para documentación completa");
