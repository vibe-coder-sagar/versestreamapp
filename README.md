<div align="center">

  <img src="assets/logo.png" alt="VerseStream Logo" width="120" style="border-radius: 28px; box-shadow: 0 10px 30px rgba(255, 56, 92, 0.4);" />

  # VerseStream (v2.0)
  ### Official Open-Source Streaming Media Engine | Android, Android TV & Fire TV

  [![Official Website](https://img.shields.io/badge/Official_Site-versestreamapp.com-FF385C?style=for-the-badge&logo=googlechrome&logoColor=white)](https://versestreamapp.com)
  [![Vercel Deployment](https://img.shields.io/badge/Deployment-Vercel_Ready-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://versestreamapp.com)
  [![Telegram](https://img.shields.io/badge/Community-Telegram-0088cc?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/viewverseofficial)
  [![Platform](https://img.shields.io/badge/Platform-Android_%7C_Android_TV_%7C_Fire_TV-2ea44f?style=for-the-badge&logo=android&logoColor=white)](https://versestreamapp.com/#download-app)

  <p align="center">
    <b>VerseStream is purely an open-source media player/stream engine, we do not host or upload any media. A high-performance, sleek modern landing page and APK distribution hub for Android phones, Android TV, Fire TV, and PC browsers.</b>
  </p>

</div>

---

## 📲 APK Downloads & Builds (v2.0 — Build 76)

Download the latest stable **VerseStream v2.0** (`versionCode: 76`) APK release directly from our official portal or [GitHub Releases](https://github.com/vibe-coder-sagar/versestreamapp/releases/tag/v2.0):

| Package Variant | Architecture / Target | APK Size | Website Download | GitHub Release Download |
| :--- | :--- | :--- | :--- | :--- |
| 🌟 **Universal APK** *(Recommended)* | All Android Phones & TVs | **95.4 MB** | [⬇️ Website](https://versestreamapp.com/downloads/universal/VerseStream%20V2.0.apk) | [⬇️ GitHub](https://github.com/vibe-coder-sagar/versestreamapp/releases/download/v2.0/VerseStream.V2.0.apk) |
| ⚡ **64-bit ARM** | `arm64-v8a` (Modern Devices) | **52.5 MB** | [⬇️ Website](https://versestreamapp.com/downloads/arm64/VerseStream-arm64-v8a-release%20V2.0.apk) | [⬇️ GitHub](https://github.com/vibe-coder-sagar/versestreamapp/releases/download/v2.0/VerseStream-arm64-v8a-release.V2.0.apk) |
| 📱 **32-bit ARM** | `armeabi-v7a` (Legacy & 32-bit TVs) | **50.8 MB** | [⬇️ Website](https://versestreamapp.com/downloads/arm32/VerseStream-armeabi-v7a-release%20V2.0.apk) | [⬇️ GitHub](https://github.com/vibe-coder-sagar/versestreamapp/releases/download/v2.0/VerseStream-armeabi-v7a-release.V2.0.apk) |
| 💻 **Emulator x86_64** | 64-bit PC / Mac Emulators | **53.0 MB** | [⬇️ Website](https://versestreamapp.com/downloads/emulator-x86_64/VerseStream-x86_64-release%20V2.0.apk) | [⬇️ GitHub](https://github.com/vibe-coder-sagar/versestreamapp/releases/download/v2.0/VerseStream-x86_64-release.V2.0.apk) |
| 🖥️ **Emulator x86** | 32-bit PC Emulators | **52.9 MB** | [⬇️ Website](https://versestreamapp.com/downloads/emulator-x86/VerseStream-x86-release%20V2.0.apk) | [⬇️ GitHub](https://github.com/vibe-coder-sagar/versestreamapp/releases/download/v2.0/VerseStream-x86-release.V2.0.apk) |

### 🆕 What's New in v2.0 (Build 76)
- ⚡ **Zero-Buffering Smooth 1080p Playback:** Fixed 2–4s rebuffering loops on high-speed connections (`setPrioritizeTimeOverSizeThresholds(true)`, `32–96 MB` buffer target), disabled QUIC stalls, and added fast `6s` connect / `12s` read timeouts for instant dead-source switching.
- 📺 **LiveTV & TV Remote Fix:** Added resilient Cloudflare DoH + IPv4 DNS fallback + auto-retry so **LiveTV** (`India` & `India 2`) loads & plays on Android TV & Emulators, plus a D-pad safe **MultiMedia** SearchBar (keyboard opens only on OK/Enter).
- 📱 **TV & Emulator QR Google Login:** Scan the QR code on Android TV or Emulator with your phone to sign in with Gmail and automatically sync your account.
- 🛡️ **Zero Popups & Pinned Providers:** Blocked `Desi Repo` & `AllForU` popups from first launch; preinstalled & pinned **AllOtt** (`Netflix`, `Prime Video`, `Hotstar`, `Disney+`), **MovieBox**, **PiratexPlay**, **AnimeVilla**, **AniVortex**, **WatchAnimeWorld**, **HindiDrama**, **SmartTube**, and **MoviesHunt**.
- 👑 **VerseStream Premium & PayPal Support:** Real OTT brand icons, India (**~~₹599~~ Only ₹99/mo** Razorpay) & International (**~~$100~~ Only $10/mo** PayPal & Cards), Telegram Support (`@viewverseofficial`), and custom PNG Crown & Lock icons for `>1080p`/`4K` (`versionCode: 76`, `versionName: "2.0"`).

---

## 📱 App Screenshots Showcase

<div align="center">
  <table>
    <tr>
      <td align="center"><b>Home & Latest Releases</b></td>
      <td align="center"><b>Trending Row</b></td>
      <td align="center"><b>Universal Fast Search</b></td>
      <td align="center"><b>Multi-Server Switcher</b></td>
    </tr>
    <tr>
      <td><img src="assets/app-screenshots/home_screen.jpg" width="200" alt="VerseStream Home UI" /></td>
      <td><img src="assets/app-screenshots/home_screen_apocalypse.jpg" width="200" alt="VerseStream Trending Releases" /></td>
      <td><img src="assets/app-screenshots/sources_screen.jpg" width="200" alt="VerseStream Universal Search" /></td>
      <td><img src="assets/app-screenshots/servers_screen.jpg" width="200" alt="VerseStream Server Switcher" /></td>
    </tr>
  </table>
</div>

---

## 🎬 Cinema Player & Audio/Video Engine

<div align="center">
  <table>
    <tr>
      <td align="center"><b>Master-Grade 4K TV Cinema Player</b></td>
      <td align="center"><b>Multi-Audio & Video Track Selector</b></td>
    </tr>
    <tr>
      <td><img src="assets/app-screenshots/player_tv_screen.jpg" width="420" alt="VerseStream Cinema Player" /></td>
      <td><img src="assets/app-screenshots/audio_video_tracks.jpg" width="420" alt="VerseStream Multi-Audio Tracks" /></td>
    </tr>
  </table>
</div>

---

## ✨ Core Features

- ⚡ **Multi-Server Switching**: Instant fallback between high-speed streaming routes and cloud mirrors.
- 🔊 **Multi-Track Audio Engine**: Switch easily between multiple language and regional audio tracks.
- 💬 **Live Subtitle Engine**: Online subtitle search with instant offset synchronization.
- 📺 **100% Remote-Friendly on TV**: Fully tailored for Android TV and Firestick D-pad navigation.
- 💾 **Built-in Offline Downloads**: Save media directly to your local storage to watch offline without buffering.
- 🎨 **Adaptive Sunset Coral UI**: Designed with sleek glassmorphism matching the VerseStream brand colors (`#FF385C` → `#FF6B35` → `#FF8A00`).

---

## 🚀 Official Channels & Links

- 🌐 **Official Website**: [https://versestreamapp.com](https://versestreamapp.com)
- 🎬 **Web Stream Portal**: [https://versestreamapp.com](https://versestreamapp.com)
- ✈️ **Telegram Community Channel**: [https://t.me/viewverseofficial](https://t.me/viewverseofficial)
- 📧 **Contact & Support**: [contact@versestreamapp.com](mailto:contact@versestreamapp.com)
- ⚖️ **DMCA Agent**: [dmca@versestreamapp.com](mailto:dmca@versestreamapp.com)

---

## 📄 Legal & Compliance Notice

> **Important Disclaimer:** VerseStream is purely an open-source media player/stream engine, we do not host or upload any media. VerseStream functions strictly as a client-side media playback engine. We do not own, store, or transmit copyrighted files on our servers. All metadata and poster assets are populated via TMDB API under fair-use guidelines. For questions or copyright inquiries, see [terms-of-use.html](terms-of-use.html) and [privacy-policy.html](privacy-policy.html).
