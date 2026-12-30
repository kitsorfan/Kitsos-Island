import type { Exhibit, PanelSection, Vec2 } from '../../types'

/**
 * The side projects, on the ground floor of the Work District.
 *
 * The floors above are the day job, an employer apiece. The ground floor is
 * what he can do, and these are the proof of it that nobody paid for: a row
 * of screens in the lobby, one per project, each showing the thing running.
 * Walking up to one opens its card, and the card hands over the real thing —
 * the live demo and the source — rather than a description of it.
 *
 * Adding a project is one entry in PROJECTS and one screenshot in
 * public/projects/. A row grows sideways from its middle up to PER_ROW
 * screens, then the next project starts a row behind it. The tests hold that
 * two full rows fit, and say so if the stand has grown into the furniture or
 * across somebody's spot.
 */

/** One way out to the project itself, on a button. */
export interface ProjectLink {
  label: string
  href: string
  /** The one to press first: drawn as the main button, and the screenshot opens it too. */
  primary?: boolean
}

export interface Project {
  id: string
  /** As the project calls itself, on its screen, the prompt and the card. */
  name: string
  /** The line over the name on the card. */
  kicker: string
  /**
   * A 16:9 screenshot in public/projects/, shown on the screen and at the top
   * of the card. Without it the screen draws the name instead, so the stand
   * still renders.
   */
  image: string
  /** What the screenshot shows, for whoever cannot see it. */
  alt: string
  /** Whose pictures are on the screenshot, when they are not his. */
  credit?: string
  links: ProjectLink[]
  sections: PanelSection[]
  journal: { title: string; body: string }
}

export const PROJECTS: Project[] = [
  {
    id: 'dental-cbct-viewer',
    name: 'Dental CBCT Viewer',
    kicker: 'Side project · 2026',
    image: 'dental-cbct-viewer.jpg',
    alt: 'Dental CBCT Viewer, open on a scan',
    credit:
      'On screen: an anonymised public CBCT, case K01 by Feng L, Li Z, Gu Q, Wang Y and Yu X, Science Data Bank, CC BY 4.0.',
    links: [
      {
        label: 'Open the viewer',
        href: 'https://kitsorfan.github.io/dental-cbct-viewer/',
        primary: true,
      },
      {
        label: 'Try the demo jaw',
        href: 'https://kitsorfan.github.io/dental-cbct-viewer/?demo',
      },
      {
        label: 'Source on GitHub',
        href: 'https://github.com/kitsorfan/dental-cbct-viewer',
      },
    ],
    sections: [
      {
        heading: 'What it is',
        blocks: [
          {
            type: 'text',
            text: 'A dental CBCT viewer that runs entirely in the browser. Open a scan folder or its ZIP and you get the panoramic, cross-sections along the arch, the three slice planes, a 3D rendering, measurements, and a PDF report in one click.',
          },
          {
            type: 'text',
            text: 'It works on a computer, a tablet or a phone. Nothing to install, nothing stored, and the scan never leaves the device it was opened on.',
          },
        ],
      },
      {
        heading: 'What it does',
        blocks: [
          {
            type: 'list',
            items: [
              'A panoramic rebuilt along the dental arch, which it finds by itself from the teeth when a scan arrives without one.',
              'Cross-sections at right angles to the arch, linked axial, coronal and sagittal slices, and a 3D view ray-marched on the graphics card.',
              'Distances and angles on any view, and the nerve canals traced in CS 3D Imaging drawn on every one of them.',
              'A PDF report in one click: the overview, then a cross-section every millimetre along the whole arch, numbered and matched to marks on the panoramic.',
              'Reads DICOM straight out of a ZIP, ZIP64 included, without unpacking it. On a phone you pick the ZIP and that is all.',
              'In English, Greek and French, and it gets Greek patient names right.',
            ],
          },
        ],
      },
      {
        heading: 'Private by construction',
        blocks: [
          {
            type: 'list',
            items: [
              'There is no server side. The browser reads the scan, keeps it in memory, and the reports go straight to the Downloads folder.',
              'A Content Security Policy lets only the viewer’s own script run, pinned by its hash, and blocks every network connection, so even a bug could not send a scan anywhere.',
              'No cookies, no local storage, no analytics.',
              'A privacy tab checks all of that live while you watch, and wipes the scan from memory on request.',
              'Or skip the host entirely: the whole viewer downloads as one HTML file that works offline, off a USB stick.',
            ],
          },
        ],
      },
      {
        heading: 'How it is built',
        blocks: [
          {
            type: 'stats',
            stats: [
              { label: 'Size', value: 'About 220 KB, one file' },
              { label: 'Dependencies', value: 'None' },
              { label: 'Languages', value: 'English · Ελληνικά · Français' },
              { label: 'Licence', value: 'MIT' },
            ],
          },
          {
            type: 'text',
            text: 'Plain JavaScript, HTML and CSS, with no frameworks and no third-party code. It has its own DICOM reader, its own ZIP reader and its own PDF writer, and the build inlines the lot into a single page.',
          },
          {
            type: 'text',
            text: 'The tests make their DICOM files in memory and the demo jaw is synthetic, so no patient data has ever been part of the project.',
          },
          {
            type: 'tags',
            groups: [
              {
                label: 'Built with',
                tags: ['JavaScript', 'HTML', 'CSS', 'WebGL2', 'DICOM'],
              },
              {
                label: 'Shipped with',
                tags: ['GitHub Actions', 'GitHub Pages'],
              },
            ],
          },
        ],
      },
      {
        heading: 'Small print',
        blocks: [
          {
            type: 'text',
            text: 'For reviewing scans only. It is not a certified medical device, and it is no substitute for certified software when a diagnosis or a treatment plan depends on it.',
          },
        ],
      },
    ],
    journal: {
      title: 'Dental CBCT Viewer',
      body: 'A side project, free and open source: a dental CBCT viewer that runs entirely in the browser. Panoramic, cross-sections, 3D, measurements and a PDF report in one click, and the scan never leaves the device. Live at kitsorfan.github.io/dental-cbct-viewer.',
    },
  },
  {
    id: 'premo',
    name: 'Premo',
    kicker: 'Side project · 2026',
    image: 'premo.jpg',
    alt: 'Premo after a run, in its dark theme: an example queue of six videos and five photos, all done, 5.57 GB saved and 72% smaller',
    links: [
      {
        label: 'Download Premo',
        href: 'https://github.com/kitsorfan/Premo/releases/latest',
        primary: true,
      },
      {
        label: 'Source on GitHub',
        href: 'https://github.com/kitsorfan/Premo',
      },
    ],
    sections: [
      {
        heading: 'What it is',
        blocks: [
          {
            type: 'text',
            text: 'A desktop app for Windows and Linux that makes videos and photos smaller and keeps them looking the same. Drag in files or whole folders, press Start, and get copies that take a fraction of the space.',
          },
          {
            type: 'text',
            text: 'Everything is compressed on your own computer, and there is nothing else to install. The name is Latin for “I press”.',
          },
        ],
      },
      {
        heading: 'What it does',
        blocks: [
          {
            type: 'list',
            items: [
              'Compresses video to H.265 on NVIDIA, Intel or AMD graphics, and on the processor when there is no card that can. On the newer NVIDIA cards it does AV1 too.',
              'Five quality levels, calibrated with VMAF, which measures how close a compressed video looks to its original. The default is hard to tell apart in normal viewing.',
              'JPEGs often come out around half the size, and PNGs get smaller without changing a pixel. The date, the place and the camera stay with the file.',
              'Estimate tries your settings on a few of the files and says how much space you would save and how long it would take. Preview lays the compressed picture over the original, with a line to drag between the two.',
              'Works through a whole library, for days if it has to. It keeps the computer awake, lets other programs go first, and if it is interrupted, the next run skips what is already done.',
              'In English, Greek and French, with a light and a dark theme.',
            ],
          },
        ],
      },
      {
        heading: 'Careful with the originals',
        blocks: [
          {
            type: 'list',
            items: [
              'Unless you ask otherwise, the originals stay where they are and each smaller copy is saved next to its own.',
              'If you ask it to replace them, every new video is checked first: it has to be as long as the original and at least 5% smaller, or the original stays.',
              'The originals it replaces go to the recycle bin, so you can still get one back.',
              'Photos that hold more than a picture, such as motion photos and portraits with a depth map, are left alone, because compressing them would lose the rest.',
            ],
          },
        ],
      },
      {
        heading: 'How it is built',
        blocks: [
          {
            type: 'stats',
            stats: [
              { label: 'Runs on', value: 'Windows and Linux' },
              { label: 'Encoding', value: 'On the GPU or the CPU' },
              { label: 'Languages', value: 'English · Ελληνικά · Français' },
              { label: 'Licence', value: 'MIT' },
            ],
          },
          {
            type: 'text',
            text: 'Python and Qt, with FFmpeg doing the encoding. The same encoder works from the command line too, for scripts and batch jobs.',
          },
          {
            type: 'text',
            text: 'The installed app updates itself. The checksums of every release are signed, and nothing is installed until the signature and the download have both been checked.',
          },
          {
            type: 'text',
            text: 'The tests run on Windows and on Linux. They compress clips and photos made on the spot, try the ways that replacing a file could go wrong, and hand the updater downloads that are damaged or wrongly signed. A release goes out only once every package has been built and has started.',
          },
          {
            type: 'tags',
            groups: [
              {
                label: 'Built with',
                tags: ['Python', 'PySide6', 'FFmpeg', 'NVENC', 'pytest'],
              },
              {
                label: 'Shipped with',
                tags: ['GitHub Actions', 'GitHub Releases'],
              },
            ],
          },
        ],
      },
    ],
    journal: {
      title: 'Premo',
      body: 'A side project, free and open source: a desktop app for Windows and Linux that makes videos and photos smaller and keeps them looking the same. It uses the graphics card when there is one, shows a preview and an estimate before you start, and is careful with the originals. At github.com/kitsorfan/Premo.',
    },
  },
  {
    id: 'argonauts-of-the-galaxy',
    name: 'Argonauts of the Galaxy',
    kicker: 'Side project · 2026',
    image: 'argonauts-of-the-galaxy.jpg',
    alt: 'The title screen of Argonauts of the Galaxy: Jason waves in his orange spacesuit with LUX, the little robot, beside him, and behind them the colony ship is wrapped in glowing pink vines',
    links: [
      {
        label: 'See the game on GitHub',
        href: 'https://github.com/kitsorfan/ArgonautsOfTheGalaxy',
        primary: true,
      },
      {
        label: 'How to play',
        href: 'https://github.com/kitsorfan/ArgonautsOfTheGalaxy#how-to-play',
      },
    ],
    sections: [
      {
        heading: 'What it is',
        blocks: [
          {
            type: 'text',
            text: 'A 3D action-adventure platformer for Android. A glowing space vine has taken over a colony ship and is steering it into a star. You are Jason, a junior engineer who woke up too early, and with you is LUX, a repair drone who is scared of the dark.',
          },
          {
            type: 'text',
            text: 'It is the Argonauts’ story, retold in space: three chapters that go from the decks of the ship to a new planet, and then after the Golden Fleece, past the Clashing Rocks, the Sirens and Medusa. The code is open, and the game is on its way to Google Play.',
          },
        ],
      },
      {
        heading: 'What it does',
        blocks: [
          {
            type: 'list',
            items: [
              'Three heroes to play: Jason, Atalanta the archer, and General Brennus, the villain of the second chapter, out to pay his debts in the third.',
              'You run, jump, dash and fight on foot, fly the Argo through an asteroid belt, and take a submarine down into the Sirens’ Sea.',
              'Boss fights, side quests, secret endings, and a shop with upgrades, weapons and outfits.',
              'Cutscenes that move the camera through the level itself, and story pictures drawn like a graphic novel.',
              'English and Greek. It asks which you want the first time it starts, and a test fails if any line is missing its Greek.',
              'It sizes up the phone when it starts and picks the graphics to match, then eases off if play gets slow.',
            ],
          },
        ],
      },
      {
        heading: 'Levels that prove they can be won',
        blocks: [
          {
            type: 'text',
            text: 'The levels are maps written in plain text, and a solver goes through them before any player does. It simulates Jason’s jumps, dashes and hovering, and reports anything he cannot reach.',
          },
          {
            type: 'text',
            text: 'It also checks that each deck really needs the new ability it hands you, and times the fastest way through every countdown puzzle, to prove it can be beaten with time to spare. The same checks run with the tests.',
          },
        ],
      },
      {
        heading: 'A cast of synthetic voices',
        blocks: [
          {
            type: 'text',
            text: 'The whole story is voiced in English, about 1,140 lines and two hours of speech, by open speech models running locally. A script finds every line that is new or has changed and records it, and Whisper listens to every take and points out the ones that dropped or swapped a word.',
          },
        ],
      },
      {
        heading: 'How it is built',
        blocks: [
          {
            type: 'stats',
            stats: [
              { label: 'Plays on', value: 'Android phones' },
              { label: 'Levels', value: '22, in three chapters' },
              { label: 'Languages', value: 'English · Ελληνικά' },
              { label: 'Licence', value: 'MIT' },
            ],
          },
          {
            type: 'text',
            text: 'TypeScript and three.js. The whole game is one web page that works offline, and an Expo app shows it full screen and looks after what a page cannot: saving, vibration, the back button and which way up the screen is.',
          },
          {
            type: 'text',
            text: 'The characters, the bosses and the levels are built in code, the textures are drawn on a canvas, and the sound effects are synthesised on the spot. The music and the voices are recordings, all under open licences and all credited.',
          },
          {
            type: 'tags',
            groups: [
              {
                label: 'Built with',
                tags: [
                  'TypeScript',
                  'three.js',
                  'React Native',
                  'Expo',
                  'Web Audio',
                  'Pocket TTS',
                  'Whisper',
                  'Jest',
                ],
              },
            ],
          },
        ],
      },
    ],
    journal: {
      title: 'Argonauts of the Galaxy',
      body: 'A side project, open source: a 3D action-adventure platformer for Android that retells the Argonauts’ story in space. Three chapters, 22 levels that a solver has checked can be won, and a story voiced by synthetic speech. On its way to Google Play. At github.com/kitsorfan/ArgonautsOfTheGalaxy.',
    },
  },
  {
    id: 'ordino',
    name: 'Ordino',
    kicker: 'Side project · 2026',
    image: 'ordino.jpg',
    alt: 'Ordino with example photos sorted into four suggested events, and one of them being named “Odysseus’s birthday”',
    links: [
      {
        label: 'Download Ordino',
        href: 'https://github.com/kitsorfan/Ordino/releases/latest',
        primary: true,
      },
      {
        label: 'Source on GitHub',
        href: 'https://github.com/kitsorfan/Ordino',
      },
    ],
    sections: [
      {
        heading: 'What it is',
        blocks: [
          {
            type: 'text',
            text: 'A desktop app for Windows and Linux that turns a pile of photos into a tidy archive. Drop in a folder and the photos come back as suggested events. You give each one a name, and they go where they belong: a folder for the year, the month and the event.',
          },
          {
            type: 'text',
            text: 'It works with the folders you already have, however they are spelled, and the archive stays plain folders and files that any other program can open.',
          },
        ],
      },
      {
        heading: 'What it does',
        blocks: [
          {
            type: 'list',
            items: [
              'Groups photos by the gaps between them. You can split an event, join two, or drag photos from one to another, and a video plays in its place when you point at it.',
              'Sorts into more than one archive, such as one for the family and one for the club. Photos of a wedding can go to both, a copy in each.',
              'Spots the photos an archive already has, whatever they are called there, and sets them aside for you to look at.',
              'Marks dates that look wrong, such as 1 January from a camera whose clock had started again, and can move every photo from that camera by as much.',
              'Tidy up goes through a year of an old archive and proposes what to fix: folders to rename, files that are there twice, photos in the wrong month.',
              'In English and Greek, and it reads the dates in old Greek folder names too, such as «Πάρτι-Κυριακή 9 Φεβρουαρίου 2014».',
            ],
          },
        ],
      },
      {
        heading: 'Careful with your only copy',
        blocks: [
          {
            type: 'list',
            items: [
              'You see every old and new name before anything happens.',
              'Nothing is ever overwritten, and it never deletes a photo by itself. Duplicates go to a folder for you to review.',
              'Between two disks, each file is copied and compared before the original is removed.',
              'History undoes a whole batch, even one that a power cut stopped halfway.',
            ],
          },
        ],
      },
      {
        heading: 'How it is built',
        blocks: [
          {
            type: 'stats',
            stats: [
              { label: 'Runs on', value: 'Windows and Linux' },
              { label: 'Your archive', value: 'Plain folders and files' },
              { label: 'Languages', value: 'English · Ελληνικά' },
              { label: 'Licence', value: 'MIT' },
            ],
          },
          {
            type: 'text',
            text: 'Python and Qt. The photos themselves are never edited: a corrected date is remembered in the archive, next to its history, so both go wherever the archive goes.',
          },
          {
            type: 'text',
            text: 'The tests run on Windows and on Linux, and drive the real window the way a person would, on archives made to be thrown away. Releases are built by GitHub Actions and signed, and the app checks the signature before it updates itself.',
          },
          {
            type: 'tags',
            groups: [
              {
                label: 'Built with',
                tags: ['Python', 'PySide6', 'Pillow', 'pytest'],
              },
              {
                label: 'Shipped with',
                tags: ['GitHub Actions', 'GitHub Releases'],
              },
            ],
          },
        ],
      },
    ],
    journal: {
      title: 'Ordino',
      body: 'A side project, free and open source: a desktop app for Windows and Linux that sorts photos into events, in a tidy archive. You see every new name before anything happens, nothing is overwritten, and a whole batch can be undone. At github.com/kitsorfan/Ordino.',
    },
  },
  {
    id: 'oxi-1940',
    name: 'OXI 1940',
    kicker: 'Side project · 2026',
    image: 'oxi-1940.jpg',
    alt: 'OXI 1940 on four phones: the home screen with the 1940 broadcast on air, a photo question, a map question in Greek and the gold medal',
    credit:
      'On screen: Ioannis Metaxas in 1937, from the Archaeological Society at Athens, public domain, and the relief map of Greece by Lencer and Uwe Dedering, CC BY-SA 3.0.',
    links: [
      {
        label: 'Play the quiz',
        href: 'https://kitsorfan.github.io/oxi-1940/',
        primary: true,
      },
      {
        label: 'Play it in Greek',
        href: 'https://kitsorfan.github.io/oxi-1940/?lang=el',
      },
      {
        label: 'Source on GitHub',
        href: 'https://github.com/kitsorfan/oxi-1940',
      },
    ],
    sections: [
      {
        heading: 'What it is',
        blocks: [
          {
            type: 'text',
            text: 'A history quiz for Ochi Day, in English and Greek. On 28 October 1940 Greece answered Mussolini’s ultimatum with one word, «ΟΧΙ», and the quiz follows what came of it: the winter war in the mountains of Epirus and Albania, the German invasion, the Battle of Crete, the occupation, the Resistance and the liberation.',
          },
          {
            type: 'text',
            text: 'It is made for phones first and works on any screen. There is no account to make, and your best scores stay on your device.',
          },
        ],
      },
      {
        heading: 'What it does',
        blocks: [
          {
            type: 'list',
            items: [
              'A hundred questions in five chapters of twenty, in order from Corfu in 1923 to the liberation, and a Grand Challenge that draws twenty at random from all of them.',
              'Real photos and maps, and the story behind every answer. On the map questions you tap the relief map of Greece and it tells you how many kilometres you were off.',
              'Four helps, once each a game: 50:50, Ask the company, Second chance, and a Telegram from HQ with a clue written for every one of the hundred questions.',
              'A wireless set in the top bar that plays the archive recording of the General Headquarters’ first communiqué of 28 October 1940, each sentence on a ticker as it is read, and real bugle calls to open a game and greet a medal.',
              'Medals for 18, 19 and 20 out of 20, and a certificate of honour drawn in the browser, in the language you played in, to download and share.',
              'English and Greek all the way through, switchable at any moment. It picks Greek for you when your browser speaks Greek or your clock is set to Greece or Cyprus.',
            ],
          },
        ],
      },
      {
        heading: 'How it is built',
        blocks: [
          {
            type: 'stats',
            stats: [
              { label: 'Questions', value: '100, in five chapters' },
              { label: 'Photos and maps', value: '52, from Wikimedia Commons' },
              { label: 'Languages', value: 'English · Ελληνικά' },
              { label: 'Licence', value: 'MIT' },
            ],
          },
          {
            type: 'text',
            text: 'React, TypeScript and Vite, with no backend and no tracking. Your progress stays in the browser, the certificate is drawn on a canvas, and every sound but the radio and the two bugle calls is synthesised on the spot.',
          },
          {
            type: 'text',
            text: 'The questions are plain data, each with its English and Greek side by side. The tests check that every chapter has twenty, that every line is there in both languages, that every map target falls on the map, and that every picture is used and credited.',
          },
          {
            type: 'tags',
            groups: [
              {
                label: 'Built with',
                tags: ['React', 'TypeScript', 'Vite', 'Canvas', 'Web Audio'],
              },
              {
                label: 'Shipped with',
                tags: ['GitHub Actions', 'GitHub Pages'],
              },
            ],
          },
        ],
      },
      {
        heading: 'Sources',
        blocks: [
          {
            type: 'text',
            text: 'The questions keep to well-documented facts, and where a story is uncertain, such as the line attributed to Churchill, the question says so.',
          },
          {
            type: 'text',
            text: 'Every photo and map comes from Wikimedia Commons, in the public domain or under a free licence, and the game’s About page names the author and the licence of each one.',
          },
        ],
      },
    ],
    journal: {
      title: 'OXI 1940',
      body: 'A side project, free and open source: a history quiz for Ochi Day, in English and Greek. A hundred questions on 1940–1945 with real photos and maps, four helps, and a medal and a certificate for 18 out of 20 or better. Live at kitsorfan.github.io/oxi-1940.',
    },
  },
  {
    id: 'emporio-dental',
    name: 'Orfanopoulos Dental Clinic',
    kicker: 'Side project · 2026',
    image: 'emporio-dental.jpg',
    alt: 'The clinic’s home page in Greek: dental care in Emporio, Santorini, with the call button and a photo of the treatment room',
    credit: 'On screen: the clinic’s own photo of its treatment room.',
    links: [
      {
        label: 'Visit the site',
        href: 'https://emporio-dentist-ortho.gr/en/',
        primary: true,
      },
      {
        label: 'See it in Greek',
        href: 'https://emporio-dentist-ortho.gr/',
      },
    ],
    sections: [
      {
        heading: 'What it is',
        blocks: [
          {
            type: 'text',
            text: 'The website of a dental practice on the provincial road in Emporio, Santorini: dentist Alexios Orfanopoulos, working with orthodontist Maria Syrigou. It is live at emporio-dentist-ortho.gr, in Greek and English, for the people who live on the island and the ones visiting it.',
          },
          {
            type: 'text',
            text: 'Most patients find it on a phone, so it is made for one. The number is a tap away on every page and the map gives directions to the door. There is no form and no online booking, at the clinic’s request: patients call.',
          },
        ],
      },
      {
        heading: 'What it does',
        blocks: [
          {
            type: 'list',
            items: [
              'Four pages: the practice and its services, the dentist, the orthodontist, and how to reach them, with phones, emails and a map.',
              'Greek and English, each at its own address, Greek at the root and English under /en. The flag in the header goes to the same page in the other language.',
              'Tap-to-call on every page, and on a phone a call button that floats over the page.',
              'A light and a dark theme that follow the device’s own setting, and a button to pick one, which the site remembers.',
              'Photos of the practice that open full screen and page through with the arrows, the arrow keys or a swipe.',
            ],
          },
        ],
      },
      {
        heading: 'Made to be found',
        blocks: [
          {
            type: 'list',
            items: [
              'Every page is prerendered to plain HTML at build time, so search engines and link previews read it without running any JavaScript, and React takes over in the browser.',
              'Each page in each language has its own title, description, canonical link and link-preview tags, with hreflang links between the two languages, and the build writes the sitemap.',
              'Tests keep every title to 60 characters and every description to 160, so search results show them whole.',
              'An address that does not exist gets a real 404 page, kept out of search results.',
            ],
          },
        ],
      },
      {
        heading: 'How it is built',
        blocks: [
          {
            type: 'stats',
            stats: [
              { label: 'Pages', value: '4, each in Greek and English' },
              { label: 'Languages', value: 'English · Ελληνικά' },
              { label: 'Hosting', value: 'Static, on Cloudflare' },
              { label: 'Running cost', value: 'The domain, and nothing else' },
            ],
          },
          {
            type: 'text',
            text: 'React, TypeScript and Vite. The build also makes a server bundle of the same app, and a small script renders every page to HTML with it, so what a crawler reads and what a visitor sees come from the same code.',
          },
          {
            type: 'text',
            text: 'Every text lives in one file in both languages, and a test fails if the Greek and the English ever stop matching, so an edit cannot leave a page half translated.',
          },
          {
            type: 'text',
            text: 'A Content Security Policy lets in only the site’s own scripts, styles and images, the response headers stop other sites from framing it, and the map is sandboxed so it cannot take the page away. Every push to main and every pull request goes through the formatting, lint, type and unit checks in GitHub Actions, and the site deploys only once they pass.',
          },
          {
            type: 'tags',
            groups: [
              {
                label: 'Built with',
                tags: ['React', 'TypeScript', 'Vite', 'React Router', 'Vitest'],
              },
              {
                label: 'Shipped with',
                tags: ['GitHub Actions', 'Cloudflare Workers'],
              },
            ],
          },
        ],
      },
    ],
    journal: {
      title: 'Orfanopoulos Dental Clinic',
      body: 'A side project: the website of a dental practice in Emporio, Santorini, in Greek and English. Prerendered for search engines, a tap to call from every page, a light and a dark theme, and free to host. Live at emporio-dentist-ortho.gr.',
    },
  },
  {
    id: 'ram-altman',
    name: 'Ram Altman',
    kicker: 'Side project · 2026',
    image: 'ram-altman.jpg',
    alt: 'Ram Altman’s title screen: Dario, Elon, Gemini and the Chinese Labs line up as the rivals, with Sam and Jensen on the desert below and a button to start',
    links: [
      {
        label: 'Play the game',
        href: 'https://kitsorfan.github.io/RamAltman/',
        primary: true,
      },
      {
        label: 'Source on GitHub',
        href: 'https://github.com/kitsorfan/RamAltman',
      },
    ],
    sections: [
      {
        heading: 'What it is',
        blocks: [
          {
            type: 'text',
            text: 'A parody arcade game about the race for AI hardware. You play Sam, hoarding RAM before the AI bubble bursts, while Dario, Elon, Gemini and the Chinese Labs go after the same supply. The desert is dark, you run hot, and water and energy are hard to find.',
          },
          {
            type: 'text',
            text: 'It plays in the browser with a keyboard, or on a phone or a tablet held sideways: a stick under the left thumb, and the buttons fanned out under the right.',
          },
        ],
      },
      {
        heading: 'What it does',
        blocks: [
          {
            type: 'list',
            items: [
              'Every series has a RAM target to hit before the bubble pops. Chain the pickups for a combo of up to ×8, and grab GPUs for 1,000 points each, though they make you run hotter.',
              'Heat climbs all the time and only water cools you down, and every oasis shrinks as you use it and turns up somewhere else. Energy drains too, and with it how far you can see.',
              'Every trick has a price. A shove stuns a rival and knocks their RAM loose, but costs energy and bad press and sends them after you. A hype tweet stops every rival nearby to read it, and inflates the bubble.',
              'Four rivals, each with a strategy of its own: Dario steers clear of you and stops for safety evals, Elon winds up and dashes to steal, Gemini pulls pickups towards him and teleports, and the Chinese Labs guess where you are heading and get there first.',
              'Jensen drops by with a keynote that throws free GPUs around, or with a loan to buy his chips with. Take it and the GPUs are yours, and the bubble jumps.',
              'Breaking news every half a minute changes the rules for a while: a data-centre fire sale, a DeepSeek moment, a heatwave, Elon suing, an AI safety summit, an alleged spy, and Jensen stepping down.',
            ],
          },
        ],
      },
      {
        heading: 'How it is built',
        blocks: [
          {
            type: 'stats',
            stats: [
              { label: 'Plays on', value: 'Keyboard, phone or tablet' },
              { label: 'Sound', value: 'All made in the browser' },
              { label: 'Dependencies', value: 'One, the pixel font' },
              { label: 'Licence', value: 'MIT' },
            ],
          },
          {
            type: 'text',
            text: 'TypeScript on a canvas, with no game engine and no framework. Every number the rules run on sits in one tuning file, and the sound effects and the soundtrack are synthesised on the spot with Web Audio.',
          },
          {
            type: 'text',
            text: 'Unit tests cover the rules, from every rival’s strategy to Jensen’s visits and the breaking news. End-to-end tests play it in a real browser, on a keyboard and on an emulated phone held sideways, two thumbs on the glass.',
          },
          {
            type: 'text',
            text: 'Everything, the font included, comes from the game’s own address, under a strict Content Security Policy. No analytics, no cookies, and the only thing it keeps is your high score, in your own browser.',
          },
          {
            type: 'tags',
            groups: [
              {
                label: 'Built with',
                tags: [
                  'TypeScript',
                  'Vite',
                  'Canvas',
                  'Web Audio',
                  'Vitest',
                  'Playwright',
                ],
              },
              {
                label: 'Shipped with',
                tags: ['GitHub Actions', 'GitHub Pages'],
              },
            ],
          },
        ],
      },
      {
        heading: 'Small print',
        blocks: [
          {
            type: 'text',
            text: 'A work of parody. It is not affiliated with, endorsed by or sponsored by any company or person it depicts.',
          },
        ],
      },
    ],
    journal: {
      title: 'Ram Altman',
      body: 'A side project, free and open source: a parody arcade game about the race for AI hardware. Hoard RAM before the AI bubble bursts, against four rivals with strategies of their own and breaking news that changes the rules. On a keyboard or a phone. Live at kitsorfan.github.io/RamAltman.',
    },
  },
  {
    id: 'accelerating-education',
    name: 'Accelerating Education',
    kicker: 'Side project · 2026',
    image: 'accelerating-education.jpg',
    alt: 'The momentum lesson part way through a run: the empty truck A has stopped at 22.5 m while the loaded truck B is still rolling, with the sliders for mass, speed and friction beside the road',
    links: [
      {
        label: 'Open the lesson',
        href: 'https://kitsorfan.github.io/AcceleratingEducation/',
        primary: true,
      },
      {
        label: 'See it in Greek',
        href: 'https://kitsorfan.github.io/AcceleratingEducation/?lang=el',
      },
      {
        label: 'Source on GitHub',
        href: 'https://github.com/kitsorfan/AcceleratingEducation',
      },
    ],
    sections: [
      {
        heading: 'What it is',
        blocks: [
          {
            type: 'text',
            text: 'Interactive physics lessons by Dr. Kontokostas George, in English and Greek, made to be shown in class. The teacher explains, and the page shows the experiment, the numbers and the formulas. They run in the browser, with nothing to install.',
          },
          {
            type: 'text',
            text: 'The first lesson is momentum. Two trucks drive side by side at the same speed, one empty and one loaded. Which one is harder to stop?',
          },
        ],
      },
      {
        heading: 'What it does',
        blocks: [
          {
            type: 'list',
            items: [
              'Four steps, a click apart and each with a link of its own: the simulation, the graph, the calculations and a challenge.',
              'Sliders for each truck’s mass and speed and for the friction on both. The crates pile up with the cargo, and each truck’s momentum arrow is drawn to scale.',
              'The p–t graph and a table of how each run went, with the comparison written as formulas: five times the momentum, five times the time, five times the distance.',
              'The calculations, p = m·v and F·Δt = Δp, worked through with the numbers from the run.',
              'A challenge on a road where friction is μ·m·g. Four questions, each with its trap: which truck needs more distance to stop, which needs more time, which has more momentum, and which feels more friction. Answer first, then run it to check, and every new problem deals new trucks.',
              'English and Greek, a light and a dark theme, and Space, R, F and N on the keyboard. The Greek follows the school textbook: υ for velocity, T for friction, and decimal commas.',
            ],
          },
        ],
      },
      {
        heading: 'Why the same force',
        blocks: [
          {
            type: 'text',
            text: 'If friction were μ·m·g, the heavier truck would feel a proportionally bigger force, and both trucks would stop at the same spot. That would hide the very difference the lesson is about, so the experiment brakes both trucks with the same force, and μ·m·g becomes the challenge.',
          },
        ],
      },
      {
        heading: 'How it is built',
        blocks: [
          {
            type: 'stats',
            stats: [
              { label: 'Lessons', value: 'One so far, momentum' },
              { label: 'Languages', value: 'English · Ελληνικά' },
              { label: 'Dependencies', value: 'None' },
              { label: 'Screens', value: 'Laptop, large screen, phone' },
            ],
          },
          {
            type: 'text',
            text: 'TypeScript and Vite, with no framework. The trucks’ motion is worked out exactly rather than step by step, so they stop on screen exactly where the formulas say, and the road, the trucks and the graph are drawn on a canvas.',
          },
          {
            type: 'text',
            text: 'Unit tests check the physics and the answer to every challenge question, and keep the English and the Greek in step. End-to-end tests use it in a real browser, and check that the simulation and the challenge fit a 15.6-inch laptop without scrolling and that every step fits a phone.',
          },
          {
            type: 'text',
            text: 'No analytics, cookies, CDNs or web fonts, under a strict Content Security Policy. All it keeps is your choice of language and theme.',
          },
          {
            type: 'tags',
            groups: [
              {
                label: 'Built with',
                tags: ['TypeScript', 'Vite', 'Canvas', 'Vitest', 'Playwright'],
              },
              {
                label: 'Shipped with',
                tags: ['GitHub Actions', 'GitHub Pages'],
              },
            ],
          },
        ],
      },
    ],
    journal: {
      title: 'Accelerating Education',
      body: 'A side project: interactive physics lessons by Dr. Kontokostas George, in English and Greek. The first is momentum: two trucks, one empty and one loaded, with a graph, the calculations, and a challenge of four questions, each with its trap. Live at kitsorfan.github.io/AcceleratingEducation.',
    },
  },
]

export const PROJECT_BY_ID = new Map(PROJECTS.map((p) => [p.id, p]))

/* ------------------------------ the stand ----------------------------- */

/**
 * Where the stand is in the lobby: the middle of its front row, in the
 * room's own frame.
 *
 * On the open floor between the bookshelves and the reception desk, facing
 * the front door, so the screens are the first thing on the left as you walk
 * in. The camera looks down steeply enough that a row behind, and the boards
 * on the north wall behind that, stay in view over the top.
 */
export const SHOWCASE = {
  area: 'work',
  position: [-7.7, -2.5] as Vec2,
  label: 'Side Projects',
}

/** Screen width; it shows a 16:9 picture, so the height follows. */
export const SCREEN_WIDTH = 2.4
export const SCREEN_HEIGHT = (SCREEN_WIDTH * 9) / 16
/**
 * Centre to centre along a row: a screen and a shoulder's width between, so
 * the spot in front of each is nearer its own screen than its neighbour's.
 */
export const SCREEN_PITCH = 3
/**
 * Screens to a row: as many as stand between the bookshelves and the aisle up
 * the middle of the room. The next project starts a new row behind.
 */
export const PER_ROW = 4
/** Front to back between rows: room to stand at one with the next at your back. */
export const ROW_GAP = 3.4
/** Room for the post at each end of a row, beyond the outermost screen. */
const END_POST = 0.35
/** How deep the solid part is: the bezels, the columns, the posts. */
const ROW_DEPTH = 0.7

/** How many rows the projects take: full ones, then whatever is left over. */
export function rowCount(count = PROJECTS.length): number {
  return Math.ceil(count / PER_ROW)
}

/** How many screens stand in a row. */
export function screensIn(row: number, count = PROJECTS.length): number {
  return Math.max(0, Math.min(PER_ROW, count - row * PER_ROW))
}

/** Distance along its row from the row's middle to a screen's middle. */
export function screenOffset(index: number, count = PROJECTS.length): number {
  const inRow = screensIn(Math.floor(index / PER_ROW), count)
  return ((index % PER_ROW) - (inRow - 1) / 2) * SCREEN_PITCH
}

/** Half the length of a row of so many screens, posts included. */
export function rowHalf(screens: number): number {
  return ((screens - 1) / 2) * SCREEN_PITCH + SCREEN_WIDTH / 2 + END_POST
}

/** The middle of a row. The first is nearest the door, the rest behind it. */
export function rowAt(row: number): Vec2 {
  const [x, z] = SHOWCASE.position
  return [x, z - row * ROW_GAP]
}

/** Where a screen stands in the lobby. The rows run east to west. */
export function screenAt(index: number, count = PROJECTS.length): Vec2 {
  const [x, z] = rowAt(Math.floor(index / PER_ROW))
  return [x + screenOffset(index, count), z]
}

/**
 * The solid part of the stand, a box per row, screens and posts together.
 * The room adds them the way it adds the flight deck's console: the screens
 * are exhibits, but the frame they stand in belongs to none of them.
 */
export function showcaseColliders(count = PROJECTS.length) {
  return Array.from({ length: rowCount(count) }, (_, row) => {
    const [x, z] = rowAt(row)
    return { x, z, hx: rowHalf(screensIn(row, count)), hz: ROW_DEPTH / 2 }
  })
}

/**
 * The projects as exhibits of the lobby: a screen apiece, facing the door,
 * opening the project's card and filing it in the journal like any other
 * exhibit in the building.
 */
export const PROJECT_EXHIBITS: Exhibit[] = PROJECTS.map((project, i) => ({
  id: project.id,
  kind: 'project',
  label: project.name,
  position: screenAt(i),
  panel: {
    kicker: project.kicker,
    title: project.name,
    sections: project.sections,
  },
  journal: project.journal,
}))
