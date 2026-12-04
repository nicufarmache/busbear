const { withGradleProperties } = require('expo/config-plugins');

/**
 * Increases Gradle heap and JVM Metaspace limits in android/gradle.properties
 * to prevent KSP OutOfMemoryError: Metaspace during release builds.
 */
function withAndroidGradleMemory(config) {
  return withGradleProperties(config, (cfg) => {
    const key = 'org.gradle.jvmargs';
    const value = '-Xmx4096m -XX:MaxMetaspaceSize=1024m';
    const existing = cfg.modResults.find(
      (item) => item.type === 'property' && item.key === key
    );
    if (existing) {
      existing.value = value;
    } else {
      cfg.modResults.push({ type: 'property', key, value });
    }
    return cfg;
  });
}

module.exports = withAndroidGradleMemory;
