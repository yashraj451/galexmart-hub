PUT YOUR REAL GALEXMART LOGO HERE
==================================

I could not find an uploaded logo file, so the site currently uses
a placeholder hub/network mark (navy + pink hexagon) generated for you.

To swap in your real logo:

1. Drop your logo file in this folder, e.g.:
   /public/images/logo.png   (wide logo with wordmark, transparent bg, ~240x64 or similar ratio)
   /public/images/mark.png   (square icon-only version, transparent bg, min 512x512)

2. In src/components/Navbar.js and src/components/Footer.js,
   replace the <Logo /> component usage with:
   <img src="/images/logo.png" alt="Galexmart" className="h-8 w-auto" />

3. Regenerate favicons from mark.png (512x512 recommended):
   - favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png (180x180),
     android-chrome-192x192.png, android-chrome-512x512.png, favicon.ico
   - Any online favicon generator (e.g. realfavicongenerator.net) works —
     just upload mark.png and download the generated set into /public/

4. Replace /public/og-image.png (1200x630) with a branded version using
   your real logo for richer link previews on WhatsApp/social media.

Until then, everything works fine with the placeholder mark.
