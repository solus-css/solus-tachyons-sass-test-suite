const basicConfig = {
  //   baseUrl: 'http://127.0.0.1:3000/', // Is PatternLab Server, or could be our own site.
  baseUrl: './public/', // Paths are relative to current working directory.
  projectId: 'solus-tachyons', // Prefixes every reference and test image file name.
  // One viewport inside each Tachyons breakpoint range:
  //   small:  below 30em (480px), the base, un-suffixed classes
  //   medium: 30em to 60em (480px to 960px), the -ns and -m classes
  //   large:  60em (960px) and above, the -ns and -l classes
  // The committed reference images in tests/backstop_data/bitmaps_reference
  // were captured from Tachyons v4.12.0 at these sizes. If you change them,
  // regenerate the references, see the README.
  viewports: [
    { key: 'small', width: 320, height: 640 },
    { key: 'medium', width: 768, height: 1024 },
    { key: 'large', width: 1280, height: 800 }
    // { key: '1080v', width: 1920, height: 1080 },
    // { key: '1440v', width: 2560, height: 1440 }
  ],
  relativeUrls: [
    ...require('./paths/baseTypography'),
    ...require('./paths/baseLayout'),
    ...require('./paths/baseTheming'),
    ...require('./paths/baseElements')
  ]
}
module.exports = basicConfig
