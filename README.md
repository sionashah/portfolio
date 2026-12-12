# Siona Shah: portfolio

Plain HTML, CSS and JavaScript. No build step, no frameworks, no domain needed.

## Put it online (GitHub Pages, free)

Do the **privacy steps** below first, since they affect the username you pick.

1. Create a GitHub account if you don't have one. Your username decides the address, so choose one that does not contain your real name (for example `pixelorbit-design`).
2. Click **New repository**. Name it exactly `YOURUSERNAME.github.io`. Free accounts need it to be **Public**.
3. Upload everything in this folder: on the repo page click **Add file → Upload files**, drag in all files and folders (keep `css/`, `js/`, `case-studies/`), and click **Commit changes**.
4. Go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
5. Wait 1 to 2 minutes. Your site is at `https://YOURUSERNAME.github.io`.

To update later, edit or upload files in the repo and commit. The site refreshes in a minute or two.

## Privacy steps (keep the repo hard to find)

A public repo can be read by anyone who finds it, and GitHub search can find repos by username, profile name and file text. These steps make it much harder to stumble on. They can't make it invisible.

1. **Username without your name.** Don't use `siona`, `shah` or your initials plus surname.
2. **Blank profile name.** Settings → Public profile → leave **Name** empty. Leave bio, location, company and links empty too.
3. **Hide your email.** Settings → Emails → turn on **Keep my email addresses private** and **Block command line pushes that expose my email**.
4. **Profile picture:** use an avatar, not a photo of you.
5. **Repo description and topics:** leave both empty. (The repo page's gear icon, top right.)
6. **Upload through the website** (Add file → Upload files). Your commits will then show only your username. If you use the command line, run `git config user.name "yourusername"` and `git config user.email "YOURID+yourusername@users.noreply.github.com"` first (the exact noreply address is under Settings → Emails).
7. **Don't link the repo** from your resume, LinkedIn or anywhere else. Share only the website address.
8. **Keep private things out of the repo:** no phone number, home address, or personal documents. Anything you upload is public.

Your name will still appear in the page text, so a search for that exact text on GitHub could match. If that bothers you, host the folder somewhere that doesn't use a public repo (for example a drag-and-drop host like Netlify or Cloudflare Pages) and check their current free plan terms.

## See what still needs your input

Open any page with `?todo` at the end, for example `index.html?todo`. Yellow notes appear showing what to fill in. Visitors never see these.

## Fill-in checklist

- [ ] Replace `REPLACE_ME@example.com` with your email in every footer (search all files).
- [ ] Add a LinkedIn link and a resume PDF link.
- [ ] Swap each gray placeholder for a real image: replace the `<div class="ph">...</div>` with
  `<img src="assets/..." alt="describe the image" loading="lazy">` (use `../assets/...` inside `case-studies/`).
- [ ] Case studies: add your role, timeline, and 2 to 3 takeaways ("What I learned").
- [ ] Sustainable Shopping: add the 4 key usability insights and real participant quotes.
- [ ] Add the Jed's Builders case study (copy any file in `case-studies/` as a template).
- [ ] Hometown Heroes: add a clean final screenshot.
- [ ] Ice Bowl: choose one water-efficiency claim and say how you calculated it.
- [ ] Locat'em: add the infomercial link.

## Flapboard placeholders

The code-built flapboard is lost, so slots are reserved:

- `about.html` has a "Try this out yourself!" slot (see the HTML comment for the iframe to paste in).
- `playground.html` has a `[ FLAPBOARD #1: name TBD ]` tile. Duplicate that tile for each flapboard name.
- When you recover or rebuild the code, put it in `playground/flapboard/flapboard.html`.

## Images

Put images in an `assets/` folder, for example `assets/sustainable-shopping/hifi-1.png`. Keep each under about 500 KB (export as JPG or WebP at 1600 px wide) so the site loads fast.

## Colors

Defined at the top of `css/style.css`. Onyx `#0B0B0D`, Neon Pink `#F92672`, Soft Cyan `#9CFCFC`, Carrot Orange `#F1911F`, Yellow Green `#9BD22D`.
