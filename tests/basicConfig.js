const basicConfig = {
  //   baseUrl: 'http://127.0.0.1:3000/', // Is PatternLab Server, or could be our own site.
  baseUrl: './public/', // Paths are relative to current working directory.
  projectId: 'tachyons-sass-haru', // Replace the value "sample project" by the id of your project. It can be any string (e.g., "my-website").
  // These match the committed reference images in
  // tests/backstop_data/bitmaps_reference, which were captured at these sizes
  // (mainConfig.js used to pass width and height the wrong way round). If you
  // change them, regenerate and approve the references, see the README.
  viewports: [
    { key: 'small', width: 500, height: 240 },
    { key: 'medium', width: 800, height: 500 },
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
