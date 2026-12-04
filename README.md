# MUB Institute of Nursing & Allied Health Sciences website

A responsive static website built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — institute homepage
- `apply.html` — online admission application
- `style.css` — responsive visual design
- `script.js` — navigation, course selection and upload validation
- `assets/` — supplied MUB logos and admissions poster

## Important: connect the application form before publishing

The form is configured to send applications to `anasbughio07@gmail.com` through FormSubmit. It submits as a multipart form to preserve receipt uploads, then returns students to the application page with a confirmation message.

1. Run the local site through an HTTP development server (not by opening `apply.html` as a `file://` URL), or use the deployed Vercel site. Submit one test application with test information and a test receipt.
2. Check `anasbughio07@gmail.com` (including spam) for FormSubmit's activation email and confirm the form.
3. Submit another test application. The same FormSubmit recipient works from local and production; after changing the recipient, deploy the updated `apply.html` to Vercel before testing the live site.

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
