# MUB Institute of Nursing & Allied Health Sciences website

A responsive static website built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — institute homepage
- `apply.html` — online admission application
- `style.css` — responsive visual design
- `script.js` — navigation, course selection and upload validation
- `assets/` — supplied MUB logos and admissions poster

## Important: connect the application form before publishing

The form is currently configured to send applications to `anasbughio@gmail.com`.

1. Deploy the website to Vercel.
2. FormSubmit will send an activation/confirmation email to `anasbughio@gmail.com`. Open it and confirm the form before testing submissions.
3. Submit a test application with a test receipt from the live website. The form uses FormSubmit's standard multipart endpoint, which supports file attachments, and returns applicants to the application page with a thank-you message.

FormSubmit documentation: https://formsubmit.co/documentation

The form uses `multipart/form-data` for file uploads. FormSubmit documents a 10 MB combined upload limit. The site validates this limit in the browser, but the service's own current limits and terms apply.

## Before going live: institute must provide/confirm
- Current admission/application fee.
- Account title, account holder and any other payment instructions for the supplied IBAN: `PK66MUCB1722036941008690`.
- Current admission dates and any additional required documents.
- Permission to publish the supplied logos and poster.

The supplied IBAN is shown on the homepage and application page. Students are asked to confirm the fee and any other payment details with the institute before paying.

## Hosting
This is a static website; no Node.js, database or server is required. Upload the project files to a static host. Keep `index.html`, `apply.html`, `style.css`, `script.js` and the `assets` folder in the same project structure.
