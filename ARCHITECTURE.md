# 🏗️ Application Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    GOOGLE DRIVE CLONE                            │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                  USER INTERFACE (React)                   │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │                    Header.tsx                       │ │   │
│  │  │  (Logo, Settings, User Menu)                       │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │  ┌──────────────────────────────────────────────────────┐ │   │
│  │  │ Sidebar.tsx      │     Main Content (page.tsx)       │ │   │
│  │  │ ─────────────    │     ──────────────────────────    │ │   │
│  │  │ • My Drive       │     • Search Bar                  │ │   │
│  │  │ • Starred        │     • Upload Area (Drag & Drop)   │ │   │
│  │  │ • Recent         │     • Create Folder Dialog        │ │   │
│  │  │ • Shared with me │     • Files Grid                  │ │   │
│  │  │ • Trash          │     • Folders Grid                │ │   │
│  │  │ • Storage Info   │     • Storage Indicator           │ │   │
│  │  └──────────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────────────┘ │
│                                     ↓                             │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              STATE MANAGEMENT (Zustand)                  │   │
│  │  ┌────────────────────────────────────────────────────┐ │   │
│  │  │ Store:                                             │ │   │
│  │  │  • user (current logged-in user)                  │ │   │
│  │  │  • files (list of files)                          │ │   │
│  │  │  • folders (list of folders)                      │ │   │
│  │  │  • currentPath (current directory)                │ │   │
│  │  │  • loading (loading state)                        │ │   │
│  │  └────────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                               ↓
┌─────────────────────────────────────────────────────────────────┐
│                    NEXT.JS API ROUTES                           │
│  ┌─────────────────┬──────────────┬─────────────────────────┐  │
│  │   Auth Routes   │  Drive API   │    File Operations      │  │
│  ├─────────────────┼──────────────┼─────────────────────────┤  │
│  │ POST /login     │ GET /drive   │ POST /files/upload      │  │
│  │ POST /register  │  ?path=/     │ DELETE /files/[id]      │  │
│  │                 │              │ POST /folders/create    │  │
│  └─────────────────┴──────────────┴─────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                               ↓
┌─────────────────────────────────────────────────────────────────┐
│                   MYSQL DATABASE                                │
│  ┌──────────┬──────────┬──────────┬──────────┐                 │
│  │  Users   │  Files   │ Folders  │ Shares   │                 │
│  │  ──────  │  ──────  │ ───────  │ ──────   │                 │
│  │ • id     │ • id     │ • id     │ • id     │                 │
│  │ • email  │ • user_id│ • user_id│ • file_id│                 │
│  │ • pass   │ • name   │ • name   │ • user_id│                 │
│  │ • user   │ • size   │ • path   │ • perm   │                 │
│  │ • folder │ • mime   │ • parent │          │                 │
│  └──────────┴──────────┴──────────┴──────────┘                 │
└─────────────────────────────────────────────────────────────────┘
                               ↓
┌─────────────────────────────────────────────────────────────────┐
│                  FILE STORAGE                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  /public/uploads/  (User uploaded files)               │  │
│  │  ├── [timestamp]_document.pdf                          │  │
│  │  ├── [timestamp]_image.jpg                             │  │
│  │  └── [timestamp]_spreadsheet.xlsx                      │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

### 1. User Registration

```
User clicks "Create Account"
    ↓
AuthDialog opens (mode: 'register')
    ↓
User fills form (username, email, password)
    ↓
POST /api/auth/register
    ↓
Backend:
  • Hash password (bcryptjs)
  • INSERT into users table
  • Create user folder
  • Set session cookie
    ↓
Redirect to /
    ↓
Drive interface loads
```

### 2. Upload File

```
User drags file to upload area
    ↓
FileUploadArea detects drop
    ↓
FormData created with file
    ↓
POST /api/files/upload
    ↓
Backend:
  • Save file to /public/uploads/
  • Record in database (files table)
  • Return response
    ↓
useEffect triggers re-fetch
    ↓
GET /api/drive
    ↓
Store updated with new files
    ↓
UI re-renders with new file
```

### 3. Create Folder

```
User clicks "New Folder" button
    ↓
CreateFolderDialog opens
    ↓
User enters folder name
    ↓
POST /api/folders/create
    ↓
Backend:
  • INSERT into folders table
  • Generate unique ID
  • Return success
    ↓
Dialog closes
    ↓
GET /api/drive re-triggers
    ↓
New folder appears in grid
```

---

## Component Hierarchy

```
RootLayout
├── Header
│   ├── Logo
│   ├── Settings Button
│   └── User Dropdown Menu
│
├── Sidebar
│   ├── Menu Items
│   │   ├── My Drive (active)
│   │   ├── Starred
│   │   ├── Recent
│   │   ├── Shared with me
│   │   └── Trash
│   └── Storage Info
│       ├── Usage text
│       └── Progress bar
│
└── Main Content
    ├── Breadcrumb
    ├── Action Buttons
    │   ├── Upload Button
    │   └── New Folder Button
    ├── Search Bar
    ├── File Upload Area
    ├── Folders Section
    │   └── Folder Cards (Grid)
    │       └── Dropdown Menu
    ├── Files Section
    │   └── File Rows (List)
    │       └── Dropdown Menu
    └── Empty State (if empty)

Dialog Overlays:
├── AuthDialog (for login/register)
└── CreateFolderDialog
```

---

## File Path Structure in URL

```
Root: /
├── /MyDocuments
│   ├── /Projects
│   │   └── /WebProject
│   └── /Reports
├── /Screenshots
└── /Downloads
    └── /2024
```

URL becomes: `/MyDocuments/Projects/WebProject`

Database stores as: `parent_path = '/MyDocuments/Projects'`
                   `folder_name = 'WebProject'`

---

## Authentication Flow

```
First Visit
├─→ Check Session Cookie
│  ├─→ Valid? → Load /drive
│  └─→ Invalid? → Show /auth
│
Login Page
├─→ User enters email + password
├─→ POST /api/auth/login
│  ├─→ Find user in DB
│  ├─→ Hash & compare password
│  ├─→ Match? → Create session
│  └─→ No match? → Show error
├─→ Session cookie set
└─→ Redirect to /drive

Register Page
├─→ User enters username + email + password
├─→ POST /api/auth/register
│  ├─→ Check email not taken
│  ├─→ Hash password
│  ├─→ INSERT into users
│  ├─→ Create user folder
│  └─→ Create session
└─→ Auto login to /drive
```

---

## State Management (Zustand Store)

```
useDriveStore
│
├─ Getters:
│  ├─ user: User | null
│  ├─ files: File[]
│  ├─ folders: Folder[]
│  ├─ currentPath: string
│  └─ loading: boolean
│
└─ Setters:
   ├─ setUser(user: User)
   ├─ setFiles(files: File[])
   ├─ setFolders(folders: Folder[])
   ├─ setCurrentPath(path: string)
   └─ setLoading(loading: boolean)

Usage in Components:
─────────────────────────
const { files, folders } = useDriveStore()
const files = useDriveStore((state) => state.files)
```

---

## Styling Architecture

```
Tailwind CSS + Shadcn/UI
│
├─ Global Styles (app/globals.css)
│  ├─ CSS Variables (colors, sizes)
│  ├─ @tailwind directives
│  └─ @layer customizations
│
├─ Component Styles (Tailwind classes)
│  ├─ shadcn/ui components (pre-styled)
│  └─ Custom components (inline Tailwind)
│
└─ Dark Mode Support (built-in)
   └─ --dark class variables
```

Color System:
```
:root {
  --primary: 217.2 91.2% 59.8%;      (Blue)
  --secondary: 0 0% 96.1%;           (Light gray)
  --destructive: 0 84.27% 60.2%;     (Red)
  --muted: 0 0% 96.1%;               (Gray)
  --background: 0 0% 100%;           (White)
  --foreground: 0 0% 3.6%;           (Near black)
}
```

---

## API Endpoints Summary

```
Authentication
───────────────────────────────────────
POST /api/auth/login
  Body: { email, password }
  Return: { success, userId }
  Cookie: sessionId

POST /api/auth/register
  Body: { username, email, password }
  Return: { success, userId }
  Cookie: sessionId

Drive Operations
───────────────────────────────────────
GET /api/drive
  Query: ?path=/MyFolder
  Return: { files: [], folders: [] }

File Operations
───────────────────────────────────────
POST /api/files/upload
  Form: file, folder
  Return: { success, filename }

DELETE /api/files/[id]
  Return: { success }

Folder Operations
───────────────────────────────────────
POST /api/folders/create
  Body: { folderName, parentPath }
  Return: { success, folderId }
```

---

## Database Schema

```
users
├── id (PK)
├── username (UNIQUE)
├── email (UNIQUE)
├── password (hashed)
├── folder_name
├── created_at
└── updated_at

files
├── id (PK)
├── user_id (FK)
├── file_name
├── file_path
├── file_size
├── mime_type
├── folder
├── uploaded_at
└── updated_at

folders
├── id (PK)
├── user_id (FK)
├── folder_name
├── parent_path
├── created_at
└── updated_at
```

---

## Request/Response Examples

### Register Request
```bash
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secretPassword123"
}

Response:
{
  "success": true,
  "userId": 42
}
```

### Upload Request
```bash
POST /api/files/upload
Content-Type: multipart/form-data

file: [binary file data]
folder: /MyDocuments

Response:
{
  "success": true,
  "filename": "1707309600000_document.pdf",
  "size": 2048576
}
```

### Get Drive Contents
```bash
GET /api/drive?path=/MyDocuments

Response:
{
  "files": [
    {
      "id": 1,
      "name": "document.pdf",
      "size": 2048576,
      "mimeType": "application/pdf",
      "createdAt": "2024-02-07T10:30:00Z"
    }
  ],
  "folders": [
    {
      "id": 5,
      "name": "Projects",
      "parentPath": "/MyDocuments",
      "createdAt": "2024-02-07T09:15:00Z"
    }
  ]
}
```

---

**This architecture ensures a modern, scalable, and maintainable application!** 🚀
