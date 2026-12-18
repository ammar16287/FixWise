# FixWise

Android repair helper: 10 items, 40 problems, 120 fixes. Works offline. Package `com.ammar.fixwise`, Android 8 and up, targets Android 16 (API 36).

## Run it
Android Studio > File > Open > `D:\Mobile App\FixWise`. Let Gradle sync, then press Run. It uses the same versions as Fix-It Merge.

## Where to change things
| What | File (in `app/src/main/`) |
|---|---|
| Items, questions, fixes, upkeep jobs | `assets/guides.js` (the format is explained at the top) |
| Step pictures (drawn diagrams, shown with a `~ id \| caption` line under a step) | `assets/pictures.js` |
| Search, repair-or-replace rule, dates | `assets/core.js` |
| Screens and look, home page, settings, sounds | `assets/app.js`, `assets/style.css` (light and dark colours at the top) |
| Saving, sharing, back button | `java/.../MainActivity.kt` |
| Banner ad, full-screen ad after a repair, consent | `java/.../Ads.kt` |

A new item also needs a drawing with the same id in `assets/icons.js`. After editing guides, run `node tests/core.test.js` (needs Node.js; update the item count in the test).

## Before release
1. **AdMob:** create the app, one Banner unit and one Interstitial unit. Put all three ids in `gradle.properties`. Publish a European consent message in Privacy & messaging.
2. **Privacy policy:** live at https://ammar16287.github.io/FixWise/store/privacy-policy.html (GitHub Pages serves `store/privacy-policy.html` from this repo). Paste the link in Play Console. Data safety answers: `store/data-safety.md`.
3. **Expert check:** have a mechanic and an electrician read the guides. Wrong repair advice can hurt someone.
4. **Play Console:** target age 18+ (or 13+), and declare ads.
5. **Build:** run `gradlew bundleRelease`. It signs with the upload key in `keystore/upload-keystore.jks` (passwords in `keystore.properties`; both stay out of git, so back them up). Upload `app/build/outputs/bundle/release/app-release.aab`. Raise `versionCode` in `app/build.gradle.kts` for every new upload.

Font: Atkinson Hyperlegible, SIL Open Font License (`assets/fonts/OFL.txt`).
