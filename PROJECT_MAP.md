# 🗺️ Project Map - Vue Complète du Projet

## 📊 Arborescence du Projet

```
GoogleDriveClone/
│
├── 📄 Configuration Files
│   ├── package.json              # Dépendances npm
│   ├── tsconfig.json             # Configuration TypeScript
│   ├── next.config.js            # Configuration Next.js
│   ├── tailwind.config.ts        # Configuration Tailwind CSS
│   ├── postcss.config.js         # Configuration PostCSS
│   ├── .env.example              # Variables d'environnement exemple
│   ├── .gitignore                # Fichiers à ignorer
│   └── .vercelignore             # Fichiers à ignorer sur Vercel
│
├── 📚 Documentation
│   ├── README.md                 # Vue d'ensemble du projet
│   ├── INSTALLATION.md           # Guide complet d'installation
│   ├── COMPONENTS.md             # Guide des composants shadcn/ui
│   ├── QUICKSTART.md             # Démarrage rapide
│   └── PROJECT_MAP.md            # Ce fichier
│
├── 🗄️ Database
│   └── schema.sql                # Script SQL - Structure BD
│
├── 🎨 CSS & Styles
│   └── app/globals.css           # Styles globaux et variables CSS
│
├── 📱 Frontend (app/ - Next.js App Router)
│   ├── app/
│   │   ├── layout.tsx            # Layout principal
│   │   ├── page.tsx              # Page d'accueil / Drive
│   │   ├── globals.css           # Styles CSS
│   │   │
│   │   ├── auth/
│   │   │   └── page.tsx          # Page de connexion/inscription
│   │   │
│   │   └── api/                  # API Routes
│   │       ├── auth/
│   │       │   ├── login/route.ts        # POST /api/auth/login
│   │       │   └── register/route.ts     # POST /api/auth/register
│   │       │
│   │       ├── drive/
│   │       │   └── route.ts      # GET /api/drive (lister fichiers/dossiers)
│   │       │
│   │       ├── files/
│   │       │   ├── upload/route.ts       # POST /api/files/upload
│   │       │   └── [id]/route.ts         # DELETE /api/files/[id]
│   │       │
│   │       └── folders/
│   │           └── create/route.ts       # POST /api/folders/create
│   │
│   ├── 🧩 Components (Composants React)
│   │   ├── ui/                   # Composants shadcn/ui
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── progress.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── tooltip.tsx
│   │   │   └── textarea.tsx
│   │   │
│   │   ├── Header.tsx            # Barre d'en-tête avec logo
│   │   ├── Sidebar.tsx           # Menu latéral/navigation
│   │   ├── AuthDialog.tsx        # Dialogue de connexion/inscription
│   │   ├── FileUploadArea.tsx    # Zone drag & drop
│   │   ├── CreateFolderDialog.tsx # Dialogue création dossier
│   │   ├── FilePreview.tsx       # Aperçu des fichiers
│   │   └── index.ts              # Exports centralisés (optionnel)
│   │
│   └── 📚 Utilities & Hooks
│       └── lib/
│           ├── db.ts             # Connexion MySQL
│           ├── store.ts          # Store Zustand
│           ├── utils.ts          # Fonctions utilitaires
│           └── components-guide.ts # Guide des composants
│
├── 📦 public/                    # Fichiers statiques
│   └── uploads/                  # Fichiers uploadés par utilisateurs
│
└── node_modules/                 # Dépendances (après npm install)
```

---

## 🔄 Flux de Données

### Authentification
```
Page Auth (app/auth/page.tsx)
    ↓
AuthDialog Component
    ↓
POST /api/auth/register ou /api/auth/login
    ↓
MySQL Users Table
    ↓
Session Cookie
    ↓
Redirect à /
```

### Upload de Fichier
```
FileUploadArea Component
    ↓
Drag & Drop ou Click
    ↓
POST /api/files/upload (FormData)
    ↓
Sauvegarder sur /public/uploads
    ↓
INSERT dans BD (files table)
    ↓
Mettre à jour Store Zustand
    ↓
Afficher dans Liste
```

### Lister Fichiers
```
Page / (Drive)
    ↓
useEffect() → GET /api/drive
    ↓
Query BD (SELECT files WHERE user_id = ?)
    ↓
JSON Response
    ↓
Store Zustand updated
    ↓
Re-render affichant fichiers/dossiers
```

---

## 🎯 Points d'Entrée Principaux

### Pour les Utilisateurs
- **Homepage**: `http://localhost:3000/auth` ou `/` → Page Drive
- **Login**: Cliquez "Sign In" → AuthDialog
- **Register**: Cliquez "Get Started" → AuthDialog

### Pour les Développeurs
- **Frontend Entry**: `app/layout.tsx` → `app/page.tsx`
- **API Entry**: `app/api/**/route.ts`
- **Component Entry**: `components/**/*.tsx`
- **Store Entry**: `lib/store.ts` (Zustand)
- **DB Entry**: `lib/db.ts`

---

## 🔌 Endpoints API

```
┌─ Authentication
├─ POST   /api/auth/login              Connexion
├─ POST   /api/auth/register           Inscription
│
├─ Drive Content
├─ GET    /api/drive?path=/            Lister fichiers/dossiers
│
├─ Files
├─ POST   /api/files/upload            Uploader fichier
├─ DELETE /api/files/[id]              Supprimer fichier
│
└─ Folders
  └─ POST   /api/folders/create         Créer dossier
```

---

## 🧪 Structure des Tests

Pour ajouter des tests, créez:

```
GoogleDriveClone/
├── __tests__/
│   ├── unit/
│   │   ├── lib.test.ts
│   │   └── components.test.tsx
│   ├── integration/
│   │   └── api.test.ts
│   └── e2e/
│       └── drive.spec.ts
```

Installez les outils de test:
```bash
npm install -D jest @testing-library/react
```

---

## 🎨 Architecture des Composants

### Hiérarchie des Composants

```
App (RootLayout)
├── Header
│   ├── Logo/Brand
│   ├── Settings Button
│   └── Dropdown Menu (Profile)
│
├── Sidebar
│   ├── MenuItem (My Drive)
│   ├── MenuItem (Starred)
│   ├── MenuItem (Recent)
│   ├── MenuItem (Shared)
│   ├── MenuItem (Trash)
│   └── Storage Info + Progress Bar
│
└── Main Content Area
    ├── Breadcrumb Navigation
    ├── Action Buttons (Upload, New Folder)
    ├── Search Bar
    ├── Storage Indicator
    ├── File Upload Area (Drag & Drop)
    │
    ├── Folders Grid
    │   └── Folder Card (with actions dropdown)
    │
    ├── Files List
    │   └── File Row (with actions dropdown)
    │
    └── Empty State (si vide)
```

---

## 📊 État Global (Zustand Store)

```typescript
useDriveStore = {
  user: User | null,              // Utilisateur connecté
  files: File[],                  // Liste des fichiers
  folders: Folder[],              // Liste des dossiers
  currentPath: string,            // Chemin actuel
  loading: boolean,               // État de chargement
  
  // Setters
  setUser(user)
  setFiles(files)
  setFolders(folders)
  setCurrentPath(path)
  setLoading(loading)
}
```

---

## 🔐 Modèle de Données

### Users Table
```sql
id (INT)
username (VARCHAR)
email (VARCHAR) - UNIQUE
password (VARCHAR) - hashed with bcrypt
folder_name (VARCHAR)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

### Files Table
```sql
id (INT)
user_id (INT) - FK to users
file_name (VARCHAR)
file_path (VARCHAR)
file_size (BIGINT)
mime_type (VARCHAR)
folder (VARCHAR)
uploaded_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

### Folders Table
```sql
id (INT)
user_id (INT) - FK to users
folder_name (VARCHAR)
parent_path (VARCHAR)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

---

## 🚀 Chemins du Déploiement

### Option 1: Vercel (Recommandé)
```
1. git push vers GitHub
2. Importer sur Vercel
3. Ajouter variables .env
4. Deploy!
```

### Option 2: Docker + Heroku
```
Créer Dockerfile
docker-compose.yml
Pusher sur Heroku
```

### Option 3: VPS + PM2
```
npm run build
pm2 start npm --name "drive" -- start
Configurer reverse proxy Nginx
```

---

## 📦 Dépendances Principales

```json
{
  "next": "^14.0.0",              // Framework Next.js
  "react": "^18.2.0",             // React
  "typescript": "^5.3.0",         // TypeScript
  "tailwindcss": "^3.3.6",        // CSS utility framework
  "@radix-ui/*": "Latest",        // UI primitives
  "zustand": "^4.4.1",            // State management
  "lucide-react": "^0.294.0",     // Icons
  "mysql2": "^3.6.5",             // MySQL client
  "bcryptjs": "^2.4.3"            // Password hashing
}
```

---

## 🎓 Guides et Tutoriels

- 📖 `README.md` - Vue d'ensemble générale
- 🚀 `QUICKSTART.md` - Démarrage rapide en 5 min
- 📚 `INSTALLATION.md` - Guide complet d'installation
- 🎨 `COMPONENTS.md` - Utiliser les composants shadcn/ui
- 🗺️ `PROJECT_MAP.md` - Ce fichier

---

## ✅ Checklist de Fonctionnalités

- ✅ Interface moderne responsif
- ✅ Authentification (Login/Register)
- ✅ Upload fichiers
- ✅ Créer dossiers
- ✅ Lister fichiers/dossiers
- ✅ Recherche
- ✅ Indicateur stockage
- ✅ Actions fichiers (preview, etc.)
- ⏳ Partage fichiers
- ⏳ Comments collaboration
- ⏳ Version history
- ⏳ Preview fichiers (images, PDF)

---

## 🎯 Prochaines Étapes

1. **Démarrer**: `npm run dev`
2. **Tester**: Créer un compte et uploader un fichier
3. **Personnaliser**: Changer les couleurs et le logo
4. **Ajouter**: Composants shadcn/ui supplémentaires
5. **Déployer**: Vercel, Railway, ou autre service

---

**Dernière mise à jour**: 7 Février 2026
**Version**: 1.0.0
**Status**: Production Ready ✅
