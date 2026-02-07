# 📚 Guide des Composants shadcn/ui

## Introduction

**shadcn/ui** est une collection de composants réutilisables construits avec Radix UI et Tailwind CSS.

**Avantage Principal**: Copier/coller du code - vous êtes propriétaire du code!

## Composants Disponibles

### ✅ Déjà Installés dans ce Projet

- **Button** - `components/ui/button.tsx`
- **Input** - `components/ui/input.tsx`
- **Dialog** - `components/ui/dialog.tsx`
- **DropdownMenu** - `components/ui/dropdown-menu.tsx`
- **Progress** - `components/ui/progress.tsx`
- **Separator** - `components/ui/separator.tsx`
- **Tooltip** - `components/ui/tooltip.tsx`
- **Textarea** - `components/ui/textarea.tsx`

### 📦 Composants à Ajouter

Installez d'autres composants avec:

```bash
npx shadcn-ui@latest add [composant]
```

#### Recommandés pour Google Drive Clone:

```bash
# Navigation
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add pagination

# Formulaires
npx shadcn-ui@latest add select
npx shadcn-ui@latest add checkbox
npx shadcn-ui@latest add radio-group
npx shadcn-ui@latest add form

# Affichage
npx shadcn-ui@latest add card
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add alert
npx shadcn-ui@latest add table
npx shadcn-ui@latest add context-menu

# Interactions
npx shadcn-ui@latest add command
npx shadcn-ui@latest add scroll-area
npx shadcn-ui@latest add resizable
```

## 📖 Utilisation des Composants

### Button

```tsx
import { Button } from '@/components/ui/button'

export default function Example() {
  return (
    <>
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
      <Button size="icon">→</Button>
    </>
  )
}
```

### Input

```tsx
import { Input } from '@/components/ui/input'

export default function Example() {
  return (
    <Input placeholder="Enter text..." />
  )
}
```

### Dialog

```tsx
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Title</DialogTitle>
          <DialogDescription>Description</DialogDescription>
        </DialogHeader>
        <div>Content</div>
        <DialogFooter>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

### Dropdown Menu

```tsx
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'

export default function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Options</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Edit</DropdownMenuItem>
        <DropdownMenuItem>Share</DropdownMenuItem>
        <DropdownMenuItem>Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

### Tooltip

```tsx
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

export default function Example() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent>
          <p>This is a tooltip</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
```

### Progress

```tsx
import { Progress } from '@/components/ui/progress'

export default function Example() {
  return <Progress value={65} />
}
```

## 🎨 Personnalisation

### Changer les Couleurs Globales

Modifiez `app/globals.css`:

```css
:root {
  --primary: 217.2 91.2% 59.8%;      /* Bleu */
  --destructive: 0 84.27% 60.2%;     /* Rouge */
  --muted: 0 0% 96.1%;                /* Gris clair */
}
```

### Personnaliser un Composant

```tsx
import { Button } from '@/components/ui/button'

export default function CustomButton() {
  return (
    <Button className="bg-purple-600 hover:bg-purple-700">
      Custom Color
    </Button>
  )
}
```

## 🔗 Sites Similaires pour Composants

1. **shadcn/ui** (Recommandé) - https://ui.shadcn.com
   - Copier/coller du code
   - Basé sur Radix UI + Tailwind
   
2. **Headless UI** - https://headlessui.com
   - Composants non-stérisés
   - Excellent pour la personnalisation
   
3. **Radix UI** - https://radix-ui.com
   - Low-level primitives
   - Très flexible
   
4. **Chakra UI** - https://chakra-ui.com
   - Prêt à l'emploi
   - Accessibilité garantie
   
5. **Mantine** - https://mantine.dev
   - Hooks, composants, utilitaires
   - Grande communauté
   
6. **daisyUI** - https://daisyui.com
   - Composants Tailwind CSS purs
   - Très légers
   
7. **Storybook** - https://storybook.js.org
   - Plateforme de développement
   - Showcase du code

## 🚀 Prochaines Étapes

1. Installez les composants dont vous avez besoin
2. Copiez et adaptez le code
3. Personnalisez avec vos couleurs
4. Testez dans `http://localhost:3000`

---

**Besoin d'aide?** Consultez https://ui.shadcn.com/docs
