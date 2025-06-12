# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
    npx expo start
   ```

## Reset all caches

   ```bash
   rm -rf node_modules
   npm cache clean --force
   npm install
   watchman watch-del-all
   rm -fr $TMPDIR/haste-map-*
   rm -rf $TMPDIR/metro-cache
   npx expo start --clear
   ```

## Updates

`eas update --channel production --rollout-percentage=100 --message "message"`