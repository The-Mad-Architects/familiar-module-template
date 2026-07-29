export const manifest = {
  id: 'your-namespace.your-module',  // TODO: change to your unique module ID
  name: 'My Module',                  // TODO: human-readable name
  revision: 'v1',                     // Connection Standard version (keep as v1)
  version: '0.1.0',                   // Your module's semver version
  provides: ['my.capability'],        // TODO: what capabilities does your module offer?
  requires: ['brain.db'],             // TODO: what capabilities does it need from the host?
  enhancedBy: [],                     // Optional: soft dependencies (works without, better with)
};
