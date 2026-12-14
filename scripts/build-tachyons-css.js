// Writes Tachyons' own CSS with its classes renamed to their Solus names, so
// that the reference images come from Tachyons but use the same templates.
// Keep RENAMES in step with test.mjs in solus-tachyons-sass.
const fs = require('fs')
const path = require('path')

const RENAMES = [
  [/^br-100(?=$|-)/, 'r-100p'],
  [/^br--?(pill|inherit|initial|unset|top|right|bottom|left)(?=$|-)/, 'r-$1'],
  [/^br(\d)/, 'r-$1'],
  [/^(w|h|mw|min-h)-(\d+)/, '$1-$2p'],
  [/^n([arblt])(\d)/, 'm$1-n$2'],
  [/^(top|right|bottom|left)--(\d)/, '$1-n$2'],
  [/^([a-z]+)(\d)/, '$1-$2'],
  [/--/, '-']
]

// Duplicates of .f-subheadline and .f-headline, which would clash with the
// new names of .f5 and .f6.
const REMOVED = /^\.f-[56](-ns|-m|-l)?$/

function rename (name) {
  const [pattern, replacement] =
    RENAMES.find(([pattern]) => pattern.test(name)) ?? []
  return pattern ? name.replace(pattern, replacement) : name
}

const source = fs.readFileSync(require.resolve('tachyons/css/tachyons.css'), 'utf8')
const css = source
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/([^{}]+)\{/g, (match, prelude) => {
    if (prelude.trim().startsWith('@')) return match
    const selectors = prelude.split(',').filter((selector) => !REMOVED.test(selector.trim()))
    return selectors.join(',').replace(/\.([a-z][\w-]*)/gi, (_, name) => `.${rename(name)}`) + '{'
  })

const file = path.join(__dirname, '../source/css/vendor/tachyons-renamed.css')
fs.mkdirSync(path.dirname(file), { recursive: true })
fs.writeFileSync(file, css)
