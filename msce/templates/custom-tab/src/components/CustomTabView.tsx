import * as React from 'react';
import { window, workspace } from '@mscode/api';
import { components } from '@mscode/ui';

const { Button, Icon, InputBox, RichText } = components;

export const CustomTabView: React.FC = () => {
  const [note, setNote] = React.useState('Hello from a custom React tab!');
  const workspacePath = workspace.workspacePath || 'No folder open';

  const markdown = [
    `## {{EXT_NAME}}`,
    `Active workspace: \`${workspacePath}\``,
    '',
    'Edit the note below or customize this component in `src/components/CustomTabView.tsx`.',
  ].join('\n');

  return (
    <div
      style={{
        height: '100%',
        overflowY: 'auto',
        padding: '20px',
        color: 'var(--ms-text-main, #e5e7eb)',
        background: 'var(--ms-editor-bg, var(--ms-bg-main, #1e1e1e))',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <RichText text={markdown} />

      <div style={{ maxWidth: '460px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <InputBox value={note} onChange={setNote} placeholder="Write a quick note..." />
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button
            variant="type1"
            icon={<Icon name="check" size={14} />}
            onClick={() => window.toast.success(`Note: ${note}`)}
          >
            Show Toast
          </Button>
          <Button
            variant="type2"
            icon={<Icon name="clear-all" size={14} />}
            onClick={() => setNote('')}
          >
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
};
