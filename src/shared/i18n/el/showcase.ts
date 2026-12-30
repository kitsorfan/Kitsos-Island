/**
 * Greek for the side projects on the stand out front of the Work District:
 * the banner, the screens, and the card behind each one.
 */

/**
 * Names kept in Latin, as the projects and the industry write them. Listed
 * rather than left out so the coverage check can tell a deliberate
 * pass-through from a gap. JavaScript, HTML and CSS are already kept by the
 * CV's own list.
 */
const KEPT = [
  'Dental CBCT Viewer',
  'WebGL2',
  'Vite',
  'Canvas',
  'Web Audio',
  'DICOM',
  'React Router',
  'GitHub Actions',
  'GitHub Pages',
  'Cloudflare Workers',
  'MIT',
  'Ram Altman',
  'Playwright',
  'Accelerating Education',
  'Premo',
  'PySide6',
  'FFmpeg',
  'NVENC',
  'pytest',
  'GitHub Releases',
  'three.js',
  'Expo',
  'Pocket TTS',
  'Whisper',
  'Jest',
  'Ordino',
  'Pillow',
]

const AS_WRITTEN: Record<string, string> = Object.fromEntries(
  KEPT.map((term) => [term, term]),
)

export const SHOWCASE: Record<string, string> = {
  ...AS_WRITTEN,

  /* ------------------------------ The stand --------------------------- */
  'Side Projects': 'Προσωπικά Project',
  'Try <b>Dental CBCT Viewer</b>': 'Δοκίμασε το <b>Dental CBCT Viewer</b>',
  'Try <b>Premo</b>': 'Δοκίμασε το <b>Premo</b>',
  'Try <b>Argonauts of the Galaxy</b>':
    'Δες τους <b>Αργοναύτες του Γαλαξία</b>',
  'Try <b>Ordino</b>': 'Δοκίμασε το <b>Ordino</b>',
  'Try <b>OXI 1940</b>': 'Παίξε το <b>ΟΧΙ 1940</b>',
  'Try <b>Orfanopoulos Dental Clinic</b>':
    'Δες το site του <b>Οδοντιατρείου Ορφανόπουλου</b>',
  'Try <b>Ram Altman</b>': 'Παίξε το <b>Ram Altman</b>',
  'Try <b>Accelerating Education</b>':
    'Δοκίμασε το <b>Accelerating Education</b>',
  'opens in a new tab': 'ανοίγει σε νέα καρτέλα',

  /* ------------------------- Dental CBCT Viewer ----------------------- */
  'Side project · 2026': 'Προσωπικό project · 2026',
  'Dental CBCT Viewer, open on a scan':
    'Το Dental CBCT Viewer με μια εξέταση ανοιχτή',
  'On screen: an anonymised public CBCT, case K01 by Feng L, Li Z, Gu Q, Wang Y and Yu X, Science Data Bank, CC BY 4.0.':
    'Στην οθόνη: μια ανωνυμοποιημένη δημόσια εξέταση CBCT, το περιστατικό K01 των Feng L, Li Z, Gu Q, Wang Y και Yu X, Science Data Bank, CC BY 4.0.',
  'Open the viewer': 'Άνοιξε την εφαρμογή',
  'Try the demo jaw': 'Δοκίμασε τη γνάθο επίδειξης',
  'Source on GitHub': 'Ο κώδικας στο GitHub',

  'What it is': 'Τι είναι',
  'A dental CBCT viewer that runs entirely in the browser. Open a scan folder or its ZIP and you get the panoramic, cross-sections along the arch, the three slice planes, a 3D rendering, measurements, and a PDF report in one click.':
    'Ένα πρόγραμμα προβολής οδοντιατρικών εξετάσεων CBCT που τρέχει ολόκληρο μέσα στον browser. Ανοίγεις τον φάκελο της εξέτασης ή το ZIP της και έχεις την πανοραμική, εγκάρσιες τομές κατά μήκος του τόξου, τα τρία επίπεδα τομών, τρισδιάστατη απεικόνιση, μετρήσεις και αναφορά PDF με ένα κλικ.',
  'It works on a computer, a tablet or a phone. Nothing to install, nothing stored, and the scan never leaves the device it was opened on.':
    'Δουλεύει σε υπολογιστή, tablet ή κινητό. Δεν εγκαθιστάς τίποτα, δεν αποθηκεύεται τίποτα, και η εξέταση δεν φεύγει ποτέ από τη συσκευή όπου την άνοιξες.',

  'What it does': 'Τι κάνει',
  'A panoramic rebuilt along the dental arch, which it finds by itself from the teeth when a scan arrives without one.':
    'Πανοραμική κατά μήκος του οδοντικού τόξου· κι αν η εξέταση δεν έρχεται με τόξο, το βρίσκει μόνο του από τα δόντια.',
  'Cross-sections at right angles to the arch, linked axial, coronal and sagittal slices, and a 3D view ray-marched on the graphics card.':
    'Εγκάρσιες τομές κάθετα στο τόξο, συνδεδεμένες αξονικές, στεφανιαίες και οβελιαίες τομές, και προβολή 3D με ray marching στην κάρτα γραφικών.',
  'Distances and angles on any view, and the nerve canals traced in CS 3D Imaging drawn on every one of them.':
    'Αποστάσεις και γωνίες σε όποια προβολή θέλεις, και τα νευρικά κανάλια που χαράχτηκαν στο CS 3D Imaging σχεδιασμένα πάνω σε όλες.',
  'A PDF report in one click: the overview, then a cross-section every millimetre along the whole arch, numbered and matched to marks on the panoramic.':
    'Αναφορά PDF με ένα κλικ: πρώτα η σύνοψη και μετά μια εγκάρσια τομή ανά χιλιοστό σε όλο το τόξο, αριθμημένες και αντιστοιχισμένες με σημάδια πάνω στην πανοραμική.',
  'Reads DICOM straight out of a ZIP, ZIP64 included, without unpacking it. On a phone you pick the ZIP and that is all.':
    'Διαβάζει DICOM κατευθείαν από το ZIP, ακόμα και ZIP64, χωρίς να το αποσυμπιέσει. Στο κινητό διαλέγεις το ZIP και τέλος.',
  'In English, Greek and French, and it gets Greek patient names right.':
    'Στα αγγλικά, στα ελληνικά και στα γαλλικά, και δείχνει σωστά τα ελληνικά ονόματα ασθενών.',

  'Private by construction': 'Ιδιωτικό από τη φύση του',
  'There is no server side. The browser reads the scan, keeps it in memory, and the reports go straight to the Downloads folder.':
    'Δεν υπάρχει server. Ο browser διαβάζει την εξέταση, την κρατά στη μνήμη, και οι αναφορές πάνε κατευθείαν στον φάκελο με τις λήψεις.',
  'A Content Security Policy lets only the viewer’s own script run, pinned by its hash, and blocks every network connection, so even a bug could not send a scan anywhere.':
    'Ένα Content Security Policy αφήνει να τρέξει μόνο ο κώδικας της ίδιας της εφαρμογής, κλειδωμένος με το hash του, και κόβει κάθε σύνδεση στο δίκτυο. Έτσι ούτε ένα bug δεν θα μπορούσε να στείλει μια εξέταση πουθενά.',
  'No cookies, no local storage, no analytics.':
    'Ούτε cookies, ούτε local storage, ούτε analytics.',
  'A privacy tab checks all of that live while you watch, and wipes the scan from memory on request.':
    'Μια καρτέλα απορρήτου τα ελέγχει όλα αυτά ζωντανά μπροστά σου, και σβήνει την εξέταση από τη μνήμη μόλις της το ζητήσεις.',
  'Or skip the host entirely: the whole viewer downloads as one HTML file that works offline, off a USB stick.':
    'Ή ξέχνα τελείως τον server: όλη η εφαρμογή κατεβαίνει σε ένα αρχείο HTML που δουλεύει και χωρίς internet, ακόμα και από ένα στικάκι USB.',

  'How it is built': 'Πώς είναι φτιαγμένο',
  Size: 'Μέγεθος',
  'About 220 KB, one file': 'Περίπου 220 KB, ένα αρχείο',
  Dependencies: 'Εξαρτήσεις',
  None: 'Καμία',
  'English · Ελληνικά · Français': 'Αγγλικά · Ελληνικά · Γαλλικά',
  Licence: 'Άδεια',
  'Plain JavaScript, HTML and CSS, with no frameworks and no third-party code. It has its own DICOM reader, its own ZIP reader and its own PDF writer, and the build inlines the lot into a single page.':
    'Σκέτη JavaScript, HTML και CSS, χωρίς frameworks και χωρίς κώδικα τρίτων. Έχει δικό του αναγνώστη DICOM, δικό του αναγνώστη ZIP και δική του γεννήτρια PDF, και το build τα πακετάρει όλα σε μία μόνο σελίδα.',
  'The tests make their DICOM files in memory and the demo jaw is synthetic, so no patient data has ever been part of the project.':
    'Τα tests φτιάχνουν τα αρχεία DICOM τους στη μνήμη και η γνάθος επίδειξης είναι συνθετική, οπότε κανένα δεδομένο ασθενή δεν έχει μπει ποτέ στο project.',
  'Built with': 'Φτιαγμένο με',
  'Shipped with': 'Ανεβαίνει με',

  'Small print': 'Τα ψιλά γράμματα',
  'For reviewing scans only. It is not a certified medical device, and it is no substitute for certified software when a diagnosis or a treatment plan depends on it.':
    'Μόνο για προβολή εξετάσεων. Δεν είναι πιστοποιημένο ιατροτεχνολογικό προϊόν και δεν αντικαθιστά το πιστοποιημένο λογισμικό όταν από αυτό κρέμεται μια διάγνωση ή ένα σχέδιο θεραπείας.',

  'A side project, free and open source: a dental CBCT viewer that runs entirely in the browser. Panoramic, cross-sections, 3D, measurements and a PDF report in one click, and the scan never leaves the device. Live at kitsorfan.github.io/dental-cbct-viewer.':
    'Ένα προσωπικό project, δωρεάν και ανοιχτού κώδικα: πρόγραμμα προβολής οδοντιατρικών εξετάσεων CBCT που τρέχει ολόκληρο μέσα στον browser. Πανοραμική, εγκάρσιες τομές, 3D, μετρήσεις και αναφορά PDF με ένα κλικ, και η εξέταση δεν φεύγει ποτέ από τη συσκευή. Online στο kitsorfan.github.io/dental-cbct-viewer.',

  /* -------------------------------- Premo ----------------------------- */
  'Premo after a run, in its dark theme: an example queue of six videos and five photos, all done, 5.57 GB saved and 72% smaller':
    'Το Premo στο σκοτεινό του θέμα, μόλις έχει τελειώσει: μια ενδεικτική λίστα με έξι βίντεο και πέντε φωτογραφίες, 5,57 GB κέρδος, 72% μικρότερα',
  'Download Premo': 'Κατέβασε το Premo',

  'A desktop app for Windows and Linux that makes videos and photos smaller and keeps them looking the same. Drag in files or whole folders, press Start, and get copies that take a fraction of the space.':
    'Μια εφαρμογή για Windows και Linux που μικραίνει βίντεο και φωτογραφίες χωρίς να φαίνεται η διαφορά. Σέρνεις μέσα αρχεία ή ολόκληρους φακέλους, πατάς «Έναρξη» και παίρνεις αντίγραφα που πιάνουν πολύ λιγότερο χώρο.',
  'Everything is compressed on your own computer, and there is nothing else to install. The name is Latin for “I press”.':
    'Η συμπίεση γίνεται στον δικό σου υπολογιστή, και δεν χρειάζεται να εγκαταστήσεις τίποτε άλλο. Το όνομα είναι λατινικό και σημαίνει «πιέζω».',

  'Compresses video to H.265 on NVIDIA, Intel or AMD graphics, and on the processor when there is no card that can. On the newer NVIDIA cards it does AV1 too.':
    'Συμπιέζει βίντεο σε H.265 με κάρτα γραφικών NVIDIA, Intel ή AMD, κι αν δεν βρει κάρτα που να μπορεί, με τον επεξεργαστή. Στις νεότερες NVIDIA κάνει και AV1.',
  'Five quality levels, calibrated with VMAF, which measures how close a compressed video looks to its original. The default is hard to tell apart in normal viewing.':
    'Πέντε επίπεδα ποιότητας, ρυθμισμένα με το VMAF, που μετράει πόσο κοντά στο αρχικό δείχνει ένα συμπιεσμένο βίντεο. Με την προεπιλογή, δύσκολα θα καταλάβεις ποιο είναι ποιο.',
  'JPEGs often come out around half the size, and PNGs get smaller without changing a pixel. The date, the place and the camera stay with the file.':
    'Τα JPEG βγαίνουν συχνά γύρω στο μισό μέγεθος, και τα PNG μικραίνουν χωρίς να αλλάξει ούτε ένα pixel. Η ημερομηνία, η τοποθεσία και η κάμερα μένουν στο αρχείο.',
  'Estimate tries your settings on a few of the files and says how much space you would save and how long it would take. Preview lays the compressed picture over the original, with a line to drag between the two.':
    'Η «Εκτίμηση» δοκιμάζει τις ρυθμίσεις σου σε μερικά αρχεία και σου λέει πόσο χώρο θα γλιτώσεις και πόση ώρα θα πάρει. Η προεπισκόπηση βάζει τη συμπιεσμένη εικόνα πάνω στην αρχική, με μια γραμμή που τη σέρνεις για να τις συγκρίνεις.',
  'Works through a whole library, for days if it has to. It keeps the computer awake, lets other programs go first, and if it is interrupted, the next run skips what is already done.':
    'Βγάζει πέρα ολόκληρη συλλογή, ακόμα κι αν θέλει μέρες. Κρατάει τον υπολογιστή ξύπνιο, αφήνει τα άλλα προγράμματα να προηγούνται, κι αν κάτι το διακόψει, την επόμενη φορά προσπερνάει όσα είναι ήδη έτοιμα.',
  'In English, Greek and French, with a light and a dark theme.':
    'Στα ελληνικά, στα αγγλικά και στα γαλλικά, με φωτεινό και σκοτεινό θέμα.',

  'Careful with the originals': 'Προσέχει τα αρχικά',
  'Unless you ask otherwise, the originals stay where they are and each smaller copy is saved next to its own.':
    'Αν δεν του πεις κάτι άλλο, τα αρχικά μένουν στη θέση τους και κάθε μικρότερο αντίγραφο αποθηκεύεται δίπλα στο δικό του.',
  'If you ask it to replace them, every new video is checked first: it has to be as long as the original and at least 5% smaller, or the original stays.':
    'Αν του ζητήσεις να τα αντικαταστήσει, ελέγχει πρώτα κάθε νέο βίντεο: πρέπει να έχει την ίδια διάρκεια με το αρχικό και να είναι τουλάχιστον 5% μικρότερο, αλλιώς μένει το αρχικό.',
  'The originals it replaces go to the recycle bin, so you can still get one back.':
    'Όσα αρχικά αντικαθιστά πάνε στον κάδο ανακύκλωσης, οπότε μπορείς ακόμα να τα πάρεις πίσω.',
  'Photos that hold more than a picture, such as motion photos and portraits with a depth map, are left alone, because compressing them would lose the rest.':
    'Τις φωτογραφίες που έχουν μέσα τους κάτι παραπάνω από μια εικόνα, όπως τις κινούμενες ή τα πορτρέτα με χάρτη βάθους, δεν τις πειράζει, γιατί με τη συμπίεση τα υπόλοιπα θα χάνονταν.',

  'Runs on': 'Τρέχει σε',
  'Windows and Linux': 'Windows και Linux',
  Encoding: 'Κωδικοποίηση',
  'On the GPU or the CPU': 'Στην GPU ή στη CPU',
  'Python and Qt, with FFmpeg doing the encoding. The same encoder works from the command line too, for scripts and batch jobs.':
    'Python και Qt, με το FFmpeg να κάνει την κωδικοποίηση. Δουλεύει κι από τη γραμμή εντολών, για scripts και μαζικές δουλειές.',
  'The installed app updates itself. The checksums of every release are signed, and nothing is installed until the signature and the download have both been checked.':
    'Η εγκατεστημένη εφαρμογή ενημερώνεται μόνη της. Τα checksums κάθε έκδοσης είναι υπογεγραμμένα, και τίποτα δεν εγκαθίσταται πριν ελεγχθούν και η υπογραφή και το αρχείο που κατέβηκε.',
  'The tests run on Windows and on Linux. They compress clips and photos made on the spot, try the ways that replacing a file could go wrong, and hand the updater downloads that are damaged or wrongly signed. A release goes out only once every package has been built and has started.':
    'Τα tests τρέχουν και σε Windows και σε Linux. Συμπιέζουν βίντεο και φωτογραφίες που φτιάχνονται επιτόπου, δοκιμάζουν όσα μπορεί να πάνε στραβά όταν αντικαθιστάς ένα αρχείο, και δίνουν στο σύστημα ενημέρωσης αρχεία χαλασμένα ή με λάθος υπογραφή. Μια έκδοση βγαίνει μόνο αφού χτιστούν όλα τα πακέτα και ανοίξουν κανονικά.',

  'A side project, free and open source: a desktop app for Windows and Linux that makes videos and photos smaller and keeps them looking the same. It uses the graphics card when there is one, shows a preview and an estimate before you start, and is careful with the originals. At github.com/kitsorfan/Premo.':
    'Ένα προσωπικό project, δωρεάν και ανοιχτού κώδικα: μια εφαρμογή για Windows και Linux που μικραίνει βίντεο και φωτογραφίες χωρίς να φαίνεται η διαφορά. Χρησιμοποιεί την κάρτα γραφικών όταν υπάρχει, σου δίνει προεπισκόπηση και εκτίμηση πριν ξεκινήσεις, και προσέχει τα αρχικά. Στο github.com/kitsorfan/Premo.',

  /* ----------------------- Argonauts of the Galaxy -------------------- */
  'Argonauts of the Galaxy': 'Αργοναύτες του Γαλαξία',
  'The title screen of Argonauts of the Galaxy: Jason waves in his orange spacesuit with LUX, the little robot, beside him, and behind them the colony ship is wrapped in glowing pink vines':
    'Η αρχική οθόνη του παιχνιδιού «Αργοναύτες του Γαλαξία»: ο Ιάσονας χαιρετάει με την πορτοκαλί στολή του, δίπλα του ο ΛΟΥΞ, το μικρό ρομπότ, και πίσω τους το διαστημόπλοιο τυλιγμένο στα φωτεινά ροζ κλαδιά του φυτού',
  'See the game on GitHub': 'Δες το παιχνίδι στο GitHub',

  'A 3D action-adventure platformer for Android. A glowing space vine has taken over a colony ship and is steering it into a star. You are Jason, a junior engineer who woke up too early, and with you is LUX, a repair drone who is scared of the dark.':
    'Μια τρισδιάστατη περιπέτεια δράσης για Android. Ένα φωτεινό διαστημικό φυτό έχει απλωθεί σε ένα σκάφος γεμάτο αποίκους και το πάει κατευθείαν πάνω σε ένα αστέρι. Είσαι ο Ιάσονας, ένας δόκιμος μηχανικός που ξύπνησε πριν την ώρα του, και μαζί σου έχεις τον ΛΟΥΞ, ένα μικρό ρομπότ επισκευών που φοβάται το σκοτάδι.',
  'It is the Argonauts’ story, retold in space: three chapters that go from the decks of the ship to a new planet, and then after the Golden Fleece, past the Clashing Rocks, the Sirens and Medusa. The code is open, and the game is on its way to Google Play.':
    'Είναι ο μύθος των Αργοναυτών, στο διάστημα: τρία κεφάλαια, από τα καταστρώματα του σκάφους σε έναν καινούργιο πλανήτη, κι από εκεί στο κυνήγι του Χρυσόμαλλου Δέρατος, περνώντας από τις Συμπληγάδες, τις Σειρήνες και τη Μέδουσα. Ο κώδικας είναι ανοιχτός, και το παιχνίδι έρχεται στο Google Play.',

  'Three heroes to play: Jason, Atalanta the archer, and General Brennus, the villain of the second chapter, out to pay his debts in the third.':
    'Τρεις ήρωες για να παίξεις: ο Ιάσονας, η Αταλάντη με το τόξο της, κι ο Στρατηγός Βρέννος, ο κακός του δεύτερου κεφαλαίου, που στο τρίτο βγαίνει να ξεπληρώσει τα χρέη του.',
  'You run, jump, dash and fight on foot, fly the Argo through an asteroid belt, and take a submarine down into the Sirens’ Sea.':
    'Τρέχεις, πηδάς, ορμάς και πολεμάς, πιλοτάρεις την Αργώ μέσα από μια ζώνη αστεροειδών, και βουτάς με υποβρύχιο στη Θάλασσα των Σειρήνων.',
  'Boss fights, side quests, secret endings, and a shop with upgrades, weapons and outfits.':
    'Μάχες με bosses, δευτερεύουσες αποστολές, κρυφά φινάλε, κι ένα μαγαζί με αναβαθμίσεις, όπλα και στολές.',
  'Cutscenes that move the camera through the level itself, and story pictures drawn like a graphic novel.':
    'Σκηνές όπου η κάμερα κινείται μέσα στην ίδια την πίστα, και εικόνες της ιστορίας ζωγραφισμένες σαν graphic novel.',
  'English and Greek. It asks which you want the first time it starts, and a test fails if any line is missing its Greek.':
    'Ελληνικά και αγγλικά. Σε ρωτάει ποια γλώσσα θέλεις την πρώτη φορά που ανοίγει, κι αν λείπει έστω και μία φράση στα ελληνικά, ένα test αποτυγχάνει.',
  'It sizes up the phone when it starts and picks the graphics to match, then eases off if play gets slow.':
    'Στην αρχή κοιτάει τι κινητό έχεις και διαλέγει τα ανάλογα γραφικά, κι αν το παιχνίδι αρχίσει να σέρνεται, τα χαμηλώνει μόνο του.',

  'Levels that prove they can be won': 'Πίστες που αποδεδειγμένα βγαίνουν',
  'The levels are maps written in plain text, and a solver goes through them before any player does. It simulates Jason’s jumps, dashes and hovering, and reports anything he cannot reach.':
    'Οι πίστες είναι χάρτες γραμμένοι σε απλό κείμενο, κι ένας solver τις περνάει πριν από οποιονδήποτε παίκτη. Προσομοιώνει τα άλματα, τις εφορμήσεις και τις αιωρήσεις του Ιάσονα, και λέει αν κάπου δεν μπορεί να φτάσει.',
  'It also checks that each deck really needs the new ability it hands you, and times the fastest way through every countdown puzzle, to prove it can be beaten with time to spare. The same checks run with the tests.':
    'Ελέγχει ακόμα ότι κάθε κατάστρωμα χρειάζεται στ’ αλήθεια τη νέα ικανότητα που σου δίνει, και χρονομετρεί την πιο γρήγορη διαδρομή σε κάθε γρίφο με αντίστροφη μέτρηση, για να είναι σίγουρο ότι βγαίνει και περισσεύει και χρόνος. Οι ίδιοι έλεγχοι τρέχουν μαζί με τα tests.',

  'A cast of synthetic voices': 'Ηθοποιοί με συνθετική φωνή',
  'The whole story is voiced in English, about 1,140 lines and two hours of speech, by open speech models running locally. A script finds every line that is new or has changed and records it, and Whisper listens to every take and points out the ones that dropped or swapped a word.':
    'Όλη η ιστορία έχει φωνές στα αγγλικά, γύρω στις 1.140 ατάκες και δύο ώρες ομιλίας, από ανοιχτά μοντέλα ομιλίας που τρέχουν τοπικά. Ένα script βρίσκει ποιες ατάκες είναι καινούργιες ή άλλαξαν και τις ηχογραφεί, και το Whisper ακούει κάθε λήψη και δείχνει σε ποιες χάθηκε ή άλλαξε κάποια λέξη.',

  'How to play': 'Πώς παίζεται',
  Levels: 'Πίστες',
  'Android phones': 'Σε κινητά Android',
  '22, in three chapters': '22, σε τρία κεφάλαια',
  'TypeScript and three.js. The whole game is one web page that works offline, and an Expo app shows it full screen and looks after what a page cannot: saving, vibration, the back button and which way up the screen is.':
    'TypeScript και three.js. Όλο το παιχνίδι είναι μία ιστοσελίδα που δουλεύει χωρίς internet, και μια εφαρμογή Expo τη δείχνει σε πλήρη οθόνη κι αναλαμβάνει όσα δεν μπορεί μια σελίδα: την αποθήκευση, τη δόνηση, το κουμπί «πίσω» και τον προσανατολισμό της οθόνης.',
  'The characters, the bosses and the levels are built in code, the textures are drawn on a canvas, and the sound effects are synthesised on the spot. The music and the voices are recordings, all under open licences and all credited.':
    'Οι χαρακτήρες, τα bosses και οι πίστες φτιάχνονται με κώδικα, οι υφές ζωγραφίζονται σε canvas, και τα ηχητικά εφέ συντίθενται επιτόπου. Η μουσική και οι φωνές είναι ηχογραφήσεις, όλες με ανοιχτές άδειες και με τα ονόματα των δημιουργών τους.',

  'A side project, open source: a 3D action-adventure platformer for Android that retells the Argonauts’ story in space. Three chapters, 22 levels that a solver has checked can be won, and a story voiced by synthetic speech. On its way to Google Play. At github.com/kitsorfan/ArgonautsOfTheGalaxy.':
    'Ένα προσωπικό project ανοιχτού κώδικα: μια τρισδιάστατη περιπέτεια δράσης για Android, με τον μύθο των Αργοναυτών στο διάστημα. Τρία κεφάλαια, 22 πίστες που ένας solver έχει ελέγξει ότι βγαίνουν, και μια ιστορία με συνθετικές φωνές. Έρχεται στο Google Play. Στο github.com/kitsorfan/ArgonautsOfTheGalaxy.',

  /* ------------------------------- Ordino ----------------------------- */
  'Ordino with example photos sorted into four suggested events, and one of them being named “Odysseus’s birthday”':
    'Το Ordino με φωτογραφίες για παράδειγμα, χωρισμένες σε τέσσερις προτεινόμενες εκδηλώσεις, την ώρα που η μία παίρνει το όνομα «Odysseus’s birthday»',
  'Download Ordino': 'Κατέβασε το Ordino',

  'A desktop app for Windows and Linux that turns a pile of photos into a tidy archive. Drop in a folder and the photos come back as suggested events. You give each one a name, and they go where they belong: a folder for the year, the month and the event.':
    'Μια εφαρμογή για Windows και Linux που παίρνει έναν σωρό φωτογραφίες και τον κάνει τακτοποιημένο αρχείο. Ρίχνεις μέσα έναν φάκελο, και σου προτείνει ποιες φωτογραφίες είναι από την ίδια εκδήλωση. Δίνεις ένα όνομα στην καθεμία, κι εκείνες πάνε στη θέση τους: σε φάκελο για τη χρονιά, τον μήνα και την εκδήλωση.',
  'It works with the folders you already have, however they are spelled, and the archive stays plain folders and files that any other program can open.':
    'Δουλεύει με τους φακέλους που έχεις ήδη, όπως κι αν τους έχεις γράψει, και το αρχείο σου παραμένει απλοί φάκελοι και αρχεία, που ανοίγουν με οποιοδήποτε πρόγραμμα.',

  'Groups photos by the gaps between them. You can split an event, join two, or drag photos from one to another, and a video plays in its place when you point at it.':
    'Ομαδοποιεί τις φωτογραφίες από τα χρονικά κενά ανάμεσά τους. Μπορείς να χωρίσεις μια εκδήλωση, να ενώσεις δύο ή να σύρεις φωτογραφίες από τη μία στην άλλη, και τα βίντεο παίζουν επιτόπου μόλις τα δείξεις με το ποντίκι.',
  'Sorts into more than one archive, such as one for the family and one for the club. Photos of a wedding can go to both, a copy in each.':
    'Τακτοποιεί σε περισσότερα από ένα αρχεία, ας πούμε ένα για την οικογένεια κι ένα για τον σύλλογο. Οι φωτογραφίες ενός γάμου μπορούν να πάνε και στα δύο, από ένα αντίγραφο στο καθένα.',
  'Spots the photos an archive already has, whatever they are called there, and sets them aside for you to look at.':
    'Εντοπίζει ποιες φωτογραφίες υπάρχουν ήδη στο αρχείο, όπως κι αν λέγονται εκεί, και τις βάζει στην άκρη για να τις δεις.',
  'Marks dates that look wrong, such as 1 January from a camera whose clock had started again, and can move every photo from that camera by as much.':
    'Σημειώνει τις ημερομηνίες που δεν στέκουν, όπως την 1η Ιανουαρίου από μια κάμερα που μηδένισε το ρολόι της, και μπορεί να διορθώσει μαζί όλες τις φωτογραφίες της ίδιας κάμερας.',
  'Tidy up goes through a year of an old archive and proposes what to fix: folders to rename, files that are there twice, photos in the wrong month.':
    'Η «Τακτοποίηση αρχείου» περνάει μια ολόκληρη χρονιά από ένα παλιό αρχείο και προτείνει τι να φτιάξεις: φακέλους που θέλουν άλλο όνομα, αρχεία που υπάρχουν δύο φορές, φωτογραφίες σε λάθος μήνα.',
  'In English and Greek, and it reads the dates in old Greek folder names too, such as «Πάρτι-Κυριακή 9 Φεβρουαρίου 2014».':
    'Στα ελληνικά και στα αγγλικά, και καταλαβαίνει τις ημερομηνίες ακόμα και σε παλιά ονόματα φακέλων, όπως «Πάρτι-Κυριακή 9 Φεβρουαρίου 2014».',

  'Careful with your only copy': 'Προσέχει το μοναδικό σου αντίγραφο',
  'You see every old and new name before anything happens.':
    'Βλέπεις κάθε παλιό και κάθε νέο όνομα πριν γίνει οτιδήποτε.',
  'Nothing is ever overwritten, and it never deletes a photo by itself. Duplicates go to a folder for you to review.':
    'Δεν γράφει ποτέ πάνω σε άλλο αρχείο, και δεν σβήνει ποτέ φωτογραφία από μόνο του. Τα διπλά πάνε σε έναν φάκελο για να τα ελέγξεις.',
  'Between two disks, each file is copied and compared before the original is removed.':
    'Από δίσκο σε δίσκο, κάθε αρχείο αντιγράφεται και συγκρίνεται πριν φύγει το αρχικό.',
  'History undoes a whole batch, even one that a power cut stopped halfway.':
    'Το «Ιστορικό» αναιρεί μια ολόκληρη παρτίδα αλλαγών, ακόμα κι αν κόπηκε το ρεύμα στη μέση.',

  'Your archive': 'Το αρχείο σου',
  'Plain folders and files': 'Απλοί φάκελοι και αρχεία',
  'Python and Qt. The photos themselves are never edited: a corrected date is remembered in the archive, next to its history, so both go wherever the archive goes.':
    'Python και Qt. Τις ίδιες τις φωτογραφίες δεν τις πειράζει ποτέ: όποια ημερομηνία διορθώσεις τη θυμάται το αρχείο, μαζί με το ιστορικό του, οπότε πάνε κι οι δύο όπου πάει κι αυτό.',
  'The tests run on Windows and on Linux, and drive the real window the way a person would, on archives made to be thrown away. Releases are built by GitHub Actions and signed, and the app checks the signature before it updates itself.':
    'Τα tests τρέχουν και σε Windows και σε Linux, και δουλεύουν το αληθινό παράθυρο όπως θα το έκανε ένας άνθρωπος, πάνω σε αρχεία μιας χρήσης. Οι εκδόσεις χτίζονται από το GitHub Actions και υπογράφονται, και η εφαρμογή ελέγχει την υπογραφή πριν ενημερωθεί.',

  'A side project, free and open source: a desktop app for Windows and Linux that sorts photos into events, in a tidy archive. You see every new name before anything happens, nothing is overwritten, and a whole batch can be undone. At github.com/kitsorfan/Ordino.':
    'Ένα προσωπικό project, δωρεάν και ανοιχτού κώδικα: μια εφαρμογή για Windows και Linux που χωρίζει τις φωτογραφίες σε εκδηλώσεις και τις βάζει σε ένα τακτοποιημένο αρχείο. Βλέπεις κάθε νέο όνομα πριν γίνει οτιδήποτε, δεν γράφει πάνω σε τίποτα, και αναιρεί ολόκληρη παρτίδα αλλαγών. Στο github.com/kitsorfan/Ordino.',

  /* ------------------------------ OXI 1940 ---------------------------- */
  /* As the quiz itself calls itself in Greek. */
  'OXI 1940': 'ΟΧΙ 1940',
  'OXI 1940 on four phones: the home screen with the 1940 broadcast on air, a photo question, a map question in Greek and the gold medal':
    'Το ΟΧΙ 1940 σε τέσσερα κινητά: η αρχική οθόνη με το ραδιόφωνο του 1940 να παίζει, μια ερώτηση με φωτογραφία, μια ερώτηση στον χάρτη στα ελληνικά και το χρυσό μετάλλιο',
  'On screen: Ioannis Metaxas in 1937, from the Archaeological Society at Athens, public domain, and the relief map of Greece by Lencer and Uwe Dedering, CC BY-SA 3.0.':
    'Στην οθόνη: ο Ιωάννης Μεταξάς το 1937, από την εν Αθήναις Αρχαιολογική Εταιρεία, κοινό κτήμα, και ο ανάγλυφος χάρτης της Ελλάδας των Lencer και Uwe Dedering, CC BY-SA 3.0.',
  'Play the quiz': 'Παίξε το κουίζ',
  'Play it in Greek': 'Παίξε το στα ελληνικά',

  'A history quiz for Ochi Day, in English and Greek. On 28 October 1940 Greece answered Mussolini’s ultimatum with one word, «ΟΧΙ», and the quiz follows what came of it: the winter war in the mountains of Epirus and Albania, the German invasion, the Battle of Crete, the occupation, the Resistance and the liberation.':
    'Ένα κουίζ ιστορίας για την επέτειο του «ΟΧΙ», στα ελληνικά και στα αγγλικά. Στις 28 Οκτωβρίου 1940 η Ελλάδα απάντησε στο τελεσίγραφο του Μουσολίνι με μία λέξη, «ΟΧΙ», και το κουίζ σε πάει σε όλα όσα ακολούθησαν: τον πόλεμο στα χιονισμένα βουνά της Ηπείρου και της Αλβανίας, τη γερμανική εισβολή, τη Μάχη της Κρήτης, την Κατοχή, την Αντίσταση και την Απελευθέρωση.',
  'It is made for phones first and works on any screen. There is no account to make, and your best scores stay on your device.':
    'Είναι φτιαγμένο πρώτα απ’ όλα για το κινητό, αλλά παίζει σε κάθε οθόνη. Δεν χρειάζεσαι λογαριασμό, και τα καλύτερα σκορ σου μένουν στη συσκευή σου.',

  'A hundred questions in five chapters of twenty, in order from Corfu in 1923 to the liberation, and a Grand Challenge that draws twenty at random from all of them.':
    'Εκατό ερωτήσεις σε πέντε κεφάλαια των είκοσι, με τη σειρά, από το επεισόδιο της Κέρκυρας το 1923 ως την Απελευθέρωση, και η Μεγάλη Πρόκληση, με είκοσι τυχαίες ερωτήσεις απ’ όλα τα κεφάλαια.',
  'Real photos and maps, and the story behind every answer. On the map questions you tap the relief map of Greece and it tells you how many kilometres you were off.':
    'Αληθινές φωτογραφίες και χάρτες, και η ιστορία πίσω από κάθε απάντηση. Στις ερωτήσεις με χάρτη πατάς πάνω στον ανάγλυφο χάρτη της Ελλάδας και σου λέει πόσα χιλιόμετρα έπεσες έξω.',
  'Four helps, once each a game: 50:50, Ask the company, Second chance, and a Telegram from HQ with a clue written for every one of the hundred questions.':
    'Τέσσερις βοήθειες, μία φορά η καθεμία σε κάθε παιχνίδι: 50:50, Ρώτα τον λόχο, Δεύτερη ευκαιρία, και Τηλεγράφημα από το Στρατηγείο, με μια υπόδειξη γραμμένη ειδικά για καθεμία από τις εκατό ερωτήσεις.',
  'A wireless set in the top bar that plays the archive recording of the General Headquarters’ first communiqué of 28 October 1940, each sentence on a ticker as it is read, and real bugle calls to open a game and greet a medal.':
    'Ένα ραδιόφωνο στην πάνω μπάρα παίζει την ηχογράφηση από το αρχείο με το πρώτο ανακοινωθέν του Γενικού Στρατηγείου στις 28 Οκτωβρίου 1940, και κάθε φράση κυλάει στην οθόνη την ώρα που διαβάζεται. Αληθινά σαλπίσματα ανοίγουν κάθε παιχνίδι και υποδέχονται κάθε μετάλλιο.',
  'Medals for 18, 19 and 20 out of 20, and a certificate of honour drawn in the browser, in the language you played in, to download and share.':
    'Μετάλλια για 18, 19 και 20 στα 20, και ένα δίπλωμα τιμής που φτιάχνεται μέσα στον browser, στη γλώσσα που έπαιξες, για να το κατεβάσεις και να το μοιραστείς.',
  'English and Greek all the way through, switchable at any moment. It picks Greek for you when your browser speaks Greek or your clock is set to Greece or Cyprus.':
    'Ελληνικά και αγγλικά από την αρχή ως το τέλος, κι αλλάζεις γλώσσα όποτε θέλεις. Αν ο browser σου μιλάει ελληνικά ή το ρολόι σου είναι ρυθμισμένο σε ώρα Ελλάδας ή Κύπρου, ξεκινά μόνο του στα ελληνικά.',

  Questions: 'Ερωτήσεις',
  '100, in five chapters': '100, σε πέντε κεφάλαια',
  'Photos and maps': 'Φωτογραφίες και χάρτες',
  '52, from Wikimedia Commons': '52, από το Wikimedia Commons',
  'English · Ελληνικά': 'Αγγλικά · Ελληνικά',
  'React, TypeScript and Vite, with no backend and no tracking. Your progress stays in the browser, the certificate is drawn on a canvas, and every sound but the radio and the two bugle calls is synthesised on the spot.':
    'React, TypeScript και Vite, χωρίς backend και χωρίς καμία παρακολούθηση. Η πρόοδός σου μένει στον browser, το δίπλωμα ζωγραφίζεται σε canvas, και όλοι οι ήχοι, εκτός από το ραδιόφωνο και τα δύο σαλπίσματα, φτιάχνονται εκείνη τη στιγμή μέσα στον browser.',
  'The questions are plain data, each with its English and Greek side by side. The tests check that every chapter has twenty, that every line is there in both languages, that every map target falls on the map, and that every picture is used and credited.':
    'Οι ερωτήσεις είναι απλά δεδομένα, με τα αγγλικά και τα ελληνικά δίπλα δίπλα. Τα tests ελέγχουν ότι κάθε κεφάλαιο έχει είκοσι, ότι κάθε κείμενο υπάρχει και στις δύο γλώσσες, ότι κάθε στόχος πέφτει μέσα στον χάρτη, και ότι κάθε εικόνα χρησιμοποιείται και αναφέρει τον δημιουργό της.',

  Sources: 'Πηγές',
  'The questions keep to well-documented facts, and where a story is uncertain, such as the line attributed to Churchill, the question says so.':
    'Οι ερωτήσεις μένουν σε καλά τεκμηριωμένα γεγονότα, κι όπου μια ιστορία δεν είναι σίγουρη, όπως η φράση που αποδίδεται στον Τσόρτσιλ, η ερώτηση το λέει ξεκάθαρα.',
  'Every photo and map comes from Wikimedia Commons, in the public domain or under a free licence, and the game’s About page names the author and the licence of each one.':
    'Όλες οι φωτογραφίες και οι χάρτες είναι από το Wikimedia Commons, κοινό κτήμα ή με ελεύθερη άδεια, και η σελίδα «Σχετικά και πηγές» του παιχνιδιού γράφει τον δημιουργό και την άδεια για τον καθένα.',

  'A side project, free and open source: a history quiz for Ochi Day, in English and Greek. A hundred questions on 1940–1945 with real photos and maps, four helps, and a medal and a certificate for 18 out of 20 or better. Live at kitsorfan.github.io/oxi-1940.':
    'Ένα προσωπικό project, δωρεάν και ανοιχτού κώδικα: ένα κουίζ ιστορίας για την επέτειο του «ΟΧΙ», στα ελληνικά και στα αγγλικά. Εκατό ερωτήσεις για το 1940–1945 με αληθινές φωτογραφίες και χάρτες, τέσσερις βοήθειες, και μετάλλιο και δίπλωμα για 18 στα 20 και πάνω. Online στο kitsorfan.github.io/oxi-1940.',

  /* --------------------- Orfanopoulos Dental Clinic ------------------- */
  /* As the clinic calls itself on its Greek pages. */
  'Orfanopoulos Dental Clinic': 'Οδοντιατρείο Ορφανόπουλου',
  'The clinic’s home page in Greek: dental care in Emporio, Santorini, with the call button and a photo of the treatment room':
    'Η αρχική σελίδα του οδοντιατρείου στα ελληνικά: οδοντιατρική φροντίδα στο Εμπορείο Σαντορίνης, με το κουμπί κλήσης και μια φωτογραφία από τον χώρο θεραπείας',
  'On screen: the clinic’s own photo of its treatment room.':
    'Στην οθόνη: ο χώρος θεραπείας, σε φωτογραφία του ίδιου του οδοντιατρείου.',
  'Visit the site': 'Επισκέψου το site',
  'See it in Greek': 'Δες το στα ελληνικά',

  'The website of a dental practice on the provincial road in Emporio, Santorini: dentist Alexios Orfanopoulos, working with orthodontist Maria Syrigou. It is live at emporio-dentist-ortho.gr, in Greek and English, for the people who live on the island and the ones visiting it.':
    'Το site ενός οδοντιατρείου στην Επαρχιακή Οδό του Εμπορείου, στη Σαντορίνη: του οδοντιάτρου Αλέξιου Ορφανόπουλου, που συνεργάζεται με την ορθοδοντικό Μαρία Συρίγου. Είναι online στο emporio-dentist-ortho.gr, στα ελληνικά και στα αγγλικά, για όσους ζουν στο νησί και για όσους το επισκέπτονται.',
  'Most patients find it on a phone, so it is made for one. The number is a tap away on every page and the map gives directions to the door. There is no form and no online booking, at the clinic’s request: patients call.':
    'Οι περισσότεροι ασθενείς το βρίσκουν από το κινητό τους, γι’ αυτό είναι φτιαγμένο πρώτα απ’ όλα για κινητό. Σε κάθε σελίδα το τηλέφωνο είναι ένα πάτημα μακριά, και ο χάρτης σε πηγαίνει ως την πόρτα. Φόρμα επικοινωνίας και online ραντεβού δεν υπάρχουν, όπως ζήτησε το ιατρείο: οι ασθενείς απλώς τηλεφωνούν.',

  'Four pages: the practice and its services, the dentist, the orthodontist, and how to reach them, with phones, emails and a map.':
    'Τέσσερις σελίδες: το ιατρείο και οι υπηρεσίες του, ο οδοντίατρος, η ορθοδοντικός, και πώς θα τους βρεις, με τηλέφωνα, email και χάρτη.',
  'Greek and English, each at its own address, Greek at the root and English under /en. The flag in the header goes to the same page in the other language.':
    'Ελληνικά και αγγλικά, η κάθε γλώσσα στη δική της διεύθυνση: τα ελληνικά στη ρίζα του site και τα αγγλικά κάτω από το /en. Η σημαία στο πάνω μέρος σε πηγαίνει στην ίδια σελίδα, στην άλλη γλώσσα.',
  'Tap-to-call on every page, and on a phone a call button that floats over the page.':
    'Κλήση με ένα πάτημα από κάθε σελίδα, και στο κινητό ένα κουμπί κλήσης που μένει πάντα πάνω από τη σελίδα.',
  'A light and a dark theme that follow the device’s own setting, and a button to pick one, which the site remembers.':
    'Φωτεινό και σκοτεινό θέμα, ανάλογα με τη ρύθμιση της συσκευής, κι ένα κουμπί για να διαλέξεις όποιο θέλεις· το site θυμάται την επιλογή σου.',
  'Photos of the practice that open full screen and page through with the arrows, the arrow keys or a swipe.':
    'Φωτογραφίες του ιατρείου που ανοίγουν σε πλήρη οθόνη, και τις ξεφυλλίζεις με τα βελάκια, με τα βέλη του πληκτρολογίου ή σέρνοντας το δάχτυλο.',

  'Made to be found': 'Φτιαγμένο για να το βρίσκουν',
  'Every page is prerendered to plain HTML at build time, so search engines and link previews read it without running any JavaScript, and React takes over in the browser.':
    'Κάθε σελίδα βγαίνει έτοιμη σε απλό HTML την ώρα του build, οπότε οι μηχανές αναζήτησης και οι προεπισκοπήσεις συνδέσμων τη διαβάζουν χωρίς να τρέξουν καθόλου JavaScript, και μέσα στον browser αναλαμβάνει μετά το React.',
  'Each page in each language has its own title, description, canonical link and link-preview tags, with hreflang links between the two languages, and the build writes the sitemap.':
    'Κάθε σελίδα, σε κάθε γλώσσα, έχει δικό της τίτλο, περιγραφή, canonical link και tags για την προεπισκόπηση συνδέσμων, με συνδέσμους hreflang ανάμεσα στις δύο γλώσσες, και το build γράφει μόνο του το sitemap.',
  'Tests keep every title to 60 characters and every description to 160, so search results show them whole.':
    'Τα tests κρατούν κάθε τίτλο ως 60 χαρακτήρες και κάθε περιγραφή ως 160, ώστε τα αποτελέσματα αναζήτησης να τα δείχνουν ολόκληρα.',
  'An address that does not exist gets a real 404 page, kept out of search results.':
    'Μια διεύθυνση που δεν υπάρχει παίρνει κανονική σελίδα 404, που μένει έξω από τα αποτελέσματα αναζήτησης.',

  '4, each in Greek and English': '4, η καθεμία στα ελληνικά και στα αγγλικά',
  Hosting: 'Φιλοξενία',
  'Static, on Cloudflare': 'Στατική, στο Cloudflare',
  'Running cost': 'Κόστος λειτουργίας',
  'The domain, and nothing else': 'Μόνο το domain',
  'React, TypeScript and Vite. The build also makes a server bundle of the same app, and a small script renders every page to HTML with it, so what a crawler reads and what a visitor sees come from the same code.':
    'React, TypeScript και Vite. Το build φτιάχνει και μια έκδοση της ίδιας εφαρμογής για server, κι ένα μικρό script βγάζει με αυτήν κάθε σελίδα σε HTML. Έτσι, ό,τι διαβάζει ένας crawler κι ό,τι βλέπει ένας επισκέπτης βγαίνουν από τον ίδιο κώδικα.',
  'Every text lives in one file in both languages, and a test fails if the Greek and the English ever stop matching, so an edit cannot leave a page half translated.':
    'Όλα τα κείμενα, και στις δύο γλώσσες, βρίσκονται σε ένα αρχείο, κι ένα test αποτυγχάνει μόλις τα ελληνικά και τα αγγλικά πάψουν να ταιριάζουν. Έτσι καμία αλλαγή δεν αφήνει μια σελίδα μισομεταφρασμένη.',
  'A Content Security Policy lets in only the site’s own scripts, styles and images, the response headers stop other sites from framing it, and the map is sandboxed so it cannot take the page away. Every push to main and every pull request goes through the formatting, lint, type and unit checks in GitHub Actions, and the site deploys only once they pass.':
    'Ένα Content Security Policy αφήνει να φορτώσουν μόνο τα scripts, τα styles και οι εικόνες του ίδιου του site, τα headers της απόκρισης δεν αφήνουν άλλα sites να το βάλουν μέσα σε frame, και ο χάρτης τρέχει σε sandbox, για να μην μπορεί να πάρει τη σελίδα αλλού. Κάθε push στο main και κάθε pull request περνάει από ελέγχους μορφοποίησης, lint, τύπων και unit tests στο GitHub Actions, και το site ανεβαίνει μόνο όταν περάσουν όλοι.',

  'A side project: the website of a dental practice in Emporio, Santorini, in Greek and English. Prerendered for search engines, a tap to call from every page, a light and a dark theme, and free to host. Live at emporio-dentist-ortho.gr.':
    'Ένα προσωπικό project: το site ενός οδοντιατρείου στο Εμπορείο της Σαντορίνης, στα ελληνικά και στα αγγλικά. Έτοιμες σελίδες HTML για τις μηχανές αναζήτησης, κλήση με ένα πάτημα από κάθε σελίδα, φωτεινό και σκοτεινό θέμα, και φιλοξενία χωρίς κόστος. Online στο emporio-dentist-ortho.gr.',

  /* ------------------------------ Ram Altman -------------------------- */
  'Ram Altman’s title screen: Dario, Elon, Gemini and the Chinese Labs line up as the rivals, with Sam and Jensen on the desert below and a button to start':
    'Η αρχική οθόνη του Ram Altman: ο Dario, ο Elon, το Gemini και τα Chinese Labs στη σειρά ως αντίπαλοι, με τον Sam και τον Jensen στην έρημο από κάτω και ένα κουμπί για να ξεκινήσεις',
  'Play the game': 'Παίξε το παιχνίδι',

  'A parody arcade game about the race for AI hardware. You play Sam, hoarding RAM before the AI bubble bursts, while Dario, Elon, Gemini and the Chinese Labs go after the same supply. The desert is dark, you run hot, and water and energy are hard to find.':
    'Ένα arcade παιχνίδι-παρωδία για την κούρσα του AI και τη μάχη για hardware. Είσαι ο Sam και μαζεύεις όση RAM προλαβαίνεις πριν σκάσει η φούσκα του AI, ενώ ο Dario, ο Elon, το Gemini και τα Chinese Labs κυνηγάνε τα ίδια αποθέματα. Η έρημος είναι σκοτεινή, ζεσταίνεσαι συνέχεια, και νερό κι ενέργεια δύσκολα βρίσκεις.',
  'It plays in the browser with a keyboard, or on a phone or a tablet held sideways: a stick under the left thumb, and the buttons fanned out under the right.':
    'Παίζεται στον browser με πληκτρολόγιο, ή σε κινητό και tablet γυρισμένο οριζόντια: ένα joystick κάτω από τον αριστερό αντίχειρα και τα κουμπιά απλωμένα γύρω από τον δεξί.',

  'Every series has a RAM target to hit before the bubble pops. Chain the pickups for a combo of up to ×8, and grab GPUs for 1,000 points each, though they make you run hotter.':
    'Κάθε γύρος χρηματοδότησης έχει έναν στόχο σε RAM, που πρέπει να τον πιάσεις πριν σκάσει η φούσκα. Μάζευε το ένα μετά το άλλο για combo ως ×8, κι άρπαζε GPU για 1.000 πόντους την καθεμία, μόνο που σε ζεσταίνουν ακόμα περισσότερο.',
  'Heat climbs all the time and only water cools you down, and every oasis shrinks as you use it and turns up somewhere else. Energy drains too, and with it how far you can see.':
    'Η θερμοκρασία σου ανεβαίνει συνέχεια και μόνο το νερό σε δροσίζει, ενώ κάθε όαση μικραίνει όσο τη χρησιμοποιείς και ξεπροβάλλει κάπου αλλού. Πέφτει και η ενέργεια, και μαζί της το πόσο μακριά βλέπεις.',
  'Every trick has a price. A shove stuns a rival and knocks their RAM loose, but costs energy and bad press and sends them after you. A hype tweet stops every rival nearby to read it, and inflates the bubble.':
    'Κάθε κόλπο έχει το τίμημά του. Ένα σπρώξιμο ζαλίζει τον αντίπαλο και του ρίχνει RAM, αλλά σου κοστίζει ενέργεια και κακή δημοσιότητα, και τον βάζει να σε κυνηγάει. Ένα tweet για hype κάνει όσους αντιπάλους είναι κοντά να σταματήσουν να το διαβάσουν, αλλά φουσκώνει κι άλλο τη φούσκα.',
  'Four rivals, each with a strategy of its own: Dario steers clear of you and stops for safety evals, Elon winds up and dashes to steal, Gemini pulls pickups towards him and teleports, and the Chinese Labs guess where you are heading and get there first.':
    'Τέσσερις αντίπαλοι, ο καθένας με τη δική του στρατηγική: ο Dario σε αποφεύγει και σταματάει για ελέγχους ασφαλείας, ο Elon παίρνει φόρα και ορμάει να σου κλέψει, το Gemini τραβάει ό,τι βρει κοντά του και κάνει τηλεμεταφορά, και τα Chinese Labs μαντεύουν πού πας και φτάνουν εκεί πρώτα.',
  'Jensen drops by with a keynote that throws free GPUs around, or with a loan to buy his chips with. Take it and the GPUs are yours, and the bubble jumps.':
    'Ο Jensen περνάει πότε με ένα keynote όπου μοιράζει δωρεάν GPU δεξιά κι αριστερά, πότε με ένα δάνειο για να αγοράσεις τα δικά του chips. Αν το δεχτείς, οι GPU είναι δικές σου, αλλά η φούσκα φουσκώνει απότομα.',
  'Breaking news every half a minute changes the rules for a while: a data-centre fire sale, a DeepSeek moment, a heatwave, Elon suing, an AI safety summit, an alleged spy, and Jensen stepping down.':
    'Κάθε μισό λεπτό ένα έκτακτο δελτίο αλλάζει για λίγο τους κανόνες: ξεπούλημα σε ένα data center, μια «στιγμή DeepSeek», καύσωνας, ο Elon που σε μηνύει, μια σύνοδος για την ασφάλεια του AI, ένας υποτιθέμενος κατάσκοπος, κι ο Jensen που παραιτείται.',

  'Plays on': 'Παίζεται',
  'Keyboard, phone or tablet': 'Με πληκτρολόγιο, σε κινητό ή σε tablet',
  'All made in the browser': 'Φτιάχνεται όλος μέσα στον browser',
  'One, the pixel font': 'Μία, η pixel γραμματοσειρά',
  'TypeScript on a canvas, with no game engine and no framework. Every number the rules run on sits in one tuning file, and the sound effects and the soundtrack are synthesised on the spot with Web Audio.':
    'TypeScript πάνω σε canvas, χωρίς game engine και χωρίς framework. Όλα τα νούμερα των κανόνων βρίσκονται σε ένα αρχείο ρυθμίσεων, και τα ηχητικά εφέ και η μουσική φτιάχνονται επιτόπου με το Web Audio.',
  'Unit tests cover the rules, from every rival’s strategy to Jensen’s visits and the breaking news. End-to-end tests play it in a real browser, on a keyboard and on an emulated phone held sideways, two thumbs on the glass.':
    'Τα unit tests καλύπτουν τους κανόνες, από τη στρατηγική κάθε αντιπάλου ως τις επισκέψεις του Jensen και τα έκτακτα δελτία. Τα end-to-end tests το παίζουν σε αληθινό browser, με πληκτρολόγιο αλλά και σε προσομοιωμένο κινητό γυρισμένο οριζόντια, με δύο αντίχειρες στην οθόνη.',
  'Everything, the font included, comes from the game’s own address, under a strict Content Security Policy. No analytics, no cookies, and the only thing it keeps is your high score, in your own browser.':
    'Τα πάντα, ακόμα και η γραμματοσειρά, έρχονται από τη διεύθυνση του ίδιου του παιχνιδιού, με αυστηρό Content Security Policy. Ούτε analytics ούτε cookies, και το μόνο που κρατάει είναι το καλύτερο σκορ σου, στον δικό σου browser.',

  'A work of parody. It is not affiliated with, endorsed by or sponsored by any company or person it depicts.':
    'Πρόκειται για παρωδία. Δεν συνδέεται με καμία εταιρεία και κανένα πρόσωπο απ’ όσα εμφανίζει, ούτε έχει την έγκριση ή τη χορηγία τους.',

  'A side project, free and open source: a parody arcade game about the race for AI hardware. Hoard RAM before the AI bubble bursts, against four rivals with strategies of their own and breaking news that changes the rules. On a keyboard or a phone. Live at kitsorfan.github.io/RamAltman.':
    'Ένα προσωπικό project, δωρεάν και ανοιχτού κώδικα: ένα arcade παιχνίδι-παρωδία για την κούρσα του AI και τη μάχη για hardware. Μάζεψε RAM πριν σκάσει η φούσκα του AI, απέναντι σε τέσσερις αντιπάλους με τη δική τους στρατηγική ο καθένας και σε έκτακτα δελτία που αλλάζουν τους κανόνες. Με πληκτρολόγιο ή στο κινητό. Online στο kitsorfan.github.io/RamAltman.',

  /* ------------------------ Accelerating Education -------------------- */
  'The momentum lesson part way through a run: the empty truck A has stopped at 22.5 m while the loaded truck B is still rolling, with the sliders for mass, speed and friction beside the road':
    'Το μάθημα για την ορμή στη μέση ενός πειράματος: το άδειο φορτηγό Α έχει σταματήσει στα 22,5 m, ενώ το φορτωμένο Β κυλάει ακόμα, με τα ρυθμιστικά για μάζα, ταχύτητα και τριβή δίπλα στον δρόμο',
  'Open the lesson': 'Άνοιξε το μάθημα',

  'Interactive physics lessons by Dr. Kontokostas George, in English and Greek, made to be shown in class. The teacher explains, and the page shows the experiment, the numbers and the formulas. They run in the browser, with nothing to install.':
    'Διαδραστικά μαθήματα φυσικής του Dr. Kontokostas George, στα ελληνικά και στα αγγλικά, φτιαγμένα για να τα δείχνεις μέσα στην τάξη. Ο καθηγητής εξηγεί, και η σελίδα δείχνει το πείραμα, τα νούμερα και τους τύπους. Τρέχουν στον browser, χωρίς να χρειάζεται να εγκαταστήσεις τίποτα.',
  'The first lesson is momentum. Two trucks drive side by side at the same speed, one empty and one loaded. Which one is harder to stop?':
    'Το πρώτο μάθημα είναι η ορμή. Δύο φορτηγά τρέχουν δίπλα δίπλα με την ίδια ταχύτητα, το ένα άδειο και το άλλο φορτωμένο. Ποιο από τα δύο σταματάει πιο δύσκολα;',

  'Four steps, a click apart and each with a link of its own: the simulation, the graph, the calculations and a challenge.':
    'Τέσσερα βήματα, ένα κλικ το ένα από το άλλο, και το καθένα με τον δικό του σύνδεσμο: η προσομοίωση, το διάγραμμα, οι υπολογισμοί και μια πρόκληση.',
  'Sliders for each truck’s mass and speed and for the friction on both. The crates pile up with the cargo, and each truck’s momentum arrow is drawn to scale.':
    'Ρυθμιστικά για τη μάζα και την ταχύτητα κάθε φορτηγού, και για την τριβή που δέχονται και τα δύο. Τα κιβώτια στοιβάζονται όσο μεγαλώνει το φορτίο, και το βέλος της ορμής κάθε φορτηγού σχεδιάζεται υπό κλίμακα.',
  'The p–t graph and a table of how each run went, with the comparison written as formulas: five times the momentum, five times the time, five times the distance.':
    'Το διάγραμμα p–t κι ένας πίνακας με το πώς πήγε κάθε πείραμα, με τη σύγκριση γραμμένη σε τύπους: πενταπλάσια ορμή, πενταπλάσιος χρόνος, πενταπλάσια απόσταση.',
  'The calculations, p = m·v and F·Δt = Δp, worked through with the numbers from the run.':
    'Οι υπολογισμοί, p = m·υ και F·Δt = Δp, λυμένοι με τα νούμερα του πειράματος.',
  'A challenge on a road where friction is μ·m·g. Four questions, each with its trap: which truck needs more distance to stop, which needs more time, which has more momentum, and which feels more friction. Answer first, then run it to check, and every new problem deals new trucks.':
    'Μια πρόκληση σε δρόμο όπου η τριβή είναι T = μ·m·g. Τέσσερις ερωτήσεις, η καθεμία με την παγίδα της: ποιο φορτηγό θέλει μεγαλύτερη απόσταση για να σταματήσει, ποιο περισσότερο χρόνο, ποιο έχει μεγαλύτερη ορμή και ποιο δέχεται μεγαλύτερη τριβή. Πρώτα απαντάς και μετά τρέχεις το πείραμα για να δεις αν το βρήκες, και κάθε νέο πρόβλημα φέρνει καινούργια φορτηγά.',
  'English and Greek, a light and a dark theme, and Space, R, F and N on the keyboard. The Greek follows the school textbook: υ for velocity, T for friction, and decimal commas.':
    'Ελληνικά και αγγλικά, φωτεινό και σκοτεινό θέμα, και τα πλήκτρα Space, R, F και N για όσους δουλεύουν με πληκτρολόγιο. Τα ελληνικά ακολουθούν το σχολικό βιβλίο: υ για την ταχύτητα, T για την τριβή, και κόμμα για υποδιαστολή.',

  'Why the same force': 'Γιατί η ίδια δύναμη',
  'If friction were μ·m·g, the heavier truck would feel a proportionally bigger force, and both trucks would stop at the same spot. That would hide the very difference the lesson is about, so the experiment brakes both trucks with the same force, and μ·m·g becomes the challenge.':
    'Αν η τριβή ήταν μ·m·g, το βαρύτερο φορτηγό θα δεχόταν αναλογικά μεγαλύτερη δύναμη και τα δύο θα σταματούσαν στο ίδιο σημείο. Έτσι θα κρυβόταν ακριβώς η διαφορά που θέλει να δείξει το μάθημα. Γι’ αυτό το πείραμα φρενάρει και τα δύο φορτηγά με την ίδια δύναμη, και το μ·m·g γίνεται η πρόκληση.',

  Lessons: 'Μαθήματα',
  'One so far, momentum': 'Ένα μέχρι στιγμής, η ορμή',
  Screens: 'Οθόνες',
  'Laptop, large screen, phone': 'Laptop, μεγάλη οθόνη, κινητό',
  'TypeScript and Vite, with no framework. The trucks’ motion is worked out exactly rather than step by step, so they stop on screen exactly where the formulas say, and the road, the trucks and the graph are drawn on a canvas.':
    'TypeScript και Vite, χωρίς framework. Η κίνηση των φορτηγών υπολογίζεται ακριβώς και όχι βήμα βήμα, οπότε στην οθόνη σταματούν εκεί ακριβώς που λένε οι τύποι. Ο δρόμος, τα φορτηγά και το διάγραμμα ζωγραφίζονται σε canvas.',
  'Unit tests check the physics and the answer to every challenge question, and keep the English and the Greek in step. End-to-end tests use it in a real browser, and check that the simulation and the challenge fit a 15.6-inch laptop without scrolling and that every step fits a phone.':
    'Τα unit tests ελέγχουν τη φυσική και την απάντηση σε κάθε ερώτηση της πρόκλησης, και κρατούν τα ελληνικά και τα αγγλικά πάντα συγχρονισμένα. Τα end-to-end tests το δουλεύουν σε αληθινό browser και ελέγχουν ότι η προσομοίωση και η πρόκληση χωράνε σε laptop 15,6 ιντσών χωρίς scroll, κι ότι κάθε βήμα χωράει σε κινητό.',
  'No analytics, cookies, CDNs or web fonts, under a strict Content Security Policy. All it keeps is your choice of language and theme.':
    'Ούτε analytics, ούτε cookies, ούτε CDN ή web fonts, και αυστηρό Content Security Policy. Το μόνο που θυμάται είναι τη γλώσσα και το θέμα που διάλεξες.',

  'A side project: interactive physics lessons by Dr. Kontokostas George, in English and Greek. The first is momentum: two trucks, one empty and one loaded, with a graph, the calculations, and a challenge of four questions, each with its trap. Live at kitsorfan.github.io/AcceleratingEducation.':
    'Ένα προσωπικό project: διαδραστικά μαθήματα φυσικής του Dr. Kontokostas George, στα ελληνικά και στα αγγλικά. Το πρώτο είναι η ορμή: δύο φορτηγά, το ένα άδειο και το άλλο φορτωμένο, με διάγραμμα, υπολογισμούς και μια πρόκληση με τέσσερις ερωτήσεις, την καθεμία με την παγίδα της. Online στο kitsorfan.github.io/AcceleratingEducation.',
}
