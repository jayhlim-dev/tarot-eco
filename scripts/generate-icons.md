# Generating PWA Icons

To generate the required PWA icons, you can:

## Option 1: Use an Online Tool
1. Visit https://realfavicongenerator.net/ or https://www.pwabuilder.com/imageGenerator
2. Upload your logo/icon (should be at least 512x512px)
3. Generate and download the icons
4. Place `icon-192.png` and `icon-512.png` in the `public/` folder

## Option 2: Use ImageMagick (Command Line)
```bash
# If you have a source image (e.g., logo.png)
convert logo.png -resize 192x192 public/icon-192.png
convert logo.png -resize 512x512 public/icon-512.png
```

## Option 3: Use a Simple SVG to PNG Converter
1. Create an SVG icon
2. Use an online SVG to PNG converter
3. Export at 192x192 and 512x512 sizes
4. Place in `public/` folder

## Temporary Placeholder
For development, you can create simple colored squares:
- Create a 192x192px purple square (#9333ea) for icon-192.png
- Create a 512x512px purple square (#9333ea) for icon-512.png

The app will work without icons, but PWA installation may not work properly.

