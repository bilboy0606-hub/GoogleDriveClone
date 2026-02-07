# Google Drive Clone - Modern File Management System

Un système de gestion de fichiers moderne et épuré, inspiré par Google Drive, construit avec **React 18**, **Next.js 14**, **TypeScript**, **Tailwind CSS**, et les composants **shadcn/ui**.

## ✨ Caractéristiques

- **Interface Moderne & Épurée** - Design basé sur shadcn/ui avec Tailwind CSS
- **Gestion de Fichiers** - Upload, téléchargement, suppression
- **Gestion de Dossiers** - Créer, organiser, supprimer des dossiers
- **Barre de Recherche** - Rechercher rapidement vos fichiers
- **Gestion du Stockage** - Suivi visuel de l'espace disponible
- **Sidebar Intuitif** - Navigation facile entre vos sections
- **Dropzone** - Drag & drop pour l'upload de fichiers
- **Responsive Design** - Fonctionne sur tous les appareils

## 🛠️ Stack Technologique

- **Frontend**: React 18, Next.js 14, TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand
- **Database**: MySQL
- **Icons**: Lucide React
- **Form Components**: Radix UI

## 🚀 Installation

### Prérequis
- Node.js 18+ 
- MySQL (déjà configuré avec votre base de données)

### Étapes

1. **Ouvrir le dossier dans VS Code**
```bash
cd GoogleDriveClone
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configuration de la Base de Données**

Vos paramètres DB sont déjà configurés:
- Host: `109.234.167.182`
- Database: `kota1639_drive`
- User: `kota1639`
- Password: `5LKQ-WA6b-FSz#`

Ils sont utilisés dans:
- `lib/db.ts` - Connexion MySQL
- `app/api/*` - Routes API

4. **Démarrer le serveur de développement**
```bash
npm run dev
```

5. **Ouvrir dans le navigateur**
```
http://localhost:3000
```

## 📁 Structure du Projet

```
GoogleDriveClone/
├── app/
│   ├── api/              # API Routes (Next.js API)
│   │   ├── drive/
│   │   ├── files/
│   │   └── folders/
│   ├── page.tsx          # Page principale du Drive
│   ├── layout.tsx        # Layout racine
│   └── globals.css       # Styles globaux
├── components/
│   ├── ui/              # Composants shadcn/ui
│   ├── Header.tsx       # Barre d'en-tête
│   ├── Sidebar.tsx      # Menu latéral
│   ├── FileUploadArea.tsx
│   └── CreateFolderDialog.tsx
├── lib/
│   ├── utils.ts         # Utilitaires
│   ├── store.ts         # Zustand Store
│   └── db.ts            # Connexion MySQL
├── public/              # Fichiers statiques
└── package.json         # Dépendances
```

## 🎨 Composants Available

### UI Components (shadcn/ui)
- ✅ Button
- ✅ Input
- ✅ Dialog
- ✅ DropdownMenu
- ✅ Progress
- ✅ Separator

Vous pouvez ajouter plus de composants avec:
```bash
npx shadcn-ui@latest add [nom-composant]
```

## 🔌 API Routes

### GET `/api/drive`
Récupère la liste des fichiers et dossiers

**Paramètres**: `path` (default: `/`)

```javascript
fetch('/api/drive?path=/MyFolder')
  .then(res => res.json())
  .then(data => console.log(data.files, data.folders))
```

### POST `/api/folders/create`
Crée un nouveau dossier

```javascript
fetch('/api/folders/create', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    folderName: 'My Folder',
    parentPath: '/'
  })
})
```

### POST `/api/files/upload`
Télécharge un fichier

```javascript
const formData = new FormData()
formData.append('file', file)
formData.append('folder', '/')

fetch('/api/files/upload', {
  method: 'POST',
  body: formData
})
```

### DELETE `/api/files/[id]`
Supprime un fichier

```javascript
fetch(`/api/files/${fileId}`, { method: 'DELETE' })
```

## 🎯 Prochaines Étapes

Pour améliorer le projet:

1. **Authentification**
   - Ajouter NextAuth.js pour login/register
   - Session management

2. **Fonctionnalités Avancées**
   - Partage de fichiers
   - Commentaires et collaboration
   - Version history
   - Preview de fichiers (images, PDF, text)

3. **Optimisation**
   - Compression d'images
   - Caching
   - CDN pour les fichiers

4. **Sécurité**
   - Validation des uploads
   - Chiffrement des fichiers
   - Rate limiting

## 🌐 Autres Sites de Composants

Pour plus de composants réutilisables:

1. **shadcn/ui** - https://ui.shadcn.com ⭐ (Recommandé)
2. **Headless UI** - https://headlessui.com
3. **Radix UI** - https://radix-ui.com
4. **Mantine** - https://mantine.dev
5. **Storybook** - https://storybook.js.org
6. **SvelteUI** - https://svelteui.org
7. **Chakra UI** - https://chakra-ui.com

## 📝 License

MIT

---

**Créé avec ❤️ pour une gestion de fichiers moderne et fluide**
