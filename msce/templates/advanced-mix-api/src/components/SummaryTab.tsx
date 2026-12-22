import * as React from 'react';
import { window } from '@mscode/api';
import { components } from '@mscode/ui';
import { getOutputChannel, getWorkspaceSummary, logLine } from '../services/appService';

const { Button, Icon, RichText } = components;

export const SummaryTab: React.FC = () => {
  const info = getWorkspaceSummary();

  const markdown = [
    '## {{EXT_NAME}} — Summary',
    `This tab combines \`mscode.window.registerCustomTab\`, \`mscode.workspace\`, \`mscode.window.createOutputChannel\`, and \`@mscode/ui\`.`,
    '',
    `- **Workspace:** ${info.name}`,
    `- **Path:** \`${info.path}\``,
    `- **Default Profile:** \`${info.env}\``,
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
        gap: '14px',
      }}
    >
      <RichText text={markdown} />

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <Button
          variant="type1"
          icon={<Icon name="output" size={14} />}
          onClick={() => {
            logLine('Opened output channel from Summary tab.');
            getOutputChannel().show();
          }}
        >
          Show Output Log
        </Button>
        <Button
          variant="type2"
          icon={<Icon name="globe" size={14} />}
          onClick={() => {
            void window.browser.open({
              url: 'https://monostudio-code.vercel.app',
              title: 'Mono Studio',
              location: 'tab',
            });
          }}
        >
          Open Mono Browser
        </Button>
      </div>
    </div>
  );
};
