// Initialize Firebase
firebase.initializeApp(IDMC_FIREBASE_CONFIG);
const auth = firebase.auth();
const database = firebase.database();

// State
let currentUser = null;
let currentPage = 0;
let memberPage = 0;
let searchResults = [];
let allMembers = [];
let suggestedMembers = [];
const pageSize = 20;

// DOM Elements
const searchInput = document.getElementById("search-input-users");
const searchBtn = document.getElementById("search-members-btn");
const membersGrid = document.getElementById("members-grid");
const suggestionsGrid = document.getElementById("suggestions-grid");
const friendsGrid = document.getElementById("friends-grid");
const requestsList = document.getElementById("requests-list");
const membersPagination = document.getElementById("members-pagination");
const profileModal = document.getElementById("profile-modal");
const modalCloseBtn = document.querySelector(".btn-close-modal");
const tabs = document.querySelectorAll(".tab");
const contentSections = document.querySelectorAll(".content-section");
const bellIcon = document.getElementById("bell-icon");
const profileIcon = document.getElementById("profile-icon");

// Initialize
async function init() {
  auth.onAuthStateChanged(async (user) => {
    if (!user) {
      window.location.href = "registro.html";
      return;
    }

    currentUser = user;
    await friendSystemManager.init(user.uid);

    // Setup event listeners
    setupEventListeners();

    // Load initial data
    await loadAllMembers();
    await loadSuggestedMembers();
    await loadFriends();
    await loadFriendRequests();
    updateOnlineStatus();
  });
}

function setupEventListeners() {
  // Search members
  searchBtn.addEventListener("click", handleSearchMembers);
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleSearchMembers();
  });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => switchTab(tab.dataset.tab));
  });

  modalCloseBtn.addEventListener("click", closeModal);
  profileModal.addEventListener("click", (e) => {
    if (e.target === profileModal) closeModal();
  });

  bellIcon.addEventListener("click", () => switchTab("requests"));
  profileIcon.addEventListener("click", () => {
    window.location.href = "perfil.html";
  });

  // Set online status when page becomes visible
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      updateOnlineStatus();
    }
  });

  // Set offline status when leaving
  window.addEventListener("beforeunload", () => {
    friendSystemManager.setUserOnlineStatus(false);
  });
}

async function handleSearchMembers() {
  const searchTerm = searchInput.value.trim();
  memberPage = 0;

  if (!searchTerm) {
    renderMembers(allMembers.slice(0, pageSize));
    updateMembersPagination(allMembers.length);
    return;
  }

  membersGrid.innerHTML = `
    <div class="loading">
      <div class="spinner"></div>
      <p>Buscando miembros...</p>
    </div>
  `;

  try {
    searchResults = await friendSystemManager.searchUsers(
      searchTerm,
      1000,
      0
    );

    if (searchResults.length === 0) {
      membersGrid.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🔍</div>
          <div class="empty-state-text">No se encontraron miembros</div>
          <p>Intenta con otro nombre o usuario</p>
        </div>
      `;
      membersPagination.innerHTML = "";
      return;
    }

    renderMembers(searchResults.slice(0, pageSize));
    updateMembersPagination(searchResults.length);
  } catch (error) {
    console.error("Error searching members:", error);
    membersGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">❌</div>
        <div class="empty-state-text">Error al buscar</div>
        <p>Intenta de nuevo más tarde</p>
      </div>
    `;
  }
}

async function loadAllMembers() {
  try {
    allMembers = await friendSystemManager.searchUsers("", 1000, 0);
    renderMembers(allMembers.slice(0, pageSize));
    updateMembersPagination(allMembers.length);
  } catch (error) {
    console.error("Error loading members:", error);
    membersGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">❌</div>
        <div class="empty-state-text">Error al cargar miembros</div>
      </div>
    `;
  }
}

async function loadSuggestedMembers() {
  try {
    // Get all members
    const allUsersData = await friendSystemManager.searchUsers("", 1000, 0);
    
    // Get current user's friends
    const userFriends = await friendSystemManager.getFriends();
    const friendIds = new Set(userFriends.map(f => f.id));
    
    // Get pending requests
    const requests = await friendSystemManager.getFriendRequests();
    const requestedIds = new Set(requests.map(r => r.fromUser?.id));
    
    // Filter suggestions: exclude self, friends, and pending requests
    suggestedMembers = allUsersData.filter(user => {
      return user.id !== currentUser.uid && 
             !friendIds.has(user.id) && 
             !requestedIds.has(user.id);
    }).slice(0, 20); // Show top 20 suggestions
    
    renderMembers(suggestedMembers, suggestionsGrid);
    
    if (suggestedMembers.length === 0) {
      suggestionsGrid.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">✨</div>
          <div class="empty-state-text">No hay sugerencias disponibles</div>
          <p>¡Ya sigues a muchas personas o ya has enviado solicitudes!</p>
        </div>
      `;
    }
  } catch (error) {
    console.error("Error loading suggested members:", error);
    suggestionsGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">❌</div>
        <div class="empty-state-text">Error al cargar sugerencias</div>
      </div>
    `;
  }
}

function renderMembers(members, gridElement = membersGrid) {
  if (members.length === 0) {
    gridElement.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">👥</div>
        <div class="empty-state-text">No hay miembros</div>
      </div>
    `;
    return;
  }

  gridElement.innerHTML = members
    .map((user) => `
      <div class="user-card" onclick="openUserProfile('${user.id}')">
        <div class="user-card-cover" style="background: linear-gradient(135deg, #2563eb, #1d4ed8);">
          <img 
            src="${user.avatar || "avatar-default.svg"}" 
            alt="${user.username}" 
            class="user-card-avatar"
            onerror="this.src='avatar-default.svg'"
          />
        </div>
        <div class="user-card-content">
          <div class="user-card-name">${escapeHtml(user.fullName || user.username)}</div>
          <div class="user-card-username">@${escapeHtml(user.username)}</div>
          <div class="user-card-bio">${escapeHtml(user.bio || "Sin descripción")}</div>
          
          <div class="user-card-stats">
            <div class="stat">
              <div class="stat-value">${user.coursesCompleted || 0}</div>
              <div class="stat-label">Completados</div>
            </div>
            <div class="stat">
              <div class="stat-value">${user.coursesInProgress || 0}</div>
              <div class="stat-label">En Curso</div>
            </div>
          </div>

          <div style="text-align: center;">
            ${
              user.isOnline
                ? '<div class="status-badge online"><div class="status-dot online"></div>En línea</div>'
                : '<div class="status-badge offline"><div class="status-dot offline"></div>Desconectado</div>'
            }
          </div>
        </div>
      </div>
    `)
    .join("");
}

function renderFriends(friends) {
  if (friends.length === 0) {
    friendsGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">👫</div>
        <div class="empty-state-text">No tienes amigos aún</div>
        <p>¡Comienza a hacer amigos en la comunidad!</p>
      </div>
    `;
    return;
  }

  friendsGrid.innerHTML = friends
    .map((friend) => `
      <div class="user-card" onclick="openUserProfile('${friend.id}')">
        <div class="user-card-cover">
          <img 
            src="${friend.avatar || "avatar-default.svg"}" 
            alt="${friend.username}" 
            class="user-card-avatar"
            onerror="this.src='avatar-default.svg'"
          />
        </div>
        <div class="user-card-content">
          <div class="user-card-name">${escapeHtml(friend.fullName || friend.username)}</div>
          <div class="user-card-username">@${escapeHtml(friend.username)}</div>
          <div class="user-card-bio">${escapeHtml(friend.bio || "Sin descripción")}</div>
          
          <div class="user-card-stats">
            <div class="stat">
              <div class="stat-value">${friend.coursesCompleted || 0}</div>
              <div class="stat-label">Completados</div>
            </div>
            <div class="stat">
              <div class="stat-value">${friend.coursesInProgress || 0}</div>
              <div class="stat-label">En Curso</div>
            </div>
          </div>

          <div style="text-align: center;">
            ${
              friend.isOnline
                ? '<div class="status-badge online"><div class="status-dot online"></div>En línea</div>'
                : '<div class="status-badge offline"><div class="status-dot offline"></div>Desconectado</div>'
            }
          </div>
        </div>
      </div>
    `)
    .join("");
}

function renderFriendRequests(requests) {
  if (requests.length === 0) {
    requestsList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📬</div>
        <div class="empty-state-text">No hay solicitudes pendientes</div>
        <p>Cuando recibas solicitudes, aparecerán aquí</p>
      </div>
    `;
    return;
  }

  requestsList.innerHTML = requests
    .map((request) => `
      <div class="request-item" id="request-${request.id}">
        <img 
          src="${request.fromUser?.avatar || "avatar-default.svg"}" 
          alt="Avatar" 
          class="request-avatar"
          onerror="this.src='avatar-default.svg'"
        />
        <div class="request-info">
          <div class="request-name">${escapeHtml(request.fromUser?.fullName || request.fromUser?.username || "Usuario")}</div>
          <div class="request-username">@${escapeHtml(request.fromUser?.username || "unknown")}</div>
        </div>
        <div class="request-actions">
          <button class="btn-accept" onclick="respondToRequest('${request.id}', 'accept')">Aceptar</button>
          <button class="btn-reject" onclick="respondToRequest('${request.id}', 'reject')">Rechazar</button>
        </div>
      </div>
    `)
    .join("");
}

function updateMembersPagination(totalItems) {
  const totalPages = Math.ceil(totalItems / pageSize);

  if (totalPages <= 1) {
    membersPagination.innerHTML = "";
    return;
  }

  let paginationHTML = "";

  for (let i = 0; i < totalPages; i++) {
    paginationHTML += `
      <button class="btn-page ${i === memberPage ? "active" : ""}" onclick="goToMemberPage(${i})">
        ${i + 1}
      </button>
    `;
  }

  membersPagination.innerHTML = paginationHTML;
}

function goToMemberPage(page) {
  memberPage = page;
  const startIndex = memberPage * pageSize;
  const endIndex = startIndex + pageSize;

  const data = searchInput.value.trim() ? searchResults : allMembers;
  renderMembers(data.slice(startIndex, endIndex));
  updateMembersPagination(data.length);

  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function openUserProfile(userId) {
  try {
    const user = await friendSystemManager.getUserProfile(userId);

    if (!user) {
      alert("No se pudo cargar el perfil del usuario");
      return;
    }

    // Populate modal
    document.getElementById("modal-avatar").src =
      user.avatar || "avatar-default.svg";
    document.getElementById("modal-name").textContent =
      user.fullName || user.username;
    document.getElementById("modal-username").textContent = `@${user.username}`;
    document.getElementById("modal-bio").textContent =
      user.bio || "Sin descripción";
    document.getElementById("modal-bio").style.display = user.bio
      ? "block"
      : "none";
    document.getElementById("modal-courses-completed").textContent =
      user.coursesCompleted || 0;
    document.getElementById("modal-courses-inProgress").textContent =
      user.coursesInProgress || 0;

    // Status
    const statusEl = document.getElementById("modal-status");
    if (user.isOnline) {
      statusEl.innerHTML = '<div class="status-badge online"><div class="status-dot online"></div>En línea ahora</div>';
    } else if (user.lastSeen) {
      const lastSeen = new Date(user.lastSeen);
      const now = new Date();
      const diffMinutes = Math.floor((now - lastSeen) / 60000);

      let timeText = "";
      if (diffMinutes < 1) {
        timeText = "Hace menos de 1 minuto";
      } else if (diffMinutes < 60) {
        timeText = `Hace ${diffMinutes} minuto${diffMinutes > 1 ? "s" : ""}`;
      } else {
        const diffHours = Math.floor(diffMinutes / 60);
        timeText = `Hace ${diffHours} hora${diffHours > 1 ? "s" : ""}`;
      }

      statusEl.innerHTML = `<div class="status-badge offline"><div class="status-dot offline"></div>${timeText}</div>`;
    } else {
      statusEl.innerHTML = '<div class="status-badge offline"><div class="status-dot offline"></div>Desconectado</div>';
    }

    // Actions
    renderModalActions(user);

    profileModal.classList.add("active");
  } catch (error) {
    console.error("Error opening user profile:", error);
    alert("Error al cargar el perfil");
  }
}

function renderModalActions(user) {
  const actionsContainer = document.getElementById("modal-actions");
  const messageBox = document.getElementById("modal-message");

  if (user.id === currentUser.uid) {
    actionsContainer.innerHTML = `
      <button class="btn-modal btn-modal-primary" onclick="window.location.href='perfil.html'">
        Ver Mi Perfil
      </button>
    `;
    return;
  }

  actionsContainer.innerHTML = `
    <button class="btn-modal btn-modal-primary" onclick="sendFriendRequest('${user.id}')">
      + Agregar Amigo
    </button>
    <button class="btn-modal btn-modal-secondary" onclick="closeModal()">
      Cerrar
    </button>
  `;

  messageBox.classList.remove("show", "success", "error");
  messageBox.textContent = "";
}

async function sendFriendRequest(toUserId) {
  try {
    const messageBox = document.getElementById("modal-message");

    messageBox.classList.remove("show", "success", "error");
    messageBox.textContent = "Enviando solicitud...";
    messageBox.classList.add("show");

    await friendSystemManager.sendFriendRequest(toUserId);

    messageBox.classList.remove("error");
    messageBox.classList.add("success");
    messageBox.textContent =
      "✓ Solicitud de amistad enviada correctamente";

    // Update button
    const actionsContainer = document.getElementById("modal-actions");
    actionsContainer.innerHTML = `
      <button class="btn-modal btn-modal-secondary" disabled>
        Solicitud Enviada
      </button>
      <button class="btn-modal btn-modal-secondary" onclick="closeModal()">
        Cerrar
      </button>
    `;

    setTimeout(() => {
      closeModal();
    }, 2000);
  } catch (error) {
    const messageBox = document.getElementById("modal-message");
    messageBox.classList.remove("success");
    messageBox.classList.add("error", "show");
    messageBox.textContent =
      error.message ||
      "No se pudo enviar la solicitud de amistad. Intenta de nuevo.";
  }
}

async function respondToRequest(requestId, action) {
  try {
    const button = event.target;
    button.disabled = true;
    button.textContent = action === "accept" ? "Aceptando..." : "Rechazando...";

    await friendSystemManager.respondToFriendRequest(requestId, action);

    // Remove request from UI
    const requestElement = document.getElementById(`request-${requestId}`);
    if (requestElement) {
      requestElement.style.animation = "fadeOut 0.3s ease-out";
      setTimeout(() => {
        requestElement.remove();
      }, 300);
    }

    // Reload
    await loadFriendRequests();
    if (action === "accept") {
      await loadFriends();
    }
  } catch (error) {
    console.error("Error responding to request:", error);
    alert(
      "Error al responder la solicitud. " + (error.message || "Intenta de nuevo.")
    );
    event.target.disabled = false;
    event.target.textContent = event.target.classList.contains("btn-accept")
      ? "Aceptar"
      : "Rechazar";
  }
}

function switchTab(tabName) {
  // Update active tab
  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === tabName);
  });

  // Update content sections
  contentSections.forEach((section) => {
    section.classList.toggle("active", section.id === `${tabName}-section`);
  });

  // Load data if needed
  if (tabName === "members") {
    loadAllMembers();
  } else if (tabName === "suggestions") {
    loadSuggestedMembers();
  } else if (tabName === "friends") {
    loadFriends();
  } else if (tabName === "requests") {
    loadFriendRequests();
  }
}

async function loadFriends() {
  try {
    const friends = await friendSystemManager.getFriends();
    renderFriends(friends);
  } catch (error) {
    console.error("Error loading friends:", error);
    friendsGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">❌</div>
        <div class="empty-state-text">Error al cargar amigos</div>
      </div>
    `;
  }
}

async function loadFriendRequests() {
  try {
    const requests = await friendSystemManager.getFriendRequests();
    renderFriendRequests(requests);

    // Update bell icon with count
    if (requests.length > 0) {
      bellIcon.textContent = "🔔";
      bellIcon.style.position = "relative";

      // Add badge
      const badge = document.createElement("span");
      badge.style.cssText = `
        position: absolute;
        top: -8px;
        right: -8px;
        background: #ff5c5c;
        color: white;
        border-radius: 50%;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.7rem;
        font-weight: 700;
      `;
      badge.textContent = requests.length;
      bellIcon.appendChild(badge);
    }
  } catch (error) {
    console.error("Error loading friend requests:", error);
    requestsList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">❌</div>
        <div class="empty-state-text">Error al cargar solicitudes</div>
      </div>
    `;
  }
}

function closeModal() {
  profileModal.classList.remove("active");
}

async function updateOnlineStatus() {
  if (currentUser) {
    await friendSystemManager.setUserOnlineStatus(true);
  }
}

function escapeHtml(text) {
  if (!text) return "";
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
