# Familiar Module Template

Template for building [Familiar](https://github.com/The-Mad-Architects/familiar) modules.

## Quick Start

1. Click "Use this template" on GitHub (or clone)
2. Rename files and update `manifest.js` with your module ID
3. Implement your logic in the module file
4. Test: `npm test`
5. Create a GitHub Release and submit to the [registry](https://github.com/The-Mad-Architects/familiar-registry)

## Structure

```
├── manifest.js         # Module identity + capabilities
├── my-module.js        # Your module implementation
├── package.json        # Node.js project config
├── test/
│   └── my-module.test.js
└── .github/workflows/
    └── test.yml        # CI: runs tests on push
```

## Connection Standard v1

Every Familiar module must export:

| Export | Type | Description |
|--------|------|-------------|
| `manifest` | object | Module identity, capabilities, dependencies |
| `start(deps)` | function | Called on startup with injected dependencies |
| `stop()` | function | Called on shutdown |
| `health()` | function | Returns `{ ok: boolean, detail: string }` |

### Dependencies (`deps`)

- `deps.log` — Pino logger scoped to your module
- `deps.get(capability)` — Request a capability from another module
- `deps.config` — Module-specific configuration

### manifest.js Fields

| Field | Required | Description |
|-------|----------|-------------|
| `id` | ✓ | Unique identifier (e.g., `my-org.my-module`) |
| `name` | ✓ | Display name |
| `revision` | ✓ | Always `'v1'` for Connection Standard v1 |
| `version` | ✓ | Semver (e.g., `'0.1.0'`) |
| `provides` | ✓ | Array of capabilities your module offers |
| `requires` | ✓ | Array of capabilities your module needs |
| `enhancedBy` | | Optional soft dependencies |

## Publishing

See the [registry CONTRIBUTING guide](https://github.com/The-Mad-Architects/familiar-registry/blob/main/CONTRIBUTING.md) and [SIGNING.md](https://github.com/The-Mad-Architects/familiar-registry/blob/main/SIGNING.md).

## License

MIT
