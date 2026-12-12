// Next 16 builds with Turbopack by default, but Nextra 2 configures webpack,
// so the dev and build scripts in package.json pass --webpack.
const withNextra = require('nextra')({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.tsx',
})

module.exports = withNextra()
