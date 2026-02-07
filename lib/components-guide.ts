// Example of how to fetch and parse shadcn/ui components

export const shadcnComponents = [
  'button',
  'input',
  'dropdown-menu',
  'dialog',
  'progress',
  'tooltip',
  'tabs',
  'select',
  'checkbox',
  'radio-group',
  'switch',
  'alert',
  'card',
  'separator',
  'badge',
]

export async function getShadcnComponentDocs(componentName: string) {
  try {
    const response = await fetch(`https://ui.shadcn.com/docs/components/${componentName}`)
    return await response.text()
  } catch (error) {
    console.error(`Failed to fetch ${componentName} docs:`, error)
    return null
  }
}

export const alternativeComponentLibraries = [
  {
    name: 'Headless UI',
    url: 'https://headlessui.com',
    description: 'Unstyled, accessible components for React',
  },
  {
    name: 'Radix UI',
    url: 'https://radix-ui.com',
    description: 'Low-level UI component library',
  },
  {
    name: 'Chakra UI',
    url: 'https://chakra-ui.com',
    description: 'Component library with built-in accessibility',
  },
  {
    name: 'Mantine',
    url: 'https://mantine.dev',
    description: 'React hooks and components library',
  },
  {
    name: 'daisyUI',
    url: 'https://daisyui.com',
    description: 'Tailwind CSS component library',
  },
  {
    name: 'Material UI',
    url: 'https://mui.com',
    description: 'React components that implement Google Material Design',
  },
  {
    name: 'Ant Design',
    url: 'https://ant.design',
    description: 'Enterprise-grade UI design system',
  },
  {
    name: 'Storybook',
    url: 'https://storybook.js.org',
    description: 'Build and showcase components',
  },
]
