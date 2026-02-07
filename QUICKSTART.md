# 🎯 Quick Start Guide

## Démarrage Rapide en 5 Minutes

### 1. Installation (1 min)
```bash
cd GoogleDriveClone
npm install
```

### 2. Base de Données (1 min)
Exécutez `database/schema.sql` dans MySQL

### 3. Environnement (1 min)
Créez `.env.local`:
```env
DB_HOST=109.234.167.182
DB_USER=kota1639
DB_PASSWORD=5LKQ-WA6b-FSz#
DB_NAME=kota1639_drive
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 4. Démarrer (1 min)
```bash
npm run dev
```

### 5. Tester (1 min)
Ouvrez http://localhost:3000 et créez un compte!

---

## 📁 Fichiers Importants

### Frontend (React Components)
```
app/page.tsx              ← Page principale du Drive
components/Header.tsx     ← Barre supérieure
components/Sidebar.tsx    ← Menu latéral
components/AuthDialog.tsx ← Login/Register
components/ui/*           ← Composants shadcn/ui
```

### Backend (API Routes)
```
app/api/auth/login        ← Authentification
app/api/auth/register     ← Inscription
app/api/drive             ← Liste fichiers/dossiers
app/api/files/upload      ← Upload fichier
app/api/files/[id]        ← Supprimer fichier
app/api/folders/create    ← Créer dossier
```

### Configuration
```
lib/db.ts                 ← Connexion MySQL
lib/store.ts              ← État avec Zustand
lib/utils.ts              ← Fonctions utilitaires
```

---

## 🎨 Aperçu des Pages

### Page d'Accueil (`/auth`)
- Logo et branding
- Boutons Login/Register
- Présentation des features

### Page Drive (`/`)
- Sidebar avec navigation
- Zone de drag & drop
- Liste fichiers/dossiers
- Barre de recherche
- Indicateur de stockage

---

## 🔧 Modifications Courantes

### Changer les Couleurs

Edit `app/globals.css`:
```css
:root {
  --primary: 234 89% 156%;      /* Purple */
  --destructive: 0 84.27% 60.2%; /* Red */
}
```

### Ajouter un Menu Item

Edit `components/Sidebar.tsx`:
```tsx
const menuItems = [
  { icon: FileText, label: 'My Drive', active: true },
  { icon: Star, label: 'Starred' },
  // Ajoutez ici:
  { icon: Lock, label: 'Private Files' },
]
```

### Changer le Logo

Edit `components/Header.tsx`:
```tsx
<div className="w-8 h-8 bg-gradient-to-br from-[votre-couleur]">
  {/* Votre logo */}
</div>
```

---

## 🧪 Tester les APIs

### Getty les fichiers de l'utilisateur
```bash
curl http://localhost:3000/api/drive?path=/
```

### Créer un dossier
```bash
curl -X POST http://localhost:3000/api/folders/create \
  -H "Content-Type: application/json" \
  -d '{"folderName":"My Folder","parentPath":"/"}'
```

### Uploader un fichier
```bash
curl -X POST http://localhost:3000/api/files/upload \
  -F "file=@myfile.txt" \
  -F "folder=/"
```

---

## 🚀 Variables d'Environnement Utiles

```env
# Base de données
DB_HOST=109.234.167.182
DB_USER=kota1639
DB_PASSWORD=5LKQ-WA6b-FSz#
DB_NAME=kota1639_drive

# URL API
NEXT_PUBLIC_API_URL=http://localhost:3000

# Upload
UPLOAD_DIR=./public/uploads
MAX_FILE_SIZE=5368709120  # 5GB

# JWT (optionnel)
JWT_SECRET=votre_secret_ici

# Email (optionnel)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=votre_email@gmail.com
SMTP_PASS=votre_mot_de_passe
```

---

## 🐛 Commandes Utiles

```bash
# Développement
npm run dev              # Démarrer dev server

# Production
npm run build            # Builder
npm start                # Lancer en prod

# Linting
npm run lint             # Vérifier le code

# MySQL
mysql -u kota1639 -p -h 109.234.167.182 kota1639_drive < database/schema.sql
```

---

## 📚 Ressources

- [Next.js](https://nextjs.org)
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [MySQL](https://www.mysql.com)

---

## ✅ Checklist de Déploiement

- [ ] Tester localement
- [ ] Vérifier les variables .env
- [ ] Builder: `npm run build`
- [ ] Pas d'erreurs?
- [ ] Déployer sur Vercel/Railway/AWS
- [ ] Tester en production
- [ ] Ajouter un domaine personnalisé

---

**Besoin d'aide?** Regardez les fichiers:
- `README.md` - Vue d'ensemble générale
- `INSTALLATION.md` - Guide complet d'installation
- `COMPONENTS.md` - Comment utiliser les composants
