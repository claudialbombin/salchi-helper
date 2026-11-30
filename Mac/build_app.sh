#!/bin/bash
#
# Builds Salchi.app from the Swift package.
#
#   ./build_app.sh
#
# There is a single app: the first time it opens, it asks for the language and then whether
# to keep the tasks on this Mac or in Notion (both can be changed later in the settings).
#
# If a previous copy is in /Applications it is replaced and relaunched. A zip ready to share
# with someone else is saved next to this script as Salchi-mac.zip.

set -euo pipefail
cd "$(dirname "$0")"

APP_NAME="Salchi"
BUNDLE_ID="com.claudia.salchi"
APP="$APP_NAME.app"

# Universal app: one build per processor (Apple silicon and Intel), joined by lipo below.
ARCHS=(arm64 x86_64)

# Builds every architecture. Returns non-zero if any of them fails.
build_all() {
  for arch in "${ARCHS[@]}"; do
    swift build -c release --triple "$arch-apple-macosx13.0" || return 1
  done
}

# A moved folder leaves the build cache pointing at the old path: clean it and retry.
if ! build_all; then
  echo "Cleaning the build cache and retrying…"
  rm -rf .build
  build_all
fi

# Assemble the bundle by hand: SwiftPM builds a bare executable, not an .app.
rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"
BINARIES=()
for arch in "${ARCHS[@]}"; do BINARIES+=(".build/$arch-apple-macosx/release/Salchi"); done
lipo -create "${BINARIES[@]}" -output "$APP/Contents/MacOS/Salchi"
cp Resources/Salchi.icns "$APP/Contents/Resources/Salchi.icns"
# Translations, shared with the Windows and Linux app (see ../locales).
mkdir -p "$APP/Contents/Resources/locales"
cp ../locales/*.json "$APP/Contents/Resources/locales/"

cat > "$APP/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key><string>Salchi</string>
  <key>CFBundleDisplayName</key><string>$APP_NAME</string>
  <key>CFBundleIdentifier</key><string>$BUNDLE_ID</string>
  <key>CFBundleIconFile</key><string>Salchi</string>
  <key>CFBundleExecutable</key><string>Salchi</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleShortVersionString</key><string>2.0.0</string>
  <key>CFBundleVersion</key><string>3</string>
  <key>LSMinimumSystemVersion</key><string>13.0</string>
  <key>LSUIElement</key><true/>
  <key>NSHighResolutionCapable</key><true/>
</dict>
</plist>
PLIST

# Ad-hoc signature: enough to run on this Mac (Gatekeeper still warns on other Macs).
codesign --force --deep -s - "$APP"

# Zip for sharing; ditto keeps the bundle's metadata intact.
ZIP="$APP_NAME-mac.zip"
rm -f "$ZIP"
ditto -c -k --keepParent "$APP" "$ZIP"

if [ -d "/Applications/$APP" ]; then
  pkill -f "/Applications/$APP/Contents/MacOS/Salchi" 2>/dev/null || true
  rm -rf "/Applications/$APP"
  cp -R "$APP" /Applications/
  open "/Applications/$APP"
  echo "Updated /Applications/$APP"
fi

echo ""
echo "Done: $(pwd)/$APP"
echo "Shareable zip: $(pwd)/$ZIP"

# Versions 1.x had a separate app for keeping tasks on this Mac. The new app finds those
# tasks by itself, so the old one is no longer needed.
if [ -d "/Applications/Salchi sin Notion.app" ]; then
  echo ""
  echo "Note: /Applications/Salchi sin Notion.app is from an older version and can be deleted."
fi
