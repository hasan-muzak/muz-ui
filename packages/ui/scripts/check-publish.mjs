// Stops a publish that would ship `catalog:` and `workspace:` versions to npm.
// Only pnpm replaces them with real versions as it packs; npm publishes package.json
// as it is, and then no app outside this monorepo can install the package (0.2.0).
const agent = process.env.npm_config_user_agent ?? ''

if (!agent.startsWith('pnpm/')) {
  console.error([
    '',
    '  Publish @badelellc/ui with pnpm, not npm:',
    '',
    '    npx -y pnpm@12.26.0 publish --access public',
    '',
    '  npm would publish "catalog:" as the version of every dependency,',
    '  and apps outside this monorepo could not install it.',
    '',
  ].join('\n'))
  process.exit(1)
}
