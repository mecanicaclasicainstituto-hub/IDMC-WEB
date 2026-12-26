# 🚀 CÓMO USAR EXPLORAR USUARIOS v2.0

## ⚡ Acceso Rápido

### Opción 1: Desde VS Code
```
1. Abre el archivo: explore-usuarios.html
2. Click derecho → "Open with Live Server" (si tienes la extensión)
3. O arrastra a tu navegador favorito
```

### Opción 2: Ruta Completa
```
C:\Users\Usuario\Documents\IDMC-WEB-main\IDMC-WEB-main\explore-usuarios.html
```

### Opción 3: Desde Terminal
```bash
cd C:\Users\Usuario\Documents\IDMC-WEB-main\IDMC-WEB-main
start explore-usuarios.html
```

---

## 🎯 Pantalla Principal

Cuando abres la página ves esto:

```
┌─────────────────────────────────────────┐
│ 🌐 Explorar Comunidad      🔔   👤      │
├─────────────────────────────────────────┤
│ [Miembros] [Sugerencias] [Amigos] [...] │
├─────────────────────────────────────────┤
│ 🔍 Buscar miembros...  [Buscar]         │
├─────────────────────────────────────────┤
│                                         │
│  Tarjeta 1    Tarjeta 2    Tarjeta 3    │
│  Usuario      Usuario      Usuario      │
│                                         │
└─────────────────────────────────────────┘
```

---

## 📌 LAS 4 PESTAÑAS Y CÓMO USARLAS

### 1️⃣ PESTAÑA "MIEMBROS"
**¿Qué hace?** Muestra TODOS los miembros de la plataforma

**Cómo usar:**
1. Se carga automáticamente al abrir la página
2. Ve todas las personas registradas
3. **Buscar:** Escribe nombre o @usuario en el buscador
4. **Click en tarjeta:** Abre el perfil completo
5. **Enviar solicitud:** Desde el modal, botón "Agregar Amigo"

**Pasos:**
```
Abre página → Ve miembros → Busca alguien (opcional) → Click → Envía solicitud
```

---

### 2️⃣ PESTAÑA "SUGERENCIA DE SEGUIMIENTO"
**¿Qué hace?** Muestra hasta 20 personas recomendadas para seguir

**Criterios inteligentes:**
- ✅ Personas que NO son amigos
- ✅ Sin solicitud de amistad pendiente
- ✅ No eres tú mismo
- ✅ Perfectas para descubrir gente nueva

**Cómo usar:**
1. Click en pestaña "Sugerencia de Seguimiento"
2. Ve los perfiles recomendados
3. No hay búsqueda (es una lista fija)
4. **Click en tarjeta:** Abre el perfil
5. **Enviar solicitud:** Desde el modal

**Pasos:**
```
Click pestaña → Ve sugerencias → Click en persona → Envía solicitud
```

---

### 3️⃣ PESTAÑA "MIS AMIGOS"
**¿Qué hace?** Muestra SOLO tus amigos confirmados

**Cómo usar:**
1. Click en pestaña "Mis Amigos"
2. Ve la lista de amigos confirmados
3. **Click en tarjeta:** Abre el perfil
4. Ver estado en línea (🟢 En línea o ⚫ Desconectado)

**Pasos:**
```
Click pestaña → Ve tus amigos → Click para más detalles
```

---

### 4️⃣ PESTAÑA "SOLICITUDES"
**¿Qué hace?** Muestra solicitudes de amistad QUE RECIBISTE

**Cómo usar:**
1. Click en pestaña "Solicitudes"
2. Ve quién te envió solicitudes
3. **Botón "Aceptar":** Confirma la amistad ✓
4. **Botón "Rechazar":** Rechaza la solicitud ✗
5. También puedes ver el badge en la campana 🔔 (si tienes solicitudes)

**Pasos:**
```
Click pestaña → Ve solicitudes → Aceptar o Rechazar
```

---

## 👤 PERFIL COMPLETO (MODAL)

Cuando haces click en cualquier tarjeta, se abre un modal con:

```
┌──────────────────────────────┐
│ [Avatar] Nombre              │ X
│          @usuario            │
│          🟢 En línea         │
├──────────────────────────────┤
│ "Mi bio o descripción aquí"  │
├──────────────────────────────┤
│ 5 Cursos Completados         │
│ 2 Cursos En Progreso         │
├──────────────────────────────┤
│ [+ Agregar Amigo] [Cerrar]   │
└──────────────────────────────┘
```

**Opciones:**
- ✅ **Ver perfil completo** con avatar grande, bio y estadísticas
- ✅ **Enviar solicitud de amistad** con botón "Agregar Amigo"
- ✅ **Ver estado en línea** (En línea ahora o Desconectado)
- ✅ **Cerrar modal** con botón X o Click fuera

---

## 🔄 FLUJO COMPLETO DE AMISTAD

### Paso 1: Encontrar a alguien
```
Pestaña MIEMBROS o SUGERENCIAS
  ↓
Busca o mira la lista
  ↓
Click en la tarjeta
```

### Paso 2: Ver perfil
```
Se abre MODAL con:
- Avatar grande
- Nombre, usuario, status
- Bio/Descripción
- Cursos
  ↓
Botón "Agregar Amigo"
```

### Paso 3: Enviar solicitud
```
Click "Agregar Amigo"
  ↓
Mensaje de éxito ✓
  ↓
Botón deshabilitado ("Solicitud Enviada")
```

### Paso 4: Esperar respuesta
```
La otra persona recibe tu solicitud en su pestaña SOLICITUDES
  ↓
Ella elige: Aceptar ✓ o Rechazar ✗
```

### Paso 5: Amistad confirmada
```
Si acepta:
  ↓
Aparecen en AMBAS listas de "MIS AMIGOS"
  ↓
¡CONECTADOS! 🎉
```

---

## 🔍 BÚSQUEDA (Pestaña Miembros)

### Cómo buscar
1. **En la pestaña "MIEMBROS"**, escribe en el buscador
2. Puedes buscar por:
   - **Nombre completo:** "Juan Pérez"
   - **Username:** "@juanperez"
   - **Parcial:** "Juan" o "@jua"

### Ejemplos
```
Escribe: "ana"      → Muestra: Ana, Mariana, Roxana...
Escribe: "@edu"     → Muestra: @eduardoguez, @eduardomil...
Escribe: "prog"     → Muestra: Programador, en Progreso...
```

### Resultado de búsqueda
- Muestra primeros 20 resultados
- Si hay más, ve a página 2, 3, etc. con los botones abajo
- Haz click en cualquier resultado para ver perfil

---

## 📄 PAGINACIÓN

Cuando buscas o ves miembros:

```
Si hay 50+ resultados, verás botones:

[1] [2] [3] [4] [5]

Click en un número → Siguiente página
Scroll automático arriba
```

**Detalles:**
- 20 usuarios por página
- Funciona en Miembros y búsquedas
- No aparece si hay pocos resultados

---

## 🟢 ESTADO EN LÍNEA

Cada usuario muestra su estado:

### 🟢 En línea
Significa que el usuario está conectado AHORA
```
Usuario viendo la plataforma en este momento
```

### ⚫ Desconectado (con tiempo)
Significa que fue visto hace X tiempo
```
"Desconectado" - Último visto hace 5 minutos
"Desconectado" - Último visto hace 2 horas
"Desconectado" - Último visto hace 1 día
```

**El estado se actualiza:**
- Al abrir la página
- Cuando vuelves a la pestaña (si estabas en otra ventana)
- Automáticamente cada vez que el usuario se conecta/desconecta

---

## 🔔 NOTIFICACIONES

### Badge en campana
```
🔔 (sin número) = Sin solicitudes nuevas
🔔 (con número) = Tienes N solicitudes

El número se actualiza automáticamente
```

### Ir a solicitudes
```
Click en 🔔 (campana) = Va directamente a pestaña SOLICITUDES
```

---

## ⚙️ CONFIGURACIONES Y TIPS

### Limpiar búsqueda
1. En la pestaña "MIEMBROS"
2. Borra el texto del buscador
3. Verás todos los miembros de nuevo

### Ver perfil de amigos
1. Pestaña "MIS AMIGOS"
2. Click en la tarjeta
3. Se abre el modal

### Gestionar solicitudes
1. Pestaña "SOLICITUDES"
2. Para cada solicitud: Aceptar ✓ o Rechazar ✗
3. Se actualiza automáticamente

### Cambiar perfil personal
1. Click en 👤 (arriba a la derecha)
2. Te lleva a tu perfil personal

---

## 📱 EN MÓVIL

La página es 100% responsive:

```
📱 Móvil:
- 1 columna de usuarios
- Botones adaptados
- Búsqueda full-width
- Todo funciona igual

💻 Desktop:
- 3 columnas de usuarios
- Interfaz más espaciada
- Mejor aprovechamiento de pantalla
```

---

## ❓ PREGUNTAS FRECUENTES

### P: ¿Dónde puedo buscar usuarios?
**R:** En la pestaña "MIEMBROS" hay un buscador integrado

### P: ¿Cómo envío una solicitud de amistad?
**R:** 1) Ve a Miembros o Sugerencias 2) Click en tarjeta 3) Botón "Agregar Amigo"

### P: ¿Dónde veo mis amigos?
**R:** Pestaña "MIS AMIGOS"

### P: ¿Dónde veo las solicitudes que me enviaron?
**R:** Pestaña "SOLICITUDES"

### P: ¿Cómo sé si alguien está en línea?
**R:** Cada tarjeta muestra status: 🟢 En línea o ⚫ Desconectado

### P: ¿Puedo buscar en Sugerencias?
**R:** No, es una lista fija de recomendaciones. Usa "MIEMBROS" para buscar

### P: ¿Las sugerencias se actualizan?
**R:** Sí, automáticamente cuando aceptas/rechazas solicitudes o agregas amigos

### P: ¿Funciona en móvil?
**R:** ¡Sí! 100% responsive en todos los dispositivos

### P: ¿Dónde está mi perfil?
**R:** Click en 👤 (arriba derecha) → Tu perfil personal

---

## 🎓 CONSEJOS

✅ **Mejor experiencia:**
1. Revisa primero "SUGERENCIAS" - son recomendaciones personalizadas
2. Usa "MIEMBROS" cuando busques alguien específico
3. Mantén amigos que te interesen - mejor comunidad
4. Responde solicitudes rápido - builds relationships

✅ **Búsqueda efectiva:**
1. Comienza con 2-3 letras del nombre
2. Los resultados se filtran automáticamente
3. Click en imagen para más detalles

✅ **Gestionar amistades:**
1. Aceptar solicitudes beneficia a ambos
2. Rechazar es normal si no conoces a la persona
3. Puedes buscar de nuevo más tarde

---

## 🚀 ¡LISTO PARA USAR!

**Tu página está 100% operativa con:**
- ✅ Búsqueda de miembros
- ✅ Sugerencias inteligentes
- ✅ Gestión de amistades
- ✅ Estado en línea
- ✅ Interfaz moderna
- ✅ Responsive design

**Abre ahora:**
```
explore-usuarios.html
```

**¡A disfrutar de la comunidad! 🎉**

---

**Versión:** 2.0  
**Fecha:** Diciembre 2024  
**Estado:** ✅ Completo y funcional  
