// CHAT FLOTANTE COMUNIDAD - CON AMIGOS Y GRUPOS
(function () {
    if (document.getElementById('_cc_btn')) return;

    // ---- CSS ----
    var style = document.createElement('style');
    style.textContent = [
        '#_cc_btn{',
            'position:fixed;bottom:24px;right:152px;z-index:9990;',
            'width:52px;height:52px;border-radius:50%;',
            'background:linear-gradient(135deg,#8b5cf6,#7c3aed);',
            'color:#fff;border:none;cursor:pointer;',
            'box-shadow:0 2px 8px rgba(139,92,246,0.3);',
            'display:flex;align-items:center;justify-content:center;',
            'transition:box-shadow 0.3s ease,transform 0.2s ease;',
            'font-family:Poppins,sans-serif;',
        '}',
        '#_cc_btn:hover{box-shadow:0 4px 16px rgba(139,92,246,0.4);transform:scale(1.05);}',
        '#_cc_btn:active{transform:scale(0.95);}',
        '#_cc_btn svg{width:24px;height:24px;}',

        '#_cc_panel{',
            'position:fixed;bottom:88px;right:152px;z-index:9989;',
            'width:380px;height:480px;background:#fff;border-radius:16px;',
            'box-shadow:0 10px 32px rgba(15,23,42,0.08),0 2px 8px rgba(15,23,42,0.04);',
            'border:1px solid rgba(229,231,235,0.6);font-family:Poppins,sans-serif;',
            'display:flex;flex-direction:column;overflow:hidden;',
            'transform-origin:bottom right;',
            'transition:transform 0.25s cubic-bezier(.4,0,.2,1),opacity 0.25s ease;',
        '}',
        '#_cc_panel._hidden{transform:scale(0.9) translateY(12px);opacity:0;pointer-events:none;}',
        '@media(max-width:480px){#_cc_panel{width:calc(100vw - 16px);right:8px;height:70vh;}}',

        '._cc_header{',
            'background:linear-gradient(135deg,#8b5cf6,#7c3aed);padding:14px 16px;',
            'display:flex;align-items:center;justify-content:space-between;',
            'flex-shrink:0;color:#fff;',
        '}',
        '._cc_header h3{margin:0;font-size:0.88rem;font-weight:600;}',
        '._cc_header button{',
            'background:rgba(255,255,255,0.15);border:none;color:#fff;',
            'cursor:pointer;width:26px;height:26px;border-radius:6px;',
            'display:flex;align-items:center;justify-content:center;',
            'transition:background 0.2s;',
        '}',
        '._cc_header button:hover{background:rgba(255,255,255,0.28);}',

        '._cc_tabs{',
            'display:flex;border-bottom:1px solid #e5e7eb;background:#fafafa;',
        '}',
        '._cc_tab{',
            'flex:1;padding:10px;border:none;background:none;cursor:pointer;',
            'font-size:0.75rem;font-weight:600;color:#9ca3af;',
            'border-bottom:2px solid transparent;transition:all 0.2s;',
        '}',
        '._cc_tab.active{color:#8b5cf6;border-bottom-color:#8b5cf6;}',

        '._cc_content{flex:1;overflow-y:auto;display:flex;flex-direction:column;}',
        '._cc_content._hidden{display:none;}',

        '._cc_messages{',
            'flex:1;overflow-y:auto;padding:12px;',
            'display:flex;flex-direction:column;gap:8px;',
            'background:#fafafa;',
        '}',
        '._cc_messages::-webkit-scrollbar{width:4px;}',
        '._cc_messages::-webkit-scrollbar-thumb{background:#d1d5db;border-radius:4px;}',

        '.cc_msg{',
            'display:flex;flex-direction:column;max-width:85%;',
            'padding:9px 12px;border-radius:12px;font-size:0.84rem;line-height:1.4;',
        '}',
        '.cc_msg.own{align-self:flex-end;background:linear-gradient(135deg,#8b5cf6,#7c3aed);color:#fff;}',
        '.cc_msg.other{align-self:flex-start;background:#fff;color:#1f2937;border:1px solid #e5e7eb;}',
        '.cc_msg_time{font-size:0.7rem;opacity:0.7;margin-top:4px;}',

        '._cc_input_area{',
            'padding:10px;border-top:1px solid #e5e7eb;',
            'display:flex;gap:8px;flex-shrink:0;',
        '}',
        '._cc_input_area textarea{',
            'flex:1;border:1px solid #e5e7eb;border-radius:12px;',
            'padding:8px 12px;font-family:Poppins,sans-serif;font-size:0.84rem;',
            'resize:none;outline:none;background:#fff;',
            'transition:border-color 0.2s;',
        '}',
        '._cc_input_area textarea:focus{border-color:#8b5cf6;}',
        '._cc_input_area button{',
            'width:36px;height:36px;border-radius:50%;flex-shrink:0;',
            'background:linear-gradient(135deg,#8b5cf6,#7c3aed);',
            'color:#fff;border:none;cursor:pointer;',
            'display:flex;align-items:center;justify-content:center;',
            'transition:box-shadow 0.2s;',
        '}',
        '._cc_input_area button:hover{box-shadow:0 2px 8px rgba(139,92,246,0.3);}',
        '._cc_input_area button:active{transform:scale(0.92);}',
        '._cc_input_area button svg{width:16px;height:16px;}',

        '.cc_empty{text-align:center;color:#9ca3af;padding:20px;font-size:0.84rem;}',
        
        '.cc_friends_list,.cc_groups_list{display:flex;flex-direction:column;overflow-y:auto;}',
        '.cc_friend_item,.cc_group_item{',
            'display:flex;align-items:center;gap:10px;padding:10px 12px;',
            'border-bottom:1px solid #f0f0f0;cursor:pointer;',
            'transition:background 0.2s;',
        '}',
        '.cc_friend_item:hover,.cc_group_item:hover{background:#f9f9f9;}',
        '.cc_avatar{width:40px;height:40px;border-radius:50%;background:#e0e0e0;object-fit:cover;flex-shrink:0;}',
        '.cc_friend_info{flex:1;min-width:0;}',
        '.cc_friend_name{font-size:0.85rem;font-weight:600;color:#1f2937;margin:0;}',
        '.cc_friend_status{font-size:0.75rem;color:#9ca3af;margin:0;}',

        '.cc_group_actions{display:flex;gap:6px;flex-shrink:0;}',
        '.cc_group_actions button{background:none;border:none;cursor:pointer;color:#8b5cf6;font-size:0.9rem;padding:4px 8px;}',
        '.cc_group_actions button:hover{opacity:0.7;}',

        '.cc_requests_list{display:flex;flex-direction:column;overflow-y:auto;}',
        '.cc_request_item{',
            'display:flex;align-items:center;gap:10px;padding:12px;',
            'border-bottom:1px solid #f0f0f0;background:#fafafa;',
        '}',
        '.cc_request_avatar{width:40px;height:40px;border-radius:50%;background:#e0e0e0;object-fit:cover;flex-shrink:0;}',
        '.cc_request_info{flex:1;min-width:0;}',
        '.cc_request_name{font-size:0.85rem;font-weight:600;color:#1f2937;margin:0;}',
        '.cc_request_msg{font-size:0.75rem;color:#9ca3af;margin:4px 0 0;}',
        '.cc_request_actions{display:flex;gap:6px;flex-shrink:0;}',
        '.cc_request_actions button{',
            'padding:6px 12px;border:none;border-radius:6px;cursor:pointer;',
            'font-size:0.75rem;font-weight:600;font-family:Poppins,sans-serif;',
            'transition:all 0.2s;',
        '}',
        '.cc_request_actions .btn_accept{background:#22c55e;color:#fff;}',
        '.cc_request_actions .btn_accept:hover{background:#16a34a;}',
        '.cc_request_actions .btn_reject{background:#e5e7eb;color:#1f2937;}',
        '.cc_request_actions .btn_reject:hover{background:#d1d5db;}',


        '._cc_create_group_modal{',
            'position:fixed;inset:0;background:rgba(0,0,0,0.5);display:none;',
            'align-items:center;justify-content:center;z-index:10000;',
        '}',
        '._cc_create_group_modal.show{display:flex;}',
        '._cc_create_group_form{',
            'background:#fff;border-radius:12px;padding:20px;width:90%;max-width:380px;',
            'box-shadow:0 10px 32px rgba(15,23,42,0.1);',
        '}',
        '._cc_create_group_form h4{margin:0 0 12px;color:#0f172a;font-size:1rem;}',
        '._cc_create_group_form input{',
            'width:100%;padding:8px 12px;margin-bottom:12px;',
            'border:1px solid #e5e7eb;border-radius:8px;font-family:Poppins,sans-serif;',
            'font-size:0.84rem;box-sizing:border-box;',
        '}',
        '._cc_create_group_form .cc_members{margin-bottom:12px;max-height:120px;overflow-y:auto;}',
        '._cc_create_group_form .cc_member_check{',
            'display:flex;align-items:center;gap:8px;padding:6px;cursor:pointer;',
            'border-radius:6px;transition:background 0.2s;',
        '}',
        '._cc_create_group_form .cc_member_check:hover{background:#f0f0f0;}',
        '._cc_create_group_form .cc_member_check input{margin:0;width:16px;cursor:pointer;}',
        '._cc_create_group_form .cc_form_buttons{display:flex;gap:8px;}',
        '._cc_create_group_form button{flex:1;padding:8px;border:none;border-radius:8px;cursor:pointer;font-weight:600;font-family:Poppins,sans-serif;}',
        '._cc_create_group_form .btn_create{background:linear-gradient(135deg,#8b5cf6,#7c3aed);color:#fff;}',
        '._cc_create_group_form .btn_cancel{background:#e5e7eb;color:#1f2937;}',

        '._cc_call_modal{',
            'position:fixed;inset:0;background:rgba(0,0,0,0.5);display:none;',
            'align-items:center;justify-content:center;z-index:10000;',
        '}',
        '._cc_call_modal.show{display:flex;}',
        '._cc_call_form{',
            'background:#fff;border-radius:12px;padding:20px;width:90%;max-width:380px;',
            'box-shadow:0 10px 32px rgba(15,23,42,0.1);text-align:center;',
        '}',
        '._cc_call_form h4{margin:0 0 20px;color:#0f172a;font-size:1rem;}',
        '._cc_call_form .cc_call_buttons{display:flex;gap:12px;justify-content:center;margin-bottom:12px;}',
        '._cc_call_form button{',
            'padding:12px 24px;border:none;border-radius:8px;cursor:pointer;',
            'font-weight:600;font-family:Poppins,sans-serif;font-size:0.9rem;',
            'transition:all 0.2s;',
        '}',
        '._cc_call_form .btn_video{background:#2563eb;color:#fff;}',
        '._cc_call_form .btn_video:hover{background:#1d4ed8;}',
        '._cc_call_form .btn_audio{background:#f97316;color:#fff;}',
        '._cc_call_form .btn_audio:hover{background:#ea580c;}',
        '._cc_call_form .btn_cancel{background:#e5e7eb;color:#1f2937;width:100%;}',
        '._cc_call_form .btn_cancel:hover{background:#d1d5db;}',

    ].join('');
    document.head.appendChild(style);

    // ---- Botón flotante ----
    var btn = document.createElement('button');
    btn.id = '_cc_btn';
    btn.title = 'Chat';
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
    document.body.appendChild(btn);

    // ---- Panel ----
    var panel = document.createElement('div');
    panel.id = '_cc_panel';
    panel.className = '_hidden';

    // Header
    var header = document.createElement('div');
    header.className = '_cc_header';
    header.innerHTML = '<h3>💬 Chat</h3>';
    var closeBtn = document.createElement('button');
    closeBtn.textContent = '✕';
    closeBtn.onclick = function() { panel.classList.add('_hidden'); };
    header.appendChild(closeBtn);

    // Tabs
    var tabsDiv = document.createElement('div');
    tabsDiv.className = '_cc_tabs';
    var tabAmigos = document.createElement('button');
    tabAmigos.className = '_cc_tab active';
    tabAmigos.textContent = 'Amigos';
    var tabGrupos = document.createElement('button');
    tabGrupos.className = '_cc_tab';
    tabGrupos.textContent = 'Grupos';
    var tabSolicitudes = document.createElement('button');
    tabSolicitudes.className = '_cc_tab';
    tabSolicitudes.textContent = 'Solicitudes';
    tabsDiv.appendChild(tabAmigos);
    tabsDiv.appendChild(tabGrupos);
    tabsDiv.appendChild(tabSolicitudes);

    // Content Amigos
    var amigosContent = document.createElement('div');
    amigosContent.className = '_cc_content';
    amigosContent.innerHTML = '<div class="cc_friends_list" id="_cc_friends_list"></div>';

    // Content Grupos
    var gruposContent = document.createElement('div');
    gruposContent.className = '_cc_content _hidden';
    gruposContent.innerHTML = '<div style="padding:10px;"><button id="_cc_btn_new_group" style="width:100%;padding:8px;background:linear-gradient(135deg,#8b5cf6,#7c3aed);color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:600;font-family:Poppins,sans-serif;font-size:0.84rem;">+ Crear Grupo</button></div><div class="cc_groups_list" id="_cc_groups_list"></div>';

    // Content Solicitudes
    var solicitudesContent = document.createElement('div');
    solicitudesContent.className = '_cc_content _hidden';
    solicitudesContent.innerHTML = '<div class="cc_requests_list" id="_cc_requests_list"></div>';

    panel.appendChild(header);
    panel.appendChild(tabsDiv);
    panel.appendChild(amigosContent);
    panel.appendChild(gruposContent);
    panel.appendChild(solicitudesContent);
    document.body.appendChild(panel);

    // Modal crear grupo
    var createGroupModal = document.createElement('div');
    createGroupModal.className = '_cc_create_group_modal';
    createGroupModal.id = '_cc_create_group_modal';
    createGroupModal.innerHTML = '<div class="_cc_create_group_form"><h4>Crear Grupo</h4><input type="text" id="_cc_group_name" placeholder="Nombre del grupo" maxlength="30"><div class="cc_members" id="_cc_members_list"></div><div class="cc_form_buttons"><button class="btn_create" id="_cc_btn_create">Crear</button><button class="btn_cancel" id="_cc_btn_cancel_group">Cancelar</button></div></div>';
    document.body.appendChild(createGroupModal);

    // Modal de llamadas
    var callModal = document.createElement('div');
    callModal.className = '_cc_call_modal';
    callModal.id = '_cc_call_modal';
    callModal.innerHTML = '<div class="_cc_call_form"><h4 id="_cc_call_title">Iniciar Llamada</h4><div class="cc_call_buttons"><button class="btn_video" id="_cc_btn_video_call">📹 Video</button><button class="btn_audio" id="_cc_btn_audio_call">🎤 Audio</button></div><button class="btn_cancel" id="_cc_btn_cancel_call">Cancelar</button></div>';
    document.body.appendChild(callModal);

    // ---- Estado ----
    var MSGS_KEY = 'idmc_comunidad_chat_msgs';
    var GRUPOS_KEY = 'idmc_grupos_chat';
    var SOLICITUDES_KEY = 'idmc_solicitudes_msg';
    var msgs = [];
    var grupos = [];
    var solicitudes = [];
    var currentUser = '';
    var usuarios = [];
    var callRecipient = '';

    function obtenerAvatarSeguro(avatar) {
        if (!avatar || typeof avatar !== 'string') return 'avatar-default.svg';
        if (avatar.startsWith('data:')) return avatar;
        if (avatar.startsWith('http')) return avatar;
        return 'avatar-default.svg';
    }

    function getUsuarios() {
        try {
            return JSON.parse(localStorage.getItem('usuarios') || '[]');
        } catch (e) {
            return [];
        }
    }

    function getSession() {
        try {
            return JSON.parse(localStorage.getItem('session') || '{}');
        } catch (e) {
            return {};
        }
    }

    function getAmigos() {
        var session = getSession();
        currentUser = session.usuario || '';
        if (!currentUser) return [];
        try {
            return JSON.parse(localStorage.getItem('amigos_' + currentUser) || '[]');
        } catch (e) {
            return [];
        }
    }

    function loadMessages() {
        try {
            msgs = JSON.parse(localStorage.getItem(MSGS_KEY) || '[]');
        } catch (e) {
            msgs = [];
        }
    }

    function loadGrupos() {
        try {
            grupos = JSON.parse(localStorage.getItem(GRUPOS_KEY) || '[]');
        } catch (e) {
            grupos = [];
        }
    }

    function loadSolicitudes() {
        try {
            solicitudes = JSON.parse(localStorage.getItem(SOLICITUDES_KEY + '_' + currentUser) || '[]');
        } catch (e) {
            solicitudes = [];
        }
    }

    function saveMessages() {
        try {
            localStorage.setItem(MSGS_KEY, JSON.stringify(msgs.slice(-50)));
        } catch (e) {}
    }

    function saveGrupos() {
        try {
            localStorage.setItem(GRUPOS_KEY, JSON.stringify(grupos));
        } catch (e) {}
    }

    function saveSolicitudes() {
        try {
            localStorage.setItem(SOLICITUDES_KEY + '_' + currentUser, JSON.stringify(solicitudes));
        } catch (e) {}
    }

    function getTime() {
        var d = new Date();
        return d.getHours().toString().padStart(2, '0') + ':' + d.getMinutes().toString().padStart(2, '0');
    }

    function renderAmigos() {
        var friendsList = document.getElementById('_cc_friends_list');
        friendsList.innerHTML = '';
        usuarios = getUsuarios();
        var amigos = getAmigos();

        if (amigos.length === 0) {
            friendsList.innerHTML = '<div class="cc_empty">📝 Aún no tienes amigos</div>';
            return;
        }

        amigos.forEach(function(amigoNombre) {
            var usuario = usuarios.find(function(u) { return u.usuario === amigoNombre; });
            if (!usuario) return;

            var item = document.createElement('div');
            item.className = 'cc_friend_item';

            var avatar = document.createElement('img');
            avatar.className = 'cc_avatar';
            avatar.src = obtenerAvatarSeguro(usuario.avatar);
            avatar.onerror = function() { this.src = 'avatar-default.svg'; };

            var info = document.createElement('div');
            info.className = 'cc_friend_info';
            info.innerHTML = '<p class="cc_friend_name">' + (usuario.nombre || usuario.usuario) + '</p><p class="cc_friend_status">' + (usuario.formacion || 'Estudiante') + '</p>';

            var actions = document.createElement('div');
            actions.style.cssText = 'display:flex;gap:6px;flex-shrink:0;';
            var btnCall = document.createElement('button');
            btnCall.style.cssText = 'background:none;border:none;cursor:pointer;color:#2563eb;font-size:1rem;padding:4px 8px;';
            btnCall.title = 'Iniciar llamada';
            btnCall.textContent = '☎️';
            btnCall.addEventListener('click', function(e) {
                e.stopPropagation();
                showCallModal(amigoNombre);
            });
            actions.appendChild(btnCall);

            item.appendChild(avatar);
            item.appendChild(info);
            item.appendChild(actions);
            item.addEventListener('click', function() {
                window.location.href = 'perfil_miembro.html?user=' + encodeURIComponent(amigoNombre);
            });
            friendsList.appendChild(item);
        });
    }

    function renderGrupos() {
        var groupsList = document.getElementById('_cc_groups_list');
        groupsList.innerHTML = '';

        if (grupos.length === 0) {
            groupsList.innerHTML = '<div class="cc_empty">📝 Aún no tienes grupos</div>';
            return;
        }

        grupos.forEach(function(grupo) {
            var item = document.createElement('div');
            item.className = 'cc_group_item';

            var avatar = document.createElement('div');
            avatar.className = 'cc_avatar';
            avatar.textContent = grupo.nombre[0].toUpperCase();
            avatar.style.cssText = 'display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#8b5cf6,#7c3aed);color:#fff;font-weight:700;';

            var info = document.createElement('div');
            info.className = 'cc_friend_info';
            info.innerHTML = '<p class="cc_friend_name">' + grupo.nombre + '</p><p class="cc_friend_status">' + grupo.miembros.length + ' miembro' + (grupo.miembros.length !== 1 ? 's' : '') + '</p>';

            var actions = document.createElement('div');
            actions.style.cssText = 'display:flex;gap:6px;flex-shrink:0;';
            var btnCall = document.createElement('button');
            btnCall.style.cssText = 'background:none;border:none;cursor:pointer;color:#2563eb;font-size:1rem;padding:4px 8px;';
            btnCall.title = 'Iniciar llamada grupal';
            btnCall.textContent = '☎️';
            btnCall.addEventListener('click', function(e) {
                e.stopPropagation();
                showCallModal(grupo.nombre);
            });
            actions.appendChild(btnCall);

            item.appendChild(avatar);
            item.appendChild(info);
            item.appendChild(actions);
            groupsList.appendChild(item);
        });
    }

    function renderSolicitudes() {
        var requestsList = document.getElementById('_cc_requests_list');
        requestsList.innerHTML = '';

        if (solicitudes.length === 0) {
            requestsList.innerHTML = '<div class="cc_empty">📝 No hay solicitudes</div>';
            return;
        }

        solicitudes.forEach(function(solicitud) {
            var usuario = usuarios.find(function(u) { return u.usuario === solicitud.de; });
            if (!usuario) return;

            var item = document.createElement('div');
            item.className = 'cc_request_item';

            var avatar = document.createElement('img');
            avatar.className = 'cc_request_avatar';
            avatar.src = obtenerAvatarSeguro(usuario.avatar);
            avatar.onerror = function() { this.src = 'avatar-default.svg'; };

            var info = document.createElement('div');
            info.className = 'cc_request_info';
            info.innerHTML = '<p class="cc_request_name">' + (usuario.nombre || usuario.usuario) + '</p><p class="cc_request_msg">Desea agregarte como amigo</p>';

            var actions = document.createElement('div');
            actions.className = 'cc_request_actions';

            var btnAceptar = document.createElement('button');
            btnAceptar.className = 'btn_accept';
            btnAceptar.textContent = 'Aceptar';
            btnAceptar.addEventListener('click', function() {
                aceptarSolicitud(solicitud.id);
            });

            var btnRechazar = document.createElement('button');
            btnRechazar.className = 'btn_reject';
            btnRechazar.textContent = 'Rechazar';
            btnRechazar.addEventListener('click', function() {
                rechazarSolicitud(solicitud.id);
            });

            actions.appendChild(btnAceptar);
            actions.appendChild(btnRechazar);

            item.appendChild(avatar);
            item.appendChild(info);
            item.appendChild(actions);
            requestsList.appendChild(item);
        });
    }

    function aceptarSolicitud(solicitudId) {
        var solicitud = solicitudes.find(function(s) { return s.id === solicitudId; });
        if (!solicitud) return;

        var amigos = getAmigos();
        if (amigos.indexOf(solicitud.de) === -1) {
            amigos.push(solicitud.de);
            localStorage.setItem('amigos_' + currentUser, JSON.stringify(amigos));
        }

        solicitudes = solicitudes.filter(function(s) { return s.id !== solicitudId; });
        saveSolicitudes();
        renderSolicitudes();
        renderAmigos();
    }

    function rechazarSolicitud(solicitudId) {
        solicitudes = solicitudes.filter(function(s) { return s.id !== solicitudId; });
        saveSolicitudes();
        renderSolicitudes();
    }

    function showCreateGroupModal() {
        var modal = document.getElementById('_cc_create_group_modal');
        var membersList = document.getElementById('_cc_members_list');
        usuarios = getUsuarios();
        var amigos = getAmigos();

        membersList.innerHTML = '';
        amigos.forEach(function(amigoNombre) {
            var usuario = usuarios.find(function(u) { return u.usuario === amigoNombre; });
            if (!usuario) return;

            var div = document.createElement('label');
            div.className = 'cc_member_check';
            var checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.value = amigoNombre;
            var label = document.createElement('span');
            label.textContent = usuario.nombre || usuario.usuario;
            div.appendChild(checkbox);
            div.appendChild(label);
            membersList.appendChild(div);
        });

        modal.classList.add('show');
    }

    function hideCreateGroupModal() {
        document.getElementById('_cc_create_group_modal').classList.remove('show');
        document.getElementById('_cc_group_name').value = '';
    }

    function createGroup() {
        var name = document.getElementById('_cc_group_name').value.trim();
        if (!name) {
            alert('Por favor ingresa un nombre');
            return;
        }

        var checkboxes = document.querySelectorAll('._cc_create_group_modal input[type="checkbox"]:checked');
        var members = Array.from(checkboxes).map(function(cb) { return cb.value; });
        members.push(currentUser);

        grupos.push({
            id: Date.now(),
            nombre: name,
            creador: currentUser,
            miembros: members,
            mensajes: [],
            fecha: new Date().toLocaleDateString()
        });

        saveGrupos();
        renderGrupos();
        hideCreateGroupModal();
    }

    function showCallModal(nombre) {
        callRecipient = nombre;
        document.getElementById('_cc_call_title').textContent = '📞 Llamada con ' + nombre;
        document.getElementById('_cc_call_modal').classList.add('show');
    }

    function hideCallModal() {
        document.getElementById('_cc_call_modal').classList.remove('show');
        callRecipient = '';
    }

    function startVideoCall() {
        if (!callRecipient) return;
        hideCallModal();
        var roomName = 'idmc_' + [currentUser, callRecipient].sort().join('_').replace(/\s+/g, '_');
        var jitsiUrl = 'https://meet.jit.si/' + roomName + '?displayName=' + encodeURIComponent(currentUser);
        window.open(jitsiUrl, 'Jitsi_' + roomName, 'width=1200,height=700');
    }

    function startAudioCall() {
        if (!callRecipient) return;
        hideCallModal();
        var roomName = 'idmc_audio_' + [currentUser, callRecipient].sort().join('_').replace(/\s+/g, '_');
        var jitsiUrl = 'https://meet.jit.si/' + roomName + '?displayName=' + encodeURIComponent(currentUser) + '&noAudioVideoPreview=true';
        window.open(jitsiUrl, 'Jitsi_' + roomName, 'width=800,height=600');
    }

    // ---- Eventos ----
    btn.addEventListener('click', function() {
        panel.classList.toggle('_hidden');
        if (!panel.classList.contains('_hidden')) {
            var session = getSession();
            currentUser = session.usuario || '';
            usuarios = getUsuarios();
            loadGrupos();
            loadSolicitudes();
            renderAmigos();
            renderGrupos();
            renderSolicitudes();
            setTimeout(function() { tabAmigos.focus(); }, 150);
        }
    });

    tabAmigos.addEventListener('click', function() {
        tabAmigos.classList.add('active');
        tabGrupos.classList.remove('active');
        tabSolicitudes.classList.remove('active');
        amigosContent.classList.remove('_hidden');
        gruposContent.classList.add('_hidden');
        solicitudesContent.classList.add('_hidden');
        renderAmigos();
    });

    tabGrupos.addEventListener('click', function() {
        tabGrupos.classList.add('active');
        tabAmigos.classList.remove('active');
        tabSolicitudes.classList.remove('active');
        gruposContent.classList.remove('_hidden');
        amigosContent.classList.add('_hidden');
        solicitudesContent.classList.add('_hidden');
        renderGrupos();
    });

    tabSolicitudes.addEventListener('click', function() {
        tabSolicitudes.classList.add('active');
        tabAmigos.classList.remove('active');
        tabGrupos.classList.remove('active');
        solicitudesContent.classList.remove('_hidden');
        amigosContent.classList.add('_hidden');
        gruposContent.classList.add('_hidden');
        renderSolicitudes();
    });

    // Eventos modal
    document.addEventListener('click', function(e) {
        if (e.target.id === '_cc_btn_new_group') {
            showCreateGroupModal();
        }
        if (e.target.id === '_cc_btn_create') {
            createGroup();
        }
        if (e.target.id === '_cc_btn_cancel_group') {
            hideCreateGroupModal();
        }
    });

    document.getElementById('_cc_create_group_modal').addEventListener('click', function(e) {
        if (e.target === this) {
            hideCreateGroupModal();
        }
    });

    // Eventos modal de llamadas
    document.getElementById('_cc_btn_video_call').addEventListener('click', startVideoCall);
    document.getElementById('_cc_btn_audio_call').addEventListener('click', startAudioCall);
    document.getElementById('_cc_btn_cancel_call').addEventListener('click', hideCallModal);

    document.getElementById('_cc_call_modal').addEventListener('click', function(e) {
        if (e.target === this) {
            hideCallModal();
        }
    });

    // Cargar datos iniciales
    var session = getSession();
    currentUser = session.usuario || '';
    usuarios = getUsuarios();
    loadGrupos();
    loadSolicitudes();

})();
