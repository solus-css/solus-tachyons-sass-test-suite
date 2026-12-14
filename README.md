# Solus-Tachyons Test Suite

A visual regression test suite for Solus-Tachyons built using [Pattern Lab](https://patternlab.io/) and [BackstopJS](https://github.com/garris/BackstopJS).

The primary goal of this test suite is to test possible regressions against the last major Tachyons build [v4.12.0](https://github.com/tachyons-css/tachyons/), released on [npm](https://www.npmjs.com/package/tachyons).

This suite is largely a subset of the Tachyons documentation. Eventually, as Solus-Tachyons diverges from the parent project, we will expand this into a more comprehensive documentation source for Solus-Tachyons.

## Getting Started

The suite needs Node.js 22.22.2 or later in the 22 line, 24.15.0 or later in the 24 line, or 26 and above. `.npmrc` sets `engine-strict`, so `npm install` stops with `EBADENGINE` on older versions.

To build the suite:

```bash
git clone https://github.com/solus-css/solus-tachyons-sass-test-suite.git
cd solus-tachyons-sass-test-suite
npm install
npm run setup
```

Available commands

```bash
npm run setup               # runs tachyons:build, tachyons:reference, patternlab:setup, patternlab:build
npm run tests               # runs the backstopjs test suite
npm run tests:reference     # replace the reference images with the current build, see below
npm run tests:approve       # approve the backstopjs test results from the last run
npm run tests:clean         # remove all backstopjs test results from tests/backstop_data/bitmaps_test/*
npm run tests:report        # open the backstopjs test report
npm run tachyons:build      # build tachyons scss partials
npm run tachyons:reference  # build Tachyons v4.12.0 with the Solus class names
npm run patternlab:build    # build patternlab patterns library in ./public
npm run patternlab:start    # start the patternlab server
npm run patternlab:setup    # setup patternlab
npm run patternlab:help     # patternlab help
npm run patternlab:version  # patternlab version
```

### Base Settings

PatternLab: `./patternlab-config.json`
BackstopJS: `./tests/basicConfig.js`,`./tests/mainConfig.js`

### Changing Tachyons versions

The template `source/_meta/_head.hbs` links to two builds in `./source/css/vendor/`: `solus-tachyons.css`, and `tachyons-renamed.css`, which is Tachyons v4.12.0. Simply comment out the one that you wish to run the project against.

Solus-Tachyons v0.2.0 renamed many classes, such as `.pa3` to `.pa-3`, and the templates use the new names. `scripts/build-tachyons-css.js` gives Tachyons' own CSS the same class names, without changing any styles, so both builds work with the same templates.

The script `npm run tachyons:build` builds the configured version of solus-tachyons-sass, installed as a dependency, and built automatically via `npm run setup`.

### Adding new patterns and tests

New patterns can be created by adding new handlebars `.hbs` template files, with markdown sidecar files for metadata, in `source/_patterns/*`. See [PatternLab documentation](https://patternlab.io/docs/adding-new-patterns/) for details. Once a new pattern is added, run `npm run patternlab:build` to generate the static HTML output in `public/patterns/*`.

New patterns can be added to BackstopJS by adding relative paths to the newly generated html files in `tests/basicConfig.js`. Collections of relative paths can be found in `./tests/paths/*`. See [BackstopJS documentation](https://github.com/garris/BackstopJS/blob/master/docs/adding-tests.md) for details.

## Adding new breakpoints

Breakpoints for BackstopJS visual regression tests can be added in `tests/basicConfig.js`. Note that if you want these added to the PatternLab UI, you must add them to the `ishViewportRange` array in `./patternlab-config.json`.

The committed reference images were captured from Tachyons v4.12.0 with one viewport inside each Tachyons breakpoint range:

| Viewport | Size     | Range covered                                     |
| -------- | -------- | ------------------------------------------------- |
| `small`  | 320×640  | Below 30em (480px): the base, un-suffixed classes |
| `medium` | 768×1024 | 30em to 60em (480px to 960px): `-ns` and `-m`     |
| `large`  | 1280×800 | 60em (960px) and above: `-ns` and `-l`            |

If you change a viewport or add a pattern, regenerate the references:

1. In `source/_meta/_head.hbs`, switch to the `tachyons-renamed.css` link (see [Changing Tachyons versions](#changing-tachyons-versions)).
2. Run `npm run patternlab:build`, then `npm run tests:reference`. This replaces every reference image.
3. Switch `_head.hbs` back to Solus-Tachyons, run `npm run patternlab:build`, then `npm run tests`.

Text rendering differs between operating systems and fonts. The committed references were captured on macOS, so expect differences if you run the tests elsewhere.
