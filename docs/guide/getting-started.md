# Getting Started

Design7 UI is a strict TypeScript Data Grid and accessible UI component suite with zero third-party runtime dependencies, supporting **React** (`@design7/react`), **Angular** (`@design7/angular`), and **React Native** (`@design7/react-native`, a 0.x package; see [React Native](/react-native/getting-started)).

## Requirements

- **React:** `18.0.0` or higher (`react` and `react-dom` peer dependencies for `@design7/react`)
- **Angular:** `19.0.0` or higher (tested on 19.2) (supports both standalone components and `NgModule`, see [Angular Getting Started](/angular/getting-started))
- **TypeScript:** `5.x` recommended (ships full `.d.ts` declarations)

## Installation

Install the core engine, framework UI package, and theme stylesheets:

::: code-group

```sh [React (pnpm)]
pnpm add @design7/react @design7/core @design7/themes
```

```sh [Angular (pnpm)]
pnpm add @design7/angular @design7/core @design7/themes
```

```sh [React (npm)]
npm install @design7/react @design7/core @design7/themes
```

```sh [Angular (npm)]
npm install @design7/angular @design7/core @design7/themes
```

:::

If you need Excel (`.xlsx`) export, also install `@design7/excel-export`:

```sh
pnpm add @design7/excel-export
```

## Import Styles

Import `@design7/themes/light.css` once in your app entry (it includes `base.css` component styles and default `:root` light tokens). To support runtime Dark mode switching, import `@design7/themes/dark.css` as well:

```tsx
import '@design7/themes/light.css';
import '@design7/themes/dark.css';
```

Toggle dark mode on any container (or `<html>`) with `data-d7-theme="dark"`:

```html
<html data-d7-theme="dark">
```

## Minimal Example

```tsx
import '@design7/themes/light.css';
import { Button, Card, Grid, Stack, TextBox } from '@design7/react';
import type { ColumnDef } from '@design7/core';
import { useState } from 'react';

interface Task {
  id: number;
  title: string;
  done: boolean;
}

const columns: ColumnDef<Task>[] = [
  { field: 'id', header: 'ID', type: 'number', width: 70 },
  { field: 'title', header: 'Title', type: 'text', editable: true },
  { field: 'done', header: 'Done', type: 'boolean', width: 90 },
];

export function App() {
  const [query, setQuery] = useState('');
  const [tasks] = useState<Task[]>([
    { id: 1, title: 'Install @design7 packages', done: true },
    { id: 2, title: 'Configure light and dark themes', done: false },
  ]);

  return (
    <Stack gap={4}>
      <Card title="Tasks" headerExtra={<Button variant="primary">New Task</Button>}>
        <Stack gap={3}>
          <TextBox
            label="Quick filter"
            value={query}
            onChange={setQuery}
            placeholder="Type to filter..."
            showClearButton
          />
          <Grid
            data={tasks}
            columns={columns}
            rowKey={(r) => String(r.id)}
            editMode="cell"
            aria-label="Tasks"
          />
        </Stack>
      </Card>
    </Stack>
  );
}
```

## Next Steps

- Learn about the five packages in [Packages Overview](/guide/packages)
- Customize colors and typography in [Theming & CSS Tokens](/guide/theming)
- Explore the `<Grid>` component in [Grid & ColumnDef](/grid/overview)
