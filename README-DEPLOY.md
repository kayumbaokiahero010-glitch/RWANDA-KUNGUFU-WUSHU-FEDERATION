# Rwanda Kungfu Wushu Federation: Hub

A website plus a members' app in one folder. No build step.

## 1. Try it first (no setup)
Leave `firebase-config.js` empty (or serve the folder from any web server). The app runs in **preview mode**: everything is saved in the browser only. Good for looking around.

## 2. Go live
1. In Firebase console create a project. Turn on **Authentication** (Email/Password and Google), **Firestore** and **Storage**.
2. Paste the project's web config into `firebase-config.js`.
3. Paste `firestore.rules` into Firestore > Rules and `storage.rules` into Storage > Rules, then press Publish on each. Storage may ask to link Firestore: accept.
4. Upload the whole folder to Netlify (a `netlify.toml` is included) or Firebase Hosting.
5. Open the site and press **Member login > Create account**. The first account becomes the **President**.

## 3. What is where
- **Public website**: the home address. The big home screen takes an uploaded video or pictures. Staff: **Website > Home screen**.
- **Website > Colours**: change the website colours any time. Pictures and wording of every page: **Settings > Photos** and **Settings > Wording**.
- **Club database**: all clubs, students (with both parents), licence papers and any other files. **Send registration form** shares the form by WhatsApp, e-mail or link. Masters' replies arrive under **Forms received**: one click imports the club and its students and gives each student a member number.
- **Settings > Organisation**: the President switches the name between **Organisation** and **Federation** and can allow other people to do it. The name changes everywhere at once.
- **ID cards**: membership cards like the sample, with the full name, the President's signature and optional stamp.
- **Techniques**: starter syllabus of kung fu wushu (basics, taolu, nanquan, nandao, changquan, daoshu, jianshu, qiangshu, gunshu, taijiquan, duilian, jiti, sanda). Masters can edit or add.

## 4. Notes
- Videos up to 200 MB can be uploaded once Firebase Storage is on. In preview mode the limit is 3 MB.
- `img/logo.png` is the round logo used on the site, the cards and the app icons. Replace it (and the files in `icons/`) to change the logo.
- Registration form link looks like `https://your-site/#/register-club?r=NAME&club=NAME&l=rw`.

## Who can approve accounts and give roles
Only the President and up to three people the President chooses (Settings → the organisation tab → "Who can approve accounts and change roles"). After approving, send the private link by WhatsApp or e-mail from the window that opens. The link/code never expires and only works for that person's own account. Paste the new firestore.rules in Firebase for this to be enforced.

## Grading (belts)
The hub now uses the official 7-level Kung Fu Wushu grading (black, green, red, yellow, white, senior management with stars, founder), each with degrees. It appears on certificates, ID cards, grading records, athlete profiles, the registration form and the public Belts & ranks page. The definition is in js/grades.js.

## Media desk (share everywhere) and WhatsApp
Website manager → "Social & WhatsApp": enter the WhatsApp number (the green chat button on the site opens it), the Facebook / YouTube / TikTok / Instagram / X links and, optionally, a Make.com / Zapier / n8n webhook link. After saving news, an event, a photo or a video, a "Share everywhere" window opens (or posts automatically). Extra WhatsApp numbers can be added under "WhatsApp contacts". Paste the new firestore.rules in Firebase (adds social_config and social_posts).

## Anti-fake cards, certificates and the judging desk

**Verification.** Every athlete, official and certificate gets a private 12-digit code (last digit is a check digit) and a QR code. The ID card has a new back side with the QR code, the code, the belt and the master; certificates carry a verify block. Anyone, anywhere, scans the QR or types the code at `https://YOUR-SITE/#/verify` and the page reads the live `verify` record: photo, name, grade and belt, country, club, master's full name, competitions attended, certificates. Unknown or mistyped codes show a red "NOT FOUND". Set the public web address in Settings so printed QR codes always point to your real site. The records are created and refreshed automatically when staff (president, VP, SG, admin, secretary, technical team) use the app; no private data (phone, ID number, parents) is published.

**Judging desk** (sidebar: Judging & entries; public: Results → Live scores). 1) Clubs add competitors by ticking registered students, typing one, or pasting/uploading a list; categories are built from event, gender, age group and (sparring) weight class. 2) Judges write and publish the rules. 3) Open a table: judges take a seat, enter points; forms drop the highest and lowest mark with 5+ judges, sparring uses round-by-round majority and a bracket. Everything publishes to the public live page by itself, and "Finish" records medals in Results.

**Firebase:** publish the new `firestore.rules` (collections `verify`, `live`, `judge_events`, `judge_scores`). Hosting cache is now `rkwf-hub-v11`.

**Results archive.** When a judging table is finished, the full standings (place, athlete, club, scores) are saved for ever in `results_archive` and the medals in Results. The public Results and Live pages have a "Results archive" search: type any player's name, club, competition or category, optionally pick a year, and see the category they were in and the whole list with their position highlighted. Publish the updated `firestore.rules` (adds `results_archive`).

## Club system and federation system

**Club portal.** The public site has a "Club login" button (and Members → Club portal). Club people choose "Club system" or "Federation system", sign in, and pick their position. The office approves the account and links it to the club (the approval box now also offers the club for athletes and parents, pre-selected from the club name they typed). People who belong to a club can switch between the two systems with the button at the top; everyone else is always in the federation system.

**Positions.** New roles: Head of Club (Chairperson / Manager), Club Vice-Head, Club Secretary, Club Treasurer (plus the existing Club Coach, Athlete, Parent). Head and Vice-Head run everything in the club including fees; the Secretary keeps students, attendance and papers; the Treasurer keeps fees; the Coach keeps attendance, gradings and entries. In "My club" the head lists the club team with any title (Assistant coach, Referee, Media, Welfare, Other) and edits the club profile and logo.

**Separate information.** Fees, announcements, events, attendance and certificates carry the club they belong to. In the club system a club sees only its own; in the federation system a club member sees only the federation's (read-only) while federation staff see everything. ID cards and certificates use the club's name, logo and head master (and say "Affiliated to …") in the club system, and the federation's name, logo, president and stamp in the federation system. The QR/code still checks against the federation database.

**Firebase:** publish the updated `firestore.rules` (new club roles; club heads/treasurers write their own club's fees; club heads/secretaries write verify records of their own club). Cache is now `rkwf-hub-v12`.

## Logo marks, new logo and city/culture pictures
- **Logo marks on every ID card and certificate**: Settings → Signatures → *Logo marks*. Tick the RKWF emblem and/or the IWUF logo for certificates and ID cards separately, drag each to where you want it, set its size, then Save.
- **Culture and city pictures** (`img/bg/culture-dancers.jpg`, `kigali-avenue.jpg`, `kigali-convention.jpg`, `kigali-road.jpg`) switch by themselves on Visit Rwanda (Kigali and Culture cards, and the Culture & cities banner).
- No change to `firestore.rules` this time.

## Words around the globe in the logo
The globe now carries "RWANDA KUNGFU WUSHU ORGANISATION" around its border. The last word changes to FEDERATION automatically when the Organisation/Federation switch is changed. To write your own words, use Settings → Organisation → Logo style → *Words around the globe*; empty means automatic.

## Club sign-up, club accounts on an existing e-mail (publish firestore.rules again)
- **Club portal** (`#/club-portal`) is for clubs only. Choose your registered club (public list `club_directory`) and sign in / create your account, or register a new club: it enters the federation clubs list at once (`clubs/sr_{uid}`, one club per account) and the person becomes its Head of Club once approved. Then secretary, coaches, athletes and parents create their accounts and pick that club.
- **Same e-mail again:** an e-mail that already has a federation / organisation account can be used for a club account. Sign in through the club portal and press "Add your club account". It is stored in `clubProfiles/{uid}`, approved in Approvals (section "Club accounts on an existing e-mail"), opened with its own private code (`activations/club_{uid}`), and the person switches between the federation and the club with the button in the header.
- New Firestore pieces: `club_directory` (public read), `clubProfiles`, the self-registration rule on `clubs`, and rule helpers `cpOk()`, `clubRole()`; `isClub()`, `isOfficial()` and `myClubId()` now understand the club account.

## Rules: organisation / federation and clubs together (publish BOTH files)
- `firestore.rules` → Firebase console → Firestore Database → Rules → Publish.
- `storage.rules` → Firebase console → Storage → Rules → Publish.
- One Firebase project serves the federation and every club, and Firebase allows one rules file per project, so both sides are in the same file in three parts: **Part 1 federation**, **Part 2 clubs**, **Part 3 the bridge**.
- Federation office and officials: read and write everything. Club head, vice-head, secretary, treasurer and coaches (and the club identity added to a federation e-mail): write only records that carry their own club id (students, coaches, training, equipment, attendance, news, events, certificates, fees), only records about their own athletes (entries, results, gradings, health, discipline), only their own club page, and only files in `clubs/{their club id}/`.
- Reading stays open to approved members and the app shows each person only their part (Firestore cannot filter a list by club unless every screen asks for one club at a time).

## More club positions, parents and students (publish both rules files again)
- **New club positions:** Assistant Coach, Club Media / Communications, Equipment & Facilities Officer, Club Medical / First-aid Officer, Club Discipline Officer (next to Head, Vice-Head, Secretary, Treasurer, Coach). They work like a coach, inside their own club only.
- **Parents** create their account in the club portal, choose the club, choose "Parent / Guardian" and type the full name of each child. The approver sees the typed names and the matching athletes already ticked. A parent sees only their children's attendance, payments and the club notices addressed to "Everyone" or "Parents" (set in News > For).
- **Paying:** the club writes how to pay (MoMo number, bank) in My club > Edit profile. A parent presses "Pay / report a payment", pays by phone or bank, and reports the reference. It enters as Pending; the club treasurer confirms it (status Confirmed) and prints the receipt.
- **Students** work the same way ("Athlete"). A person with a federation account adds the parent or student club account on the same e-mail and switches with the header button.
- Rules: parents and students read only their own children's payments and may only create a Pending payment for their own child.

## Club settings, club approvals and "Push to the organisation"
- In club mode, the Head, Vice-Head and Secretary get a **Club settings** tab:
  - **Approvals**: the club itself approves its parents, students and officers (Secretary: parents and students only). Parents are linked to their children by the names they typed. A private sign-in link is then sent by WhatsApp or e-mail. Head of Club requests are still approved by the federation office.
  - **Sharing with the organisation**: club records stay private (`shared:false`) until the Head or Vice-Head presses **Push**. Each kind of record can also be set to share automatically. The federation can ask the club to push; the club then sees a banner.
  - **Club profile & payments** and **Sign-up link** (`#/club-portal?club=ID`, shareable on WhatsApp).
- Publish `firestore.rules` and `storage.rules` again. The rules decide who may approve and write.
- Note: hiding unshared records from the federation is done in the app, not by the rules, because Firestore list reads cannot be filtered per record.

## Update: no codes for club accounts, club approvers, who-sees-what, new logo
- Club accounts (parents, students, officers) are approved by the club itself and become active at once: no code, no link to verify, no federation approval. Only Head of Club requests are approved by the federation office.
- Head of Club chooses which of the three main officers (Head, Vice-Head, Secretary) may approve: Club settings > Who approves. Rules enforce it (`clubs/{id}.approvers`).
- Club settings > Who sees what: parents and students start with a small set of pages (parents: news, attendance, payments, training times, messages); the Head ticks more. This is applied in the app (`clubs/{id}.access`).
- Approval notices go out by WhatsApp or e-mail from the approval screen.
- New official logo: `img/logo-base-v5.png`. Settings > Logo changes only the word inside the globe (ORGANIZATION / FEDERATION or your own word).
- Publish `firestore.rules` again.

## Club logos
Each club shows its own logo (Clubs list, club header, club ID cards and certificates, Member clubs page). A club without a logo shows a round badge with its initials, never the organisation logo. Upload it in Clubs > edit > Club logo, or Club settings > Club profile.

## Approved + e-mail confirmed = open
No code is needed anywhere. The approver (President, an approver, or the club) sets the account active; an account that was already "approved" opens by itself as soon as its e-mail is confirmed (rules: `email_verified`). Publish `firestore.rules` again.

## Masters and coaches: blue cards, certificates, grading history
- **ID Cards** now has two separate lists: athletes (red cards) and masters / coaches / officials (blue cards). Cards show the belt on the front and the belt history, from the first level on record up to today, on the back.
- **Certificates** can be made for an athlete or for a master / coach (blue certificate, with belt history). The public Verify page also finds them.
- **Gradings**: choose an athlete or a master / coach. A passed grading updates the level of whoever was graded.
- Click a master / coach in **Coaches & Officials** to open the profile (details, belt history, gradings, certificates, "Create ID card").

## Judging: panel, technique lists, voting and colour draw
Judging & entries now has 5 steps: 1 Entry lists, 2 Rules, 3 Judges panel (names from head judge down, role, section, experience, any number), 4 Technique lists & draw (one list per technique across all clubs; each club's coach votes who goes first; the master picks the colour order; the system draws), 5 Judging table (uses the drawn order).
New collections `judge_setup` and `judge_votes` need the updated firestore.rules.

## IMPORTANT: connect the right Firebase project
`firebase-config.js` must hold the web-app config of YOUR project (rwanda-vo-co-truyen-clubs). The shipped file points to another project, which is why your Firestore stays empty. In Firebase console: Project settings > Your apps > Web app > copy the config into firebase-config.js; Authentication > enable Email/Password; Firestore > create database; paste firestore.rules and storage.rules and Publish. Then open Settings > Connection check and press "Test the database".

## reCAPTCHA Enterprise / Firebase App Check
The site key `6LehMT8uAAAAAOrBRuzQBvetua12nMtcgOvNZBx4` (key "GLVCT", Google Cloud project glvct-516714) is set in `firebase-config.js` as `RECAPTCHA_SITE_KEY`. It is a public site key, so it is safe in the website. The app uses it for **Firebase App Check**, so Firestore, Storage and sign-in only answer requests that come from your real website.
1. The reCAPTCHA key must live in the **same Google Cloud project as your Firebase project**. If your Firebase project is not `glvct-516714`, create a reCAPTCHA Enterprise key in the Firebase project's own Google Cloud project and paste that key into `firebase-config.js`.
2. In the key's settings add your website domains (your Netlify address, your own domain) and `localhost` for testing.
3. Firebase console > App Check > Apps > your web app > reCAPTCHA Enterprise > paste the site key > Save.
4. Open the site, then Settings > Connection check: "App Check" must say `on`. Watch App Check > APIs "Metrics" for a day, and only then press **Enforce** for Firestore and Storage (and Authentication). Do not enforce before you see verified requests, or the site will stop loading data.
5. For testing on localhost, create a debug token in App Check > Manage debug tokens and set `APPCHECK_DEBUG_TOKEN` in `firebase-config.js`.

## Policies, safeguarding, privacy and security (added Dec 2026)

**Public pages** (footer links): Privacy, Terms, Safeguarding, Report a concern, Complaints, FAQ, Accessibility (`js/policies.js`). These texts are **starting templates, not legal advice**. Have a Rwandan lawyer read them, and fill in the real office address, e-mail, phone and the safeguarding officer's name before announcing the site.

**New tabs for staff:** *Website inbox* (messages from the Contact page) and *Safeguarding* (confidential reports from the public form; kept as private cases, see `firestore.rules`). Settings now has *Privacy & rules* (data requests and who accepted the code of conduct).

**Privacy features:** cookie / statistics choice banner (Analytics only starts if the visitor accepts), automatic sign-out after 30 quiet minutes (with a 60-second warning), one-time "code of conduct and privacy" confirmation for all team members (version `2026-12` in `js/privacy.js`; change the version to ask everybody again), "My data & privacy" card on every profile (download my data, ask for a copy, ask to delete).

**Security headers:** `_headers` (Netlify) adds HSTS, frame protection and more. A full Content-Security-Policy was NOT added because it can break Firebase sign-in if wrong; add one only after testing.

**SEO:** `robots.txt`, `sitemap.xml` (replace `REPLACE-WITH-YOUR-SITE` with your real address before use), social preview tags in `index.html`.

**You must do:** publish the new `firestore.rules` (Firebase console > Firestore > Rules > Publish) or the new forms will say "could not send". Rwanda Law No. 058/2021 may require registration with NCSA and consent for storing data outside Rwanda (Firebase servers): ask your lawyer.

## RGB & authorities (added Dec 2026)

Two new tabs for the President, Vice President, SG, Admin, Secretary, Treasurer and IT officer:
- **Legal documents** (`compliance_docs`): registration certificate, constitution, minutes, board list, reports, audit, RRA, RSSB, MoUs… with number, dates and a link to the scanned file. Publish the new `firestore.rules` first.
- **RGB & authorities**: a checklist of the papers usually asked for (Missing / Due soon / Expired / On file) and ready-made reports built from your data: annual activity report, clubs and members register, members list (names), leadership list, finance summary, competitions and results, legal papers status, safeguarding and data protection. Each one can be sent by WhatsApp or e-mail, shared as a file, copied, printed (PDF) or downloaded (web page / CSV).
The list of required papers is a general guide (see `REQUIRED` in `js/rgb.js`); check the current list with RGB and edit it if they ask for more.

## Uploading legal papers and the National ID number (Dec 2026)

- **Federation:** Legal documents now has "Upload the paper" (any file, up to 20 MB), stored under `legal/` in Cloud Storage (office staff only).
- **Clubs:** new tab *Club legal papers* (registration, authorisations, insurance, agreements, minutes…). Files go to `clubs/{clubId}/docs/`; a club sees only its own papers, the federation staff see all. Each athlete also has "Copy of ID / birth certificate" and "Parent consent" upload fields.
- **National ID:** from age 16 a student gets an optional "National ID number" box (16 digits, in the club registration form and in the athlete form). It can be left empty and added later.
- **You must publish both `firestore.rules` and `storage.rules`** (Firebase console > Firestore Rules and Storage Rules). `storage.rules` now also stops one club reading another club's files.

## Renewals, meetings, budget, incidents, partners (Dec 2026)

- **Papers to renew** widget on the dashboard (President/Exec, Secretary, Treasurer, clubs): legal documents and club papers expired or ending within 60 days.
- **Renewals** tab: yearly annual-membership status per member, record payment (gives a receipt number), printable receipt, WhatsApp reminder.
- **Meetings** (agenda, present, decisions, actions, signed minutes upload), **Plan & budget** (planned vs real, office only), **Incidents** (injuries and other incidents; confidential).
- RGB & authorities has three new reports: Plan and budget, Meetings held, Incidents (numbers only, no names).
- Public **Partners** page: "Become a partner or sponsor" form (arrives in Website inbox marked [PARTNERSHIP]) and a printable federation profile.
- A red "Offline: saved on this device" label shows in the header without internet.
- Publish the new `firestore.rules` (budget_lines, meetings, incidents).

## Loading screen
The red loading screen now shows five pictures (`img/boot/1-5.jpg`) passing one by one behind a red tint, then all five together just before the app opens; the logo stays in the centre, larger. To change a picture, replace the file with the same name.

## More tools (Dec 2026)

New tabs: **Transfers** (request, old club released, approval moves the athlete), **Travel abroad** (passports, visas, medical, consent), **Licences & courses** (feeds the expiry reminders), **Letters** (letterhead + automatic number LTR-YYYY-nnn), **Training library**, **Volunteers**, **Subscribers** and **Newsletter** (public "News by e-mail" box in the site footer), **Outbox**, **Mobile money**, **Rankings**, and **Settings > Access review** (who has access, "still needed", "remove access", CSV).
Events have "Add to my calendar" (.ics). RGB & authorities has new reports: Rankings, Travel list, Licences.

**Automatic e-mail, SMS and mobile money** need the Cloud Functions in `functions/` (see `functions/README.md`; Blaze plan, Resend, Africa's Talking, MTN MoMo). Until you deploy them, messages wait in the Outbox and payment requests wait in Mobile money; nothing is sent by itself and nothing is lost. These functions could not be tested from the build environment.

Publish the new `firestore.rules`.

## Settings > Automation, public rankings, volunteer form (Dec 2026)
- **Settings > Automation** (President, Exec, Secretary, IT officer): switches for the public Rankings page and the Volunteer form, "Publish rankings now" (children are never named; choose clubs only or clubs plus top adult athletes), reminder rules (papers expiring, unpaid yearly membership), sending status (waiting / sent / failed, last answer from the sending service), a test message button and the setup steps.
- Public pages: `#/rankings` (shows only what was published) and `#/volunteer` (sign-ups arrive as "New" in the Volunteers tab).
- `functions/index.js` now also has `dailyReminders` (07:00 Kigali). Deploy as described in `functions/README.md`.
- Publish the new `firestore.rules` (public volunteer sign-up).

## Batch: languages, Help guide, Airtel Money, safer import

- **Kinyarwanda and French** for the newer public pages and dialogs (volunteer form, rankings, partner form, news box, cookie notice, idle warning, footer links). Long policy pages (privacy, terms, safeguarding, complaints, FAQ, accessibility) show a short key-points summary in Kinyarwanda/French above the full English text. All new Kinyarwanda and French wording was written by the assistant: **have a native speaker read it** (texts are in `js/i18n2.js` and `js/help.js`).
- **Help tab** for everyone: first steps for the user's role, other guides, and a printable "quick start" (en/rw/fr).
- **Safer import** (club registration form, Excel/paste): a check report lists missing names, impossible dates, unknown gender, IDs that are not 16 digits (cleared) and duplicates; the user chooses Import or Cancel.
- **Airtel Money** added to `functions/index.js` (secrets `AIRTEL_CLIENT_ID`, `AIRTEL_CLIENT_SECRET`, `AIRTEL_ENV`). Written from public documentation, never run: test with `AIRTEL_ENV=uat` first. Redeploy functions after setting the secrets.
- Cache bumped to `rkwf-hub-v44`, assets `?v=24`.

## Firebase project changed to rwanda-co-co-truyen-federation (Firebase Hosting) + tightened rules

`firebase-config.js` now holds the new web-app settings. The site loads Firebase from Google's CDN, so **no `npm install firebase` is needed**.
From the unzipped folder, in a terminal:

    npm install -g firebase-tools
    firebase login
    firebase deploy --only firestore:rules,storage
    firebase deploy --only hosting:rkwf-c4ea0-8e6d3

(`firebase.json` and `.firebaserc` are already written. Do not run `firebase init`: it would overwrite them.)
In the Firebase console: Authentication > Sign-in method > enable Email/Password; Authentication > Settings > Authorized domains > add
`rkwf-c4ea0-8e6d3.web.app` and `.firebaseapp.com` (usually automatic) and your own domain. Create Firestore and Storage first (Build menu).
The App Check / reCAPTCHA key must be registered for the new project's web app too, and its allowed domains must include the new Hosting address.

Rules changes in this version (publish both files again): approvers named by the President can see pending accounts; Automation settings/rankings can be written only by President team, IT officer and Secretary; club identity roles are honoured for pay_requests and library; size limits on the public forms (volunteers, subscribers, contact); Storage accepts only pictures, video, audio, PDF, Office/OpenDocument files, text/CSV and zip (nothing that can run).
Known limit: every signed-in member can still read the athlete list (the app filters what is shown). Locking reads per club needs the app to query with a club filter first; see the notes in the chat.

## RKWF rebrand (Rwanda Kungfu Wushu Federation)
- Whole system converted from Vo Co Truyen to kung fu wushu: taolu (changquan, nanquan, taijiquan, daoshu, jianshu, qiangshu, gunshu, duilian, jiti), sanda, wude ethics, 8 levels white to black.
- Your 20 photos are in `img/` (p01-p20) and used for the hero, mosaic, gallery, news, banners, boot screen and About pages. They are low resolution; replace with originals in `img/` (same names) for sharper results.
- History starts in 1982 (first lessons in Rwanda). Federation founding year (2007 vs 2009) and president names/years must be confirmed by the Secretariat, then edited in Settings > Website.
- Rules are working text based on IWUF principles. The Technical Committee must verify them. Kinyarwanda/French need native review.
- Redeploy: `firebase deploy --only firestore:rules,storage` then `firebase deploy --only hosting:rkwf-c4ea0-8e6d3`.

## Videos and photos (how to change them)
- Videos: sign in as staff > Website manager > Videos. Add a YouTube link, a Year and an Event. The public page /multimedia/video groups by year, filters by event, and plays in a built-in player. Video titles load from YouTube automatically.
- Photos: Settings > Photos replaces any picture on the site. Website manager > Photo gallery adds gallery photos, and the first ones also appear in the home mosaic.
- For the sharpest result upload original photos at 1600 px wide or more.

## Club competitions and the Judging tab
- A club head (Head of Club) opens Club competitions, fills in the name, date, venue, type (in-club or inter-club) and lists the club's judges (at least 3, or asks the federation for the missing ones), then sends it.
- The federation (President team, Secretary, Technical Director, Competition Manager) approves or rejects it in the same tab. Approval creates the competition and opens the Judging tab for that club head until 3 days after the competition date.
- Without an approved competition the Judging tab stays hidden for clubs. Federation judging is unchanged.
- Republish `firestore.rules` after updating (`firebase deploy --only firestore:rules`).

## NEW Firebase project: rkwf-c4ea0 (separate from Vo Co Truyen)
`firebase-config.js`, `.firebaserc` and `firebase.json` now point to project **rkwf-c4ea0** and hosting site **rkwf-c4ea0-8e6d3**. The old Vo Co Truyen project is no longer used by this site, so the two never share data, accounts or files. No `npm install firebase` is needed: the site loads Firebase from Google's CDN.

Do these once in the Firebase console (project rkwf-c4ea0), then deploy:
1. **Build > Authentication > Get started**: turn on **Email/Password**. Under Settings > Authorized domains make sure `rkwf-c4ea0.firebaseapp.com`, `rkwf-c4ea0-8e6d3.web.app` and your own domain are listed.
2. **Build > Firestore Database > Create database** (production mode). Pick a region near Rwanda, for example `europe-west1` or `eu`; it cannot be changed later.
3. **Build > Storage > Get started**.
4. In a terminal, in this folder:
       npm install -g firebase-tools
       firebase login
       firebase deploy --only firestore:rules,storage
       firebase deploy --only hosting:rkwf-c4ea0-8e6d3
   If it says the hosting site does not exist, run `firebase hosting:sites:create rkwf-c4ea0-8e6d3` first.
5. Open `https://rkwf-c4ea0-8e6d3.web.app`, press **Member login > Create account**. The first account becomes the **President**.
6. App Check (reCAPTCHA) is switched off until you make a new reCAPTCHA Enterprise key for this project and paste it into `firebase-config.js`. The site works without it.
7. The Cloud Functions (email, SMS, Mobile Money, daily reminders) need the Blaze plan and are optional.

## Private chat (Messages tab)
- One-to-one chats and groups. Officials and coaches can create groups, and athletes and parents can only start chats with officials and coaches.
- **National Team group**: tick "National team athlete" on each athlete (Athletes > edit), then Messages > New group > "National team athletes". Same quick-add for technical staff, all officials and coaches, and your club.
- Pop-up with the sender's name when a message arrives (tap it to open and reply), unread badge on the Messages tab, and a sound the person chooses (Messages > Sounds): 8 built-in tones, own tone upload, volume, separate tone for groups, mute per chat.
- Pictures, videos, voice notes and documents. **View once**: press the flame before sending; it can be opened one time, then it is emptied and the file deleted.
- Privacy is enforced by the rules (`firestore.rules`, `storage.rules`): a chat and its messages and files are readable only by the people in that chat. People added to a group later do not see older messages. Republish both rules files.

## Kung fu only + IWUF judging
- Techniques: the syllabus contains kung fu only. On first admin sign-in the app removes old non-kung-fu technique records and adds any missing ones (nanquan, nandao, nangun, changquan, daoshu, jianshu, qiangshu, gunshu, taijiquan, duilian, jiti, sanda).
- Judging ballots follow the IWUF taolu method: events with difficulty (changquan, nanquan, nandao, nangun, daoshu, jianshu, qiangshu, gunshu) = A 5.00 + B 3.00 + C 2.00; events without difficulty = A 7.00 + B 3.00; group B drops highest and lowest; head judge deductions. Group A/C aggregation (average / median) and the sanda rules should be confirmed by your Technical Committee against the current IWUF rulebook.

## TWO Firebase projects: federation + clubs (connected)
- **rkwf-c4ea0** = federation (site rkwf-c4ea0-8e6d3). **rkwf-clubs** = club system (site rkwf-clubs-8cde8). Both configs are in `firebase-config.js`.
- Which project a page uses: an address containing `rkwf-clubs` uses the clubs project; one containing `rkwf-c4ea0` uses the federation. On Netlify or your own domain, the Club portal (`#/club-portal`) and signed-in club users use the clubs project, everything else the federation (the page reloads once when you move between them). Club and federation accounts are separate, one per project.
- **Publish the SAME `firestore.rules` and `storage.rules` in BOTH projects** (Firebase console → Firestore → Rules). In each project also turn on Authentication → Email/Password, create the Firestore database and Storage, and add your site address (Netlify / domain) under Authentication → Settings → Authorized domains. The first account created in each project becomes its President.
- Deploy: `firebase deploy --only hosting:rkwf-c4ea0-8e6d3 --project rkwf-c4ea0` and `firebase deploy --only hosting:rkwf-clubs-8cde8 --project rkwf-clubs` (plus `--only firestore:rules,storage` for each project).
- **Connecting a club (once):** federation office → Clubs → open the club's row action **Connection key** → give the Club ID and key to the club Head. The Head opens Club settings → Sharing → **Connection to the federation**, pastes both, Save.
- **Push:** the Head or Vice-Head presses Push (Sharing tab). The records are written into the federation project (`club_pushes`), accepted only with the right key. The federation office opens **Club pushes**, checks them and presses **Import this record** or **Import all from this club**; they are copied into the federation's own athletes/coaches/attendance/payments etc., linked to the federation's club record.
- Not moved automatically: club registrations and Head-of-Club approvals still need the federation office to act in the federation project; the public website content lives in the federation project only.

## Rules: ONE file for both projects
- Use **`firestore.rules`** in BOTH Firebase projects (rkwf-c4ea0 and rkwf-clubs): Firebase console → Firestore Database → Rules → select all → paste → Publish. Its second line must read `// RULES v3`.
- Use **`storage.rules`** in both projects too.
- The file holds the federation rules, the club rules (club Head, Vice-Head and Secretary approve their own people, active at once) and the connection between them (`club_pushes`, `club_keys`, `club_secret`). Each project simply uses the parts it needs.

## UPDATE: the clubs have their own separate website
The two-project switching is gone from this federation site. Clubs use **RKWF-clubs-site** (its own folder, own Firebase project rkwf-clubs, no keys or codes shared with this database). A club makes a push file; here, **Club pushes → Import a push file** brings it in, then **Import all from this club**. The federation site itself uses only rkwf-c4ea0 and `firestore.rules` v3.

## Deploying on Render and Netlify
Put the files at the TOP of the GitHub repository (index.html and package.json must not be inside a sub-folder).
- **Render (Web Service):** Build command `yarn` , Start command `yarn start`. Leave Root Directory empty.
- **Netlify:** no build command, publish directory `.` (already set in netlify.toml).
- **Firebase:** Authentication > Settings > Authorized domains: add your `.onrender.com` and `.netlify.app` addresses.
