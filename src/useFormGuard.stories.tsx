import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { useFormGuard } from './useFormGuard';

const meta: Meta = {
  title: 'Hooks/useFormGuard',
  parameters: {
    docs: {
      description: {
        component:
          'Type in the form to mark it dirty. Try refreshing or closing the tab to see the browser warning.'
      }
    }
  },
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj;

function DemoForm() {
  const { isDirty, setDirty, reset } = useFormGuard();
  const [value, setValue] = useState('');

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: 420 }}>
      <h3>Profile Form</h3>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          reset();
        }}
      >
        <label style={{ display: 'block', marginBottom: 8 }}>
          Name
        </label>
        <input
          style={{ width: '100%', padding: 8, marginBottom: 12 }}
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setDirty(true);
          }}
          placeholder="Type to make form dirty"
        />
        <button type="submit">Save</button>
      </form>
      <p style={{ marginTop: 12 }}>
        Status: <strong>{isDirty ? 'Dirty' : 'Clean'}</strong>
      </p>
      <button
        type="button"
        onClick={() => {
          setValue('');
          reset();
        }}
      >
        Reset
      </button>
      <p style={{ marginTop: 12, fontSize: 12, color: '#555' }}>
        Tip: the browser confirmation dialog only appears on actual page unloads
        (refresh, close tab, navigate away).
      </p>
    </div>
  );
}

export const Basic: Story = {
  render: () => <DemoForm />
};
