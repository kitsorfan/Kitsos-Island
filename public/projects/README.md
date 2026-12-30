# Side project screenshots

One picture per side project, shown on that project's screen in the Work
District lobby and at the top of its card. The card's picture opens the live
project.

| File                          | Project                    |
| ----------------------------- | -------------------------- |
| `dental-cbct-viewer.jpg`      | Dental CBCT Viewer         |
| `premo.jpg`                   | Premo                      |
| `argonauts-of-the-galaxy.jpg` | Argonauts of the Galaxy    |
| `ordino.jpg`                  | Ordino                     |
| `oxi-1940.jpg`                | OXI 1940                   |
| `emporio-dental.jpg`          | Orfanopoulos Dental Clinic |
| `ram-altman.jpg`              | Ram Altman                 |
| `accelerating-education.jpg`  | Accelerating Education     |

**16:9, at 1280 × 720.** The screen and the card are both drawn at that ratio,
so anything else is stretched on one and letterboxed on the other. 1280 wide is
sharp on a high-density screen at the card's full width; anything larger only
costs download and decode time. JPEG at around quality 85 keeps one near
120 KB.

A missing file is not an error: the screen draws the project's name on a dark
card instead, and the card simply goes without a picture. The tests check that
every project's file is here, so it does not go missing quietly.

If the screenshot shows somebody else's material, say whose in the project's
`credit`, and the card prints it under the picture. The Dental CBCT Viewer's is
an anonymised public scan under CC BY 4.0. Premo's is its own window at
1280 × 720 in the dark theme, over the example queue from its README. The
Argonauts' is the game's title screen, from its repository. Ordino's is its own
window in English, over example photos drawn for the picture. OXI 1940's is the quiz's own phone
screenshots, padded to 16:9 in their background colour; on them are a public
domain photo and a CC BY-SA 3.0 relief map from Wikimedia Commons. The dental
clinic's is its Greek home page at 1280 × 720 in the light theme, with the
clinic's own photo of its treatment room. Ram Altman's is its title screen at
1280 × 720, drawn by the game itself. Accelerating Education's is its momentum
lesson in English at 1280 × 720, part way through a run.
