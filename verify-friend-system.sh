#!/bin/bash
# ═══════════════════════════════════════════════════════════════
# Script de Verificación - Sistema de Amigos IDMC
# ═══════════════════════════════════════════════════════════════

echo "🔍 Verificando instalación del Sistema de Amigos..."
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

ERRORS=0

# Check database schema
echo "📂 Verificando archivos..."
echo ""

# Schema file
if [ -f "db/schema.ts" ]; then
    if grep -q "export const users = pgTable" db/schema.ts; then
        echo -e "${GREEN}✓${NC} db/schema.ts contiene tabla 'users'"
    else
        echo -e "${RED}✗${NC} db/schema.ts NO contiene tabla 'users'"
        ((ERRORS++))
    fi
    
    if grep -q "export const friendRequests = pgTable" db/schema.ts; then
        echo -e "${GREEN}✓${NC} db/schema.ts contiene tabla 'friendRequests'"
    else
        echo -e "${RED}✗${NC} db/schema.ts NO contiene tabla 'friendRequests'"
        ((ERRORS++))
    fi
else
    echo -e "${RED}✗${NC} No se encontró db/schema.ts"
    ((ERRORS++))
fi

echo ""
echo "🔧 Verificando funciones Netlify..."
echo ""

# Check Netlify functions
FUNCTIONS=(
    "netlify/functions/get-users.mts"
    "netlify/functions/get-user-profile.mts"
    "netlify/functions/send-friend-request.mts"
    "netlify/functions/respond-friend-request.mts"
    "netlify/functions/get-friend-requests.mts"
    "netlify/functions/get-friends.mts"
    "netlify/functions/update-user-profile.mts"
)

for func in "${FUNCTIONS[@]}"; do
    if [ -f "$func" ]; then
        echo -e "${GREEN}✓${NC} $func"
    else
        echo -e "${RED}✗${NC} No se encontró $func"
        ((ERRORS++))
    fi
done

echo ""
echo "📄 Verificando archivos de frontend..."
echo ""

# Check frontend files
FRONTEND=(
    "friend-system.js"
    "explore-usuarios.html"
    "explore-users.js"
    "ejemplo-friend-system.html"
    "FRIEND_SYSTEM_README.md"
    "FRIEND_SYSTEM_INSTALL.js"
)

for file in "${FRONTEND[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓${NC} $file"
    else
        echo -e "${RED}✗${NC} No se encontró $file"
        ((ERRORS++))
    fi
done

echo ""
echo "🗄️  Verificando migración de base de datos..."
echo ""

MIGRATION="netlify/database/migrations/20261231081500_create_friend_system/migration.sql"
if [ -f "$MIGRATION" ]; then
    echo -e "${GREEN}✓${NC} Archivo de migración encontrado"
    if grep -q "CREATE TABLE.*users" "$MIGRATION"; then
        echo -e "${GREEN}✓${NC} Migración contiene tabla 'users'"
    else
        echo -e "${RED}✗${NC} Migración NO contiene tabla 'users'"
        ((ERRORS++))
    fi
else
    echo -e "${RED}✗${NC} No se encontró archivo de migración"
    ((ERRORS++))
fi

echo ""
echo "════════════════════════════════════════════════════════════"

if [ $ERRORS -eq 0 ]; then
    echo -e "${GREEN}✅ TODAS LAS VERIFICACIONES PASARON${NC}"
    echo ""
    echo "Próximos pasos:"
    echo "1. Ejecuta la migración: npm run db:migrate"
    echo "2. Agrega friend-system.js a tu HTML"
    echo "3. Inicializa el sistema: await friendSystemManager.init(userId)"
    echo "4. Abre explore-usuarios.html para ver la interfaz completa"
    echo "5. Consulta ejemplo-friend-system.html para ver ejemplos de código"
    exit 0
else
    echo -e "${RED}❌ SE ENCONTRARON $ERRORS ERRORES${NC}"
    echo ""
    echo "Por favor revisa los archivos faltantes arriba."
    exit 1
fi
