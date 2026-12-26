// ===== BOTÓN FLOTANTE DE WHATSAPP =====
(function () {
    if (document.getElementById('_whatsapp_btn')) return;

    // ---- CSS ----
    var style = document.createElement('style');
    style.textContent = [
        '#_whatsapp_btn{',
            'position:fixed;bottom:24px;right:88px;z-index:9990;',
            'width:52px;height:52px;border-radius:50%;',
            'background:#25d366;',
            'color:#fff;border:none;cursor:pointer;',
            'box-shadow:0 4px 18px rgba(37,211,102,0.4),0 1px 4px rgba(37,211,102,0.2);',
            'display:flex;align-items:center;justify-content:center;',
            'transition:box-shadow 0.2s,transform 0.18s;',
            'font-family:Poppins,sans-serif;',
            'text-decoration:none;',
        '}',
        '#_whatsapp_btn:hover{box-shadow:0 6px 24px rgba(37,211,102,0.5),0 2px 6px rgba(37,211,102,0.3);transform:scale(1.07);}',
        '#_whatsapp_btn:active{transform:scale(0.95);}',
        '#_whatsapp_btn svg{width:24px;height:24px;flex-shrink:0;}',
    ].join('');
    document.head.appendChild(style);

    // ---- Botón flotante ----
    var btn = document.createElement('a');
    btn.id = '_whatsapp_btn';
    btn.href = 'https://wa.me/526647672067';
    btn.target = '_blank';
    btn.title = 'Contacta por WhatsApp';
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>';
    document.body.appendChild(btn);

})();