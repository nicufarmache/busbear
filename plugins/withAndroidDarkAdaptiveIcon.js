const fs = require('fs');
const path = require('path');
const {
  AndroidConfig,
  withAndroidColorsNight,
  withDangerousMod,
} = require('expo/config-plugins');
const { generateImageAsync } = require('@expo/image-utils');

// Standard Android adaptive icon foreground sizes (108dp * density)
const FOREGROUND_DPI_MAP = {
  'mipmap-night-mdpi': 108,
  'mipmap-night-hdpi': 162,
  'mipmap-night-xhdpi': 216,
  'mipmap-night-xxhdpi': 324,
  'mipmap-night-xxxhdpi': 432,
};

/**
 * Expo config plugin that adds Android `-night` adaptive icon resources
 * (`mipmap-night-*\/ic_launcher_foreground.png` and `values-night/colors.xml`
 * `iconBackground`) so launchers that support night-mode adaptive icons switch
 * automatically with the system dark theme.
 */
function withAndroidDarkAdaptiveIcon(config, options = {}) {
  const foregroundImage =
    options.foregroundImage || './assets/images/adaptive-icon-dark.png';
  const backgroundColor = options.backgroundColor || '#151D30';

  // 1. Set dark iconBackground in res/values-night/colors.xml
  config = withAndroidColorsNight(config, (cfg) => {
    cfg.modResults = AndroidConfig.Colors.assignColorValue(cfg.modResults, {
      name: 'iconBackground',
      value: backgroundColor,
    });
    return cfg;
  });

  // 2. Generate res/mipmap-night-*/ic_launcher_foreground.png
  config = withDangerousMod(config, [
    'android',
    async (cfg) => {
      const projectRoot = cfg.modRequest.projectRoot;
      const resRoot = path.join(
        cfg.modRequest.platformProjectRoot,
        'app',
        'src',
        'main',
        'res'
      );
      const srcPath = path.resolve(projectRoot, foregroundImage);

      if (!fs.existsSync(srcPath)) {
        throw new Error(
          `withAndroidDarkAdaptiveIcon: foregroundImage not found at ${srcPath}`
        );
      }

      for (const [folder, size] of Object.entries(FOREGROUND_DPI_MAP)) {
        const outDir = path.join(resRoot, folder);
        fs.mkdirSync(outDir, { recursive: true });

        const { source } = await generateImageAsync(
          { projectRoot, cacheType: 'android-dark-adaptive-icon' },
          {
            src: srcPath,
            width: size,
            height: size,
            resizeMode: 'cover',
            backgroundColor: 'transparent',
          }
        );

        fs.writeFileSync(
          path.join(outDir, 'ic_launcher_foreground.png'),
          source
        );
      }

      return cfg;
    },
  ]);

  return config;
}

module.exports = withAndroidDarkAdaptiveIcon;
