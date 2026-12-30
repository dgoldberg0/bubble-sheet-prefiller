# Bubble Sheet Prefiller

**Open the tool:** https://dgoldberg0.github.io/bubble-sheet-prefiller/

Prints each student's name and CUNY ID, with the ID already bubbled in, on the Queens College Physics custom bubble sheets (Forms #23, #19, #21 and #20). Score the scanned sheets at the department's [Bubble Sheet Form Designer & Scorer](https://physics.qc.cuny.edu/bubblesheet/).

## Student data
Everything runs in your browser. Your class list is read on your computer, and the PDF is made on your computer and saved to your Downloads folder. Nothing is uploaded. The page enforces this with a Content Security Policy that blocks its network requests, so it cannot send data anywhere even by mistake. A small helper file (`sw.js`) keeps a copy of the two pages for use without Wi-Fi. It only downloads the pages themselves and never sees your data.

To use it without Wi-Fi, open the page once with internet first, in the same browser. Help shows when it is ready. You can also download `index.html` and open it from your computer.

## Use
1. Load a CUNYfirst class roster (.xlsx), an Excel or CSV list, or paste the list. Dropped and withdrawn students are left out.
2. Pick the form and type the class and date lines.
3. Print one test sheet with Shrink oversized pages (Adobe) or Fit to printable area (Chrome, Edge), never Actual size. Check all three black corner squares printed. Fill in a few answers, scan it, and check the ID and answers read correctly.
4. Print the class.

## Scanner (trial)
**Open the scanner:** https://dgoldberg0.github.io/bubble-sheet-prefiller/scan.html

Reads filled sheets from a scanned PDF or a phone camera, grades them against your key and makes the reports. Like the prefiller, it uploads nothing. Camera sheets are kept in your browser for up to seven days until you clear them. The camera is still being tested on real phones, so try it with made-up sheets first. Lay the sheet flat.

Questions: David Goldberg, david.goldberg@qc.cuny.edu
