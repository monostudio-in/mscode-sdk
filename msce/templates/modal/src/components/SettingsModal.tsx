import * as React from 'react';
import { window } from '@mscode/api';
import { components } from '@mscode/ui';

const { Modal, Collapsible, Button, InputBox, Icon } = components;

export const SettingsModal: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [projectName, setProjectName] = React.useState('My Awesome App');
  const [dbHost, setDbHost] = React.useState('localhost');
  const [dbPort, setDbPort] = React.useState('5432');
  const [apiKey, setApiKey] = React.useState('');

  const handleSave = () => {
    window.toast.success(`Saved settings for "${projectName || 'Workspace'}"`);
    setIsOpen(false);
  };

  return (
    <div style={{ padding: '12px' }}>
      {/* Trigger Button — always pass label text as children, icon as React element */}
      <Button
        variant="type1"
        fullWidth
        icon={<Icon name="settings" size={14} />}
        onClick={() => setIsOpen(true)}
      >
        Open Advanced Settings
      </Button>

      <Modal
        isOpen={isOpen}
        title="Advanced Configuration"
        iconName="settings-gear"
        onClose={() => setIsOpen(false)}
        footerActions={
          <React.Fragment>
            <Button variant="type2" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="type1" onClick={handleSave}>
              Save &amp; Apply
            </Button>
          </React.Fragment>
        }
      >
        <div style={{ padding: '12px 5px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* General Section */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '12px',
                marginBottom: '6px',
                color: 'var(--ms-text-faded)',
              }}
            >
              Workspace Name
            </label>
            <InputBox
              value={projectName}
              onChange={setProjectName}
              placeholder="Enter workspace name..."
            />
          </div>

          {/* Section 1: Database Configuration */}
          <Collapsible
            title="Database Configuration"
            defaultExpanded={true}
            style={{ border: '1px solid var(--ms-border-light)', overflow: 'hidden' }}
            headerStyle={{ backgroundColor: 'var(--ms-bg-activity)' }}
            actions={[
              {
                id: 'test-conn',
                icon: 'refresh',
                label: 'Test Connection',
                onClick: () => window.toast.info(`Testing ${dbHost}:${dbPort}...`),
              },
            ]}
          >
            <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <InputBox
                value={dbHost}
                onChange={setDbHost}
                placeholder="Database URL (e.g. localhost)"
              />
              <InputBox
                value={dbPort}
                onChange={setDbPort}
                placeholder="Port (e.g. 5432)"
                type="number"
              />
            </div>
          </Collapsible>

          {/* Section 2: API Keys & Secrets */}
          <Collapsible
            title="API Keys & Secrets"
            defaultExpanded={false}
            iconExpanded="key"
            iconCollapsed="key"
            style={{ border: '1px solid var(--ms-border-light)', overflow: 'hidden' }}
            headerStyle={{ backgroundColor: 'var(--ms-bg-activity)' }}
            actions={[
              {
                id: 'clear-keys',
                icon: 'trash',
                label: 'Clear Key',
                onClick: () => {
                  setApiKey('');
                  window.toast.info('Cleared API key field.');
                },
              },
            ]}
          >
            <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p
                style={{
                  margin: 0,
                  fontSize: '11px',
                  color: 'var(--ms-text-faded)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <Icon name="info" size={12} />
                Store real tokens using mscode.secrets.store().
              </p>
              <InputBox
                value={apiKey}
                onChange={setApiKey}
                type="password"
                placeholder="Enter your secret token..."
              />
            </div>
          </Collapsible>
        </div>
      </Modal>
    </div>
  );
};
