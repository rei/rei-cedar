import { addons } from 'storybook/manager-api';
import { cedarTheme } from './cedar-theme';

// Load Cedar fonts and sidebar overrides in the manager frame
import './manager.css';

// Register the Design panel (custom properties beside Controls)
import './design/DesignPanel';

addons.setConfig({
  theme: cedarTheme,
  showPanel: false,
});
