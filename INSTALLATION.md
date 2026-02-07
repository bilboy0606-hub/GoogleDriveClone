<!-- Installation & Setup Guide -->

# 🚀 Guide Complet d'Installation

## 1️⃣ Pré-requis

- **Node.js** 18.17.0 ou supérieur
- **npm** ou **yarn**
- **MySQL** 5.7 ou supérieur (déjà configuré)
- **VS Code** ou un autre IDE

## 2️⃣ Cloner/Créer le Projet

### Option A: Nouveau Dossier
```bash
mkdir GoogleDriveClone
cd GoogleDriveClone
```

### Option B: Depuis le dossier existant
```bash
cd c:\Users\loanj\Desktop\GoogleDriveClone
```

## 3️⃣ Installer les Dépendances

```bash
npm install
```

Cela installera:
- ✅ Next.js 14
- ✅ React 18
- ✅ Tailwind CSS
- ✅ shadcn/ui components
- ✅ MySQL client
- ✅ Zustand (state management)
- ✅ Et bien d'autres...

## 4️⃣ Configuration de la Base de Données

### A. Créer la structure de base

1. Ouvrez MySQL ou phpMyAdmin
2. Exécutez le script SQL: `database/schema.sql`

```sql
-- Ou manuellement:
CREATE DATABASE kota1639_drive CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

3. Importez les tables depuis `database/schema.sql`

### B. Vérifier la connexion

Les paramètres DB sont déjà configurés:

```javascript
// lib/db.ts
DB_HOST: '109.234.167.182'
DB_USER: 'kota1639'
DB_PASSWORD: '5LKQ-WA6b-FSz#'
DB_NAME: 'kota1639_drive'
```

## 5️⃣ Variables d'Environnement

Créez un fichier `.env.local`:

```bash
cp .env.example .env.local
```

Ou créez manuellement `.env.local`:

```env
# Database
DB_HOST=109.234.167.182
DB_USER=kota1639
DB_PASSWORD=5LKQ-WA6b-FSz#
DB_NAME=kota1639_drive

# Next.js
NEXT_PUBLIC_API_URL=http://localhost:3000

# File Upload
UPLOAD_DIR=./public/uploads
MAX_FILE_SIZE=5368709120
```

## 6️⃣ Démarrer le Serveur

### Mode Développement
```bash
npm run dev
```

Accédez à: **http://localhost:3000**

### Mode Production
```bash
npm run build
npm start
```

## 7️⃣ Structure des Dossiers

```
GoogleDriveClone/
├── app/
│   ├── api/                    # Routes API
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── drive/
│   │   ├── files/
│   │   └── folders/
│   ├── auth/                   # Page de connexion
│   ├── page.tsx                # Page d'accueil
│   ├── layout.tsx              # Layout principal
│   └── globals.css
├── components/
│   ├── ui/                     # Composants shadcn/ui
│   │   ├── button.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── progress.tsx
│   │   ├── tooltip.tsx
│   │   └── ...
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── FileUploadArea.tsx
│   ├── CreateFolderDialog.tsx
│   └── AuthDialog.tsx
├── lib/
│   ├── db.ts                   # Connexion MySQL
│   ├── store.ts                # Zustand Store
│   └── utils.ts                # Fonctions utilitaires
├── public/
│   ├── uploads/                # Fichiers uploadés
│   └── ...
├── database/
│   └── schema.sql              # Script SQL
├── .env.example
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 8️⃣ Tests et Vérifications

### Vérifier la Connexion DB
```bash
npm run dev
# Ouvrez http://localhost:3000/api/drive
# Devrait retourner un JSON
```

### Test des Fonctionnalités
1. ✅ Créer un compte
2. ✅ Se connecter
3. ✅ Uploader un fichier
4. ✅ Créer un dossier
5. ✅ Supprimer un fichier

## 9️⃣ Ajouter Plus de Composants shadcn/ui

```bash
# Exemple: Ajouter le composant Tabs
npx shadcn-ui@latest add tabs

# Ou d'autres:
npx shadcn-ui@latest add select
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add context-menu
```

## 🔟 Déployer

### Vercel (Recommandé)
```bash
npm install -g vercel
vercel
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
CMD ["npm", "start"]
```

### Autres Services
- Railway
- Heroku
- AWS
- Google Cloud

## 🎨 Personnalisation

### Changer les Couleurs
Modifiez `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      primary: '#1e40af', // Bleu
      // ... autres couleurs
    }
  }
}
```

### Changer le Logo
Modifiez le composant `Header.tsx`:

```jsx
<div className="w-10 h-10 bg-gradient-to-br from-blue-400...">
  {/* Votre logo ici */}
</div>
```

## 🐛 Troubleshooting

### Erreur: "Cannot find module 'mysql2'"
```bash
npm install mysql2
```

### Erreur: "Port 3000 déjà utilisé"
```bash
# Changer le port:
npm run dev -- -p 3001
```

### Erreur de Connexion BD
1. Vérifiez que MySQL est démarré
2. Vérifiez les paramètres dans `lib/db.ts`
3. Vérifiez les permissions de l'utilisateur MySQL

### Fichiers ne s'uploadent pas
1. Vérifiez que `public/uploads/` existe
2. Vérifiez les permissions d'écriture
3. Vérifiez la taille max du fichier

## 📚 Ressources

- [Next.js Docs](https://nextjs.org/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Radix UI](https://radix-ui.com)
- [Zustand](https://github.com/pmndrs/zustand)

---

✨ **Voilà! Vous êtes prêt à développer!** ✨
