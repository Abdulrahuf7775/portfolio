# CV source

`cv.html` is the editable source of the public one-page CV (`public/cv.pdf`).

```bash
npm run cv:build   # prints cv.html to public/cv.pdf with headless Chrome
```

Rules for the public PDF: one A4 page, single column, selectable text, no referee names
or contacts, no phone number, no home address, no date of birth. If an edit pushes it
onto a second page, cut weaker material rather than shrinking the font.
