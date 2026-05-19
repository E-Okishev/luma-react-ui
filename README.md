# Luma React UI ✨

Lightweight React UI library with TypeScript support.

Reusable UI components with support for:

- TypeScript
- Storybook
- Vitest
- React Testing Library
- CSS Modules

---

## Installation

```bash
npm install luma-react-ui
```

Import styles:

```tsx
import "luma-react-ui/luma-react-ui.css";
```

Use components:

```tsx
import { Button } from "luma-react-ui";

export default function App() {
  return <Button color="accent">Click me</Button>;
}
```

---

## Components

Current:

- Button
- Icon

Planned:

- Input
- Checkbox
- Switch
- Badge
- Avatar
- Modal
- Tooltip
- Select

## Storybook

Coming soon.

## Tests

Built with:
Vitest
React Testing Library

---

## Button examples

### Variants

```tsx
<Button>Default</Button>

<Button variant="outlined">
  Outlined
</Button>

<Button variant="text">
  Text
</Button>
```

### Colors

```tsx
<Button color="success">
  Success
</Button>

<Button color="danger">
  Danger
</Button>
```

### Loading

```tsx
<Button loading>Save</Button>
```

### Icons

```tsx
<Button beforeIcon={<Icon />}>Map</Button>
```

---

## Development

Run Storybook:

```bash
npm run storybook
```

Run tests:

```bash
npm run test
```

---

## License

MIT

## Author

Created by Egor Okishev

NPM:

https://www.npmjs.com/package/luma-react-ui
