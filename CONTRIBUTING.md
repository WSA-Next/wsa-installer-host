# Contributing

This repository is currently a minimal Node.js project scaffold for an Express-based portfolio application. Its `package.json` sets npm's `private` flag to prevent publication and specifies Node.js 20 or later with `start` / `dev` scripts. Confirm the intended application scope with maintainers before proposing product-specific functionality.

## Development Setup

```bash
npm install
npm run dev
```

The development script runs `node --watch index.js`; the start script runs `node index.js`. The current repository tree may not yet contain the application entry point, so these commands become runnable once `index.js` is added.

## Contribution Guidelines

- Read [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
- Open an issue first for substantial changes or changes that affect deployment behavior.
- Use a focused branch and pull request.
- Keep secrets, environment files, credentials, and personal data out of commits.
- Add tests or reproducible verification as the application gains functionality.
- Describe any environment variables, hosting assumptions, or operational changes in the pull request.

This repository is marked `private` in its package metadata. Do not assume that its source or deployment artifacts are intended for public redistribution.