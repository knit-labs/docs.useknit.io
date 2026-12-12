// Next 16 builds with Turbopack by default, but Nextra 2 configures webpack,
// so the dev and build scripts in package.json pass --webpack.
const withNextra = require('nextra')({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.tsx',
})

module.exports = withNextra({
  // Next 16's `next dev` writes its own instructions for AI agents into
  // AGENTS.md. That file holds our rules only, so both blocks stay off.
  agentRules: false,
  experimental: { agentUpgrade: false },
})
