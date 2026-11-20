# Portfolio

Static site with my cybersecurity and development portfolio. It shows who I am, two projects with their repositories, my computing certificate and a contact form. The page is in English by default, with an EN/ES switch in the top bar.

## Contents

- Introduction and "About me".
- Projects: [MontHunter](https://github.com/Mont105/mont-hunter), a malware analysis tool written in Python, and [CyberShield](https://github.com/Mont105/cybershield-django), a site built with Django.
- Certificates.
- Contact: the form opens the visitor's email client with the message already written.

## Technologies

- HTML5 with semantic tags.
- CSS3 with gradients, flexbox, grid, animations and a mobile-friendly layout through media queries.
- JavaScript for the language switch and the contact form (`script.js`).
- Google Fonts typefaces.

## Structure

- `index.html`: the page content, split into commented sections. Each translatable element keeps its Spanish text in a `data-es` attribute.
- `styles.css`: the styles, in the same order as the HTML.
- `script.js`: the EN/ES switch and the form submission by email.
- `images/`: the profile photo.

## How to run it

1. Download or clone the repository.
2. Open `index.html` in any browser.

No server needed. For the form to work, the visitor's computer must have an email app configured.

© 2026 Victor Muñoz
