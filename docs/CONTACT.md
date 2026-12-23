# Contact form

Public page: https://mushfiqur-rafin.github.io/contact.html

The page accepts a visitor's name, reply email, subject, message, and optional additional contact information. Form submissions are addressed to **rafin0830@gmail.com**, configured separately as `messageEmail` in `content/profile.json`. The displayed professional email and direct email links continue to use **mrafin@umkc.edu**. The Gmail address is used only for form delivery.

## Delivery and activation

GitHub Pages serves static files. The form uses a native HTTPS POST to [FormSubmit](https://formsubmit.co/), a free form-to-email relay. No account credentials or email API keys are embedded in the website.

FormSubmit requires inbox verification on first use:

1. Open the published Contact page and submit a short activation/test message using an email address you control.
2. Check **rafin0830@gmail.com**, including its spam folder, for FormSubmit's activation email. This recipient needs its own activation even if the previous recipient was activated.
3. Follow the activation link in that email.
4. Submit another test message and verify it arrives with the visitor's details. Reply to confirm the reply address works.

No live test message or activation email was requested by the coding agent. Recipient activation and end-to-end inbox delivery remain owner checks. FormSubmit's default security check is enabled; a hidden honeypot adds another spam filter.

## Behavior

- The native HTML form works without JavaScript and submits all named fields. The required email field provides the reply address.
- JavaScript adds the visitor's name and chosen topic to the email subject, rejects whitespace-only required text, and prefills the subject from project discussion links.
- The submit control shows a pending state during navigation and resets when the visitor returns with the browser Back button.
- FormSubmit redirects an accepted submission to `contact.html?submitted=1#message-status`. That page acknowledges submission; it does not independently verify inbox delivery.
- Direct email remains available on the Contact page and the print résumé.
- Submitted details are processed by FormSubmit. Its privacy policy is linked beside the submit button. No message drafts are stored in local storage or the repository.

## Verification

Source validation and DOM tests exercise the real generated form, required fields, endpoint, payload, subject-prefill behavior, confirmation state, links, and no-JavaScript fallback. Tests do not send network requests or messages. Browser layout and live inbox delivery require manual verification.

Service references: [setup](https://formsubmit.co/), [field options and reply address](https://formsubmit.co/documentation), [privacy](https://formsubmit.co/privacy.pdf).
