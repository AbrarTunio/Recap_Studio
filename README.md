# Recap Studio 1.2.0

A free tool, provided by CodePro.
Website: https://codepro.com.pk | Contact: 0333-02-88-555

Makes a ZIP and a yearly recap video (1920 x 1080 MP4) from your own Facebook page or profile.

## Install
1. Unzip `recap-studio-extension.zip` into a folder you will keep.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the folder `recap-studio`.
4. Click the Recap Studio icon in the toolbar.

To update: replace the files in the folder with the new ones, then press the reload arrow on the Recap Studio card in `chrome://extensions`.

## Use
1. **Collect:** choose the dates, then read your posts from Facebook or open a file.
   - *My Facebook page or profile:* reads Facebook's Content Library in a visible window. For pages you manage and profiles in professional mode. Switch to the right page first, and keep Facebook in English.
   - *Facebook export or saved ZIP:* for any profile or page. Request "Download your information" (Posts, JSON), or reopen a ZIP made here.
2. **Review:** tick activities, edit words and dates, click photos to choose and order them.
3. **Look:** five layouts, seven colour themes or your own colours, headings, logos (yes or no), opening picture (drag, zoom, brightness), colours, preview.
4. **Create:** ZIP (photos, activities.csv, activities.json) and video.

## AI helper (optional)
Gemini, Groq, OpenRouter, Claude or Ollama. One request per 12 posts for wording, and one small contact sheet per activity for photo choice. If the model fails, the built-in choices stay.
Keys are kept until Chrome closes, or on this computer if you tick "Remember". They are stored unencrypted in the browser profile.
Ollama: set `OLLAMA_ORIGINS=chrome-extension://*`, then restart Ollama.

## Limits
- Reads only the page or profile that is active in Facebook. Posts shared from other people are skipped.
- Up to 24 photos are read per post.
- Facebook changes its pages from time to time. If reading stops working, use the export file, and update `js/collect.js`.
- Facebook's terms restrict automated collection without permission. The export file is the route Facebook itself provides.

## Included
Mediabunny (MPL-2.0, https://mediabunny.dev), Montserrat and Lora fonts (OFL). Licences are in `lib` and `fonts`.
