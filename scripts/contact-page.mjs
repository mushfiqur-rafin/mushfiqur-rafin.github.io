import {e,ext,icon} from './templates.mjs';

export function contactBody(profile){
 return `<section class="contact-layout" aria-labelledby="contact-page-title">
 <div class="contact-intro">
  <p class="eyebrow">Contact</p>
  <h1 id="contact-page-title">Let’s start a<br><span class="muted-heading">conversation.</span></h1>
  <p class="contact-lead">Have a research question, a project in mind, or an idea to share? I’d be glad to hear from you.</p>
  <div class="contact-profile"><img src="assets/profile-360.webp" width="76" height="76" alt="Mushfiqur Rahman Rafin"><div><strong>${e(profile.name)}</strong><p>Ph.D. Researcher · UMKC</p></div></div>
  <p class="contact-interests">Healthcare AI, computer vision,<br>sustainability, and intelligent systems.</p>
  <div class="contact-direct"><h2>Prefer a direct conversation?</h2><a href="mailto:${e(profile.email)}">${icon('mail')}${e(profile.email)}</a><nav aria-label="Contact profiles">${ext(profile.linkedin,'LinkedIn')}${ext(profile.github,'GitHub')}</nav></div>
  <p class="contact-location">${e(profile.location)}</p>
 </div>
 <div class="contact-form-area">
  <section class="message-confirmation" id="message-status" role="status" tabindex="-1" hidden>
   <span class="confirmation-icon">${icon('check')}</span><h2>Thank you for reaching out.</h2><p>Your form has been submitted. I’ll reply using the contact details you provided.</p><a class="button button-secondary" href="contact.html">Send another message</a>
  </section>
  <div class="contact-form-card" data-contact-card>
   <h2>Send a message</h2><p class="form-intro">Tell me a little about yourself and what you have in mind.</p>
   <form id="contact-form" action="https://formsubmit.co/${e(profile.messageEmail)}" method="POST" accept-charset="UTF-8" aria-describedby="contact-privacy">
    <input type="hidden" name="_subject" value="New portfolio message">
    <input type="hidden" name="_template" value="table">
    <input type="hidden" name="_next" value="${e(profile.url)}contact.html?submitted=1#message-status">
    <div class="form-honeypot" aria-hidden="true"><label for="contact-website">Leave this field empty</label><input type="text" id="contact-website" name="_honey" tabindex="-1" autocomplete="off"></div>
    <div class="contact-form-row">
     <div class="form-field"><label for="contact-name">Your name</label><input id="contact-name" name="name" type="text" autocomplete="name" maxlength="100" required></div>
     <div class="form-field"><label for="contact-email">Email address</label><input id="contact-email" name="email" type="email" autocomplete="email" maxlength="254" required><small>I’ll use this address to reply.</small></div>
    </div>
    <div class="form-field"><label for="contact-subject">Subject</label><input id="contact-subject" name="subject" type="text" maxlength="160" required></div>
    <div class="form-field"><label for="contact-details">Additional contact information <span>(optional)</span></label><input id="contact-details" name="contact_details" type="text" maxlength="250" aria-describedby="contact-details-hint"><small id="contact-details-hint">A LinkedIn profile or another way to reach you.</small></div>
    <div class="form-field"><label for="contact-message">Your message</label><textarea id="contact-message" name="message" rows="6" maxlength="5000" required></textarea></div>
    <p class="contact-privacy" id="contact-privacy">Your name, contact details, and message will be sent to me through ${ext('https://formsubmit.co/privacy.pdf','FormSubmit')}. All fields are required unless marked optional.</p>
    <button class="button button-primary contact-submit" type="submit">${icon('mail')}<span data-submit-label>Send message</span></button>
    <p class="form-security-note">A security check may appear before your message is submitted.</p>
   </form>
  </div>
 </div>
</section>`;
}
