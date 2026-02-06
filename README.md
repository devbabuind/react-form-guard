# react-form-guard

A small React hook to prevent users from losing unsaved form data.

## Install

```bash
npm install react-form-guard
```

## Usage

```tsx
import { useFormGuard } from 'react-form-guard';

function ProfileForm() {
  const { setDirty, reset, isDirty } = useFormGuard();

  return (
    <form
      onChange={() => setDirty(true)}
      onSubmit={(event) => {
        event.preventDefault();
        // submit...
        reset();
      }}
    >
      <input name="name" />
      <button type="submit">Save</button>
      {isDirty && <span>Unsaved changes</span>}
    </form>
  );
}
```

## API

```ts
useFormGuard(options?: {
  enabled?: boolean;
  message?: string;
}): {
  isDirty: boolean;
  setDirty: (next?: boolean) => void;
  reset: () => void;
}
```

- `enabled`: Toggle the guard on/off (default: `true`).
- `message`: Custom text for the `beforeunload` dialog. Some browsers ignore custom messages.

## Notes

- This hook uses the browser `beforeunload` event. For SPA route changes, you should also add a router-level guard (React Router, Next.js, etc.) if needed.

## Storybook

```bash
npm run storybook
```

## License

MIT
