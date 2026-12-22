import * as React from 'react';
import { window } from '@mscode/api';
import { components } from '@mscode/ui';
import { getOutputChannel, getWorkspaceSummary, logLine } from '../services/appService';
import { ConfigModal } from './ConfigModal';

const { Button, Collapsible, Icon, InputBox, Select } = components;

export interface ControlPanelProps {
  onOpenSummary: () => void;
  onEnvChange?: (env: string) => void;
}

const ENV_OPTIONS = [
  { value: 'development', label: 'Development' },
  { value: 'staging', label: 'Staging' },
  { value: 'production', label: 'Production' },
];

export const ControlPanel: React.FC<ControlPanelProps> = ({ onOpenSummary, onEnvChange }) => {
  const summary = getWorkspaceSummary();
  const [environment, setEnvironment] = React.useState(summary.env);
  const [note, setNote] = React.useState('');
  const [modalOpen, setModalOpen] = React.useState(false);

  const handleEnv = (nextEnv: string) => {
    setEnvironment(nextEnv);
    onEnvChange?.(nextEnv);
    logLine(`Switched environment to ${nextEnv}.`);
  };

  return (
    <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <Collapsible title="Quick Controls" defaultExpanded={true}>
        <div style={{ padding: '8px 4px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Select options={ENV_OPTIONS} value={environment} onChange={handleEnv} portal />
          <InputBox
            value={note}
            onChange={setNote}
            placeholder="Write a quick log message…"
          />
          <Button
            variant="type1"
            fullWidth
            icon={<Icon name="play" size={14} />}
            onClick={() => {
              logLine(note.trim() || `Ping from ${environment}`);
              getOutputChannel().show();
              setNote('');
            }}
          >
            Send to Output
          </Button>
        </div>
      </Collapsible>

      <Collapsible title="Panels & Dialogs" defaultExpanded={true}>
        <div style={{ padding: '8px 4px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Button
            variant="type2"
            fullWidth
            icon={<Icon name="settings" size={14} />}
            onClick={() => setModalOpen(true)}
          >
            Open Config Modal
          </Button>
          <Button
            variant="type2"
            fullWidth
            icon={<Icon name="window" size={14} />}
            onClick={onOpenSummary}
          >
            Open Summary Tab
          </Button>
          <Button
            variant="ghost"
            fullWidth
            icon={<Icon name="list-selection" size={14} />}
            onClick={async () => {
              const picked = await window.showQuickPick(
                [
                  { id: 'log', label: 'Log Workspace Info', leftIcon: 'info' },
                  { id: 'toast', label: 'Show Success Toast', leftIcon: 'check' },
                ],
                { placeHolder: 'Run quick action…' },
              );
              if (picked?.id === 'log') {
                logLine(`Workspace: ${summary.name} (${summary.path})`);
                getOutputChannel().show();
              } else if (picked?.id === 'toast') {
                window.toast.success(`Environment: ${environment}`);
              }
            }}
          >
            Quick Pick Actions
          </Button>
        </div>
      </Collapsible>

      <ConfigModal
        isOpen={modalOpen}
        environment={environment}
        onEnvironmentChange={handleEnv}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
};
