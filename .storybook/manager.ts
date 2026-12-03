import { addons } from 'storybook/manager-api';
import { cedarTheme } from './cedar-theme';

// Cedar semantic tokens as CSS custom properties, so manager.css can use
// var(--cdr-*) exactly like the preview frame does.
import '@rei/cdr-tokens/css';

// Load Cedar fonts and sidebar overrides in the manager frame
import './manager.css';

addons.setConfig({
  theme: cedarTheme,
  showPanel: false,
});
