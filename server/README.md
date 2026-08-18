# Contact-form backend (self-hosted)

`contact.php` is the school's own mail endpoint for the site's contact form.
It runs on the existing **istitutomontini.it** Aruba hosting (the same server
that runs WordPress) and sends submissions through the school's own mail
system. No third-party service is involved.

> ⚠️ This folder is **not** part of the website build. GitHub Pages cannot run
> PHP — if this file were placed in `Public/` it would be published as plain
> source text. It lives here only so it is versioned; it must be uploaded to
> the school's PHP hosting to work.

## 1. Configure (edit the CONFIG block at the top of contact.php)

| Constant | What to set |
|---|---|
| `RECIPIENT` | where submissions arrive (default: fabrizio.fassini@istitutomontinilcll.com) |
| `FROM_ADDRESS` | a sender on **istitutomontini.it** (default `sito@…`, need not be a real mailbox) |
| `ALLOWED_ORIGINS` | keep `https://new.istitutomontini.it`; remove the localhost entries after testing |

## 2. Upload

Whoever has FTP/cPanel access to the istitutomontini.it hosting uploads the
single file `contact.php` to the web root (or any folder), giving a URL like:

    https://www.istitutomontini.it/contact.php

## 3. Test the endpoint directly

```bash
curl -s -X POST https://www.istitutomontini.it/contact.php \
  -H "Content-Type: application/json" \
  -H "Origin: https://new.istitutomontini.it" \
  -d '{"nome":"Test","email":"test@example.com","telefono":"000","messaggio":"Prova","spam":"5"}'
```

Expected: `{"success":true}` and the email arrives at RECIPIENT (check spam
the first time). `mail()` is normally enabled on Aruba PHP hosting; if the
response is `success:false` with the send error, contact Aruba support to
confirm `mail()`/sendmail is active for the account.

## 4. Switch the React form to it

In `src/components/ContattaciBlock.jsx` change:

```js
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${FORM_RECIPIENT}`
```

to:

```js
const FORM_ENDPOINT = 'https://www.istitutomontini.it/contact.php'
```

and add the anti-spam answer to the JSON payload so the server-side check
passes (the endpoint requires it):

```js
spam: formData.spam,
```

Build, verify, push. The endpoint also accepts the FormSubmit-shaped field
names, so no other payload changes are needed.

## What the endpoint enforces

- **CORS allowlist** — only the school's own origins may call it
- **POST only**, JSON or classic form-encoded
- **Server-side anti-spam** — the form's 3+2 answer is re-checked on the
  server (client-side checks alone can be bypassed) plus a `_honey` honeypot
- **Validation** — required fields, RFC email check, length caps
- **Rate limiting** — max 5 sends per IP per hour (file-based, no database)
- **Reply-To = visitor** — replying to the notification answers the sender
- **From on the school's own domain** — aligned with SPF, best deliverability
