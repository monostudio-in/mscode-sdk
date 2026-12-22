import * as React from 'react';
import { window } from '@mscode/api';
import { components } from '@mscode/ui';
import { loadSavedToken, saveToken } from '../services/appService';

const { Modal, Button, InputBox, Select } = components;

export interface ConfigModalProps {
  isOpen: boolean;
  environment: string;
  onEnvironmentChange: (env: string) => void;
  onClose: () => void;
}

const ENV_OPTIONS = [
  { value: 'development', label: 'Development' },
  { value: 'staging', label: 'Staging' },
  { value: 'production', label: 'Production' },
];

export const ConfigModal: React.FC<ConfigModalProps> = ({
  isOpen,
  environment,
  onEnvironmentChange,
  onClose,
}) => {
  const [token, setToken] = React.useState('');

  React.useEffect(() => {
    if (!isOpen) return;
    let active = true;
    void loadSavedToken().then((saved) => {
      if (active) setToken(saved);
    });
    return () => {
      active = false;
    };
  }, [isOpen]);

  const handleSave = async () => {
    await saveToken(token);
    window.toast.success(`Profile saved (${environment}).`);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      title="Extension Settings"
      iconName="settings-gear"
      onClose={onClose}
      footerActions={
        <React.Fragment>
          <Button variant="type2" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="type1" onClick={() => void handleSave()}>
            Save
          </Button>
        </React.Fragment>
      }
    >
      <div style={{ padding: '12px 5px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'var(--ms-text-faded)' }}>
            Active Environment
          </label>
          <Select options={ENV_OPTIONS} value={environment} onChange={onEnvironmentChange} portal />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'var(--ms-text-faded)' }}>
            API Token (stored via mscode.secrets)
          </label>
          <InputBox
            value={token}
            onChange={setToken}
            type="password"
            placeholder="Paste token or leave empty to clear…"
          />
        </div>
      </div>
    </Modal>
  );
};
