# Play Console answers for FixWise

Copy these into Play Console > App content. They match what the app and the Google AdMob SDK do.

## Ads
- **Contains ads:** Yes

## Advertising ID
- **Does your app use advertising ID?** Yes
- **Purpose:** Advertising or marketing, Analytics, Fraud prevention, security and compliance
  (AdMob uses it for all three.)

## Target audience and content
- **Target age:** 18 and over (or 13 and over). Do not tick any age under 13.
- **Appeals to children:** No

## Data safety
**Does your app collect or share any of the required user data types?** Yes

**Is all of the user data collected by your app encrypted in transit?** Yes

**Do you provide a way for users to request that their data is deleted?** Yes
(Everything the person types is stored only on the phone. Deleting an item, or clearing the app's storage, removes it. Ad data is handled by Google; the person can reset or delete the advertising ID in Android settings.)

Declare only these. They all come from the AdMob SDK, not from FixWise itself:

| Data type | Collected | Shared | Optional? | Purposes |
|---|---|---|---|---|
| Location > Approximate location | Yes | Yes | Required | Advertising or marketing, Analytics, Fraud prevention |
| App activity > App interactions | Yes | Yes | Required | Advertising or marketing, Analytics |
| App info and performance > Diagnostics | Yes | Yes | Required | Analytics, Fraud prevention |
| Device or other IDs > Device or other IDs | Yes | Yes | Required | Advertising or marketing, Analytics, Fraud prevention |

**Is the data processed ephemerally?** No.

**Not collected:** name, email, account, contacts, photos, files, messages, the repairs and costs people save (these stay on the phone) and precise location.

## Privacy policy
Link: https://ammar16287.github.io/FixWise/store/privacy-policy.html
(Source: `store/privacy-policy.html`, served by GitHub Pages from this repo, so a push updates it.)
Paste this link in Play Console > App content > Privacy policy, and in the store listing.
