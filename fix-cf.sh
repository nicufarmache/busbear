#!/bin/bash
mv web-build/assets/node_modules/* web-build/assets/
# Check the operating system
if [[ "$OSTYPE" == "darwin"* ]]; then
  # MacOS: Use BSD sed
  find web-build/_expo/static/js/web/ -type f -print0 | xargs -0 sed -i '' 's/assets\/node_modules/assets/g'
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
  # Linux: Use GNU sed
  find web-build/_expo/static/js/web/ -type f -print0 | xargs -0 sed -i 's/assets\/node_modules/assets/g'
else
  echo "Unsupported OS: $OSTYPE"
  exit 1
fi