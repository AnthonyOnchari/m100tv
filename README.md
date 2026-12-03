# Streamline IPTV

A lightweight IPTV channel dashboard with a viewer catalog and an admin editor.

## Run it

Open [index.html](./index.html) in a browser. No build step is required.

## Add a stream

1. Select **Admin panel**.
2. Choose **Add channel** or edit one of the sample channels.
3. Paste the stream URL and save.
4. Select the channel card and press play.

HLS `.m3u8` streams are supported in browsers that support HLS natively, and in other modern browsers through the included HLS.js client. Direct MP4 stream URLs can also be used.

## Production note

This standalone version stores channels in `localStorage`, and the admin panel has no authentication. Before publishing it as a real service, add a backend with authenticated admin access, a database for channel records, and server-side validation of stream URLs. Stream providers also need to permit browser playback with suitable CORS headers.
