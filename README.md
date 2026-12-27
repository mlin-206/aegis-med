# Aegis Med Global

A static website for international patient coordination in India. It includes the home page, a medical specialty directory and an Ayurveda directory with programme lengths.

## Local review

Use Node.js 20 or newer. The build has no package dependencies.

```sh
npm run dev
```

Open [the local site](http://127.0.0.1:5173). Changes in `src/` and `public/` rebuild automatically. Refresh the browser to see them.

## Publishing

Run `npm run build` and publish the **contents** of `dist/` at the root of the HTTPS site. The host must serve directory index files for `/medical-specialties/` and `/ayurveda/`. Keep the client brief and inspiration files outside the host’s public directory. The supplied server is for local development only.

- Canonical, sharing and sitemap URLs use `https://aegismedglobal.com`. Set the domain in `src/content.js` before building if needed. Submit `/sitemap.xml` to search engines after deployment.
- The enquiry dialog prepares a WhatsApp message for **+91 86063 02648**. On Continue the visitor's selected topic and optional answers go to WhatsApp in the link. Sending to Aegis is a separate action in WhatsApp. The site has no submission database, file uploads, analytics or tracking cookies. Confirm the receiving account and review the privacy wording with the client before launch.
- The email setting in `src/content.js` is intentionally blank. Enter a verified address there to show a footer email link. Rebuild after editing.
- The client DOCX supplied the service descriptions, programme lengths, founder details and medical disclaimer. Have Aegis confirm current availability and review the added planning FAQs before publication. Photos are illustrative. No person pictured is identified as Aegis staff, a named practitioner or a patient of Aegis.

## Design and content

The Munnar sunrise was selected over a split consultation portrait and a full-width houseboat scene. It gives the headline a quiet background while introducing Kerala. The gallery is visitor-controlled. The lotus and cross mark, service pictograms and route illustration are original SVG work. Newsreader and DM Sans are self-hosted with their licences under `public/fonts/`.

[SHA Wellness](https://shawellness.com/en/) and [Ananda](https://www.anandaspa.com/) informed the photography and typography study. [Malaysia Healthcare](https://malaysiahealthcare.org/), [Apollo’s visit planning guide](https://www.apollohospitals.com/international-patient-services/plan-your-visit) and [Vaidam](https://www.vaidam.com/) informed the navigation and patient journey review. The site uses the Aegis brief for its offerings.

## Photo credits

All photos were downloaded from the free collection under the [Unsplash License](https://unsplash.com/license), which permits commercial use. Copyright remains with the photographers. WebP derivatives and the social sharing JPEG are hosted locally.

| Local image | Photographer and original |
| --- | --- |
| Munnar and sharing image | [Anjith Paul](https://unsplash.com/photos/biC4hql1lWU) |
| Backwaters | [@pavi_thra_](https://unsplash.com/photos/29ezCWtMtnM) |
| Consultation | [@silverkblack](https://unsplash.com/photos/MJmsLpeHPfg) |
| Support | [National Cancer Institute](https://unsplash.com/photos/BxXgTQEw1M4) |
| Surgery | [@jcgellidon](https://unsplash.com/photos/UIp163xCV6w) |
| Ayurveda | [@tinymountain](https://unsplash.com/photos/mod2s3-qFOc) |
| Canal | [@ajmk](https://unsplash.com/photos/pfLyzuGfofY) |
| Hills | [@philipliju72](https://unsplash.com/photos/srvtMQSWDhE) |
| Wellness | [@jomeh](https://unsplash.com/photos/4RruyuZvMDc) |
| Doctor | [@silverkblack](https://unsplash.com/photos/8WYkI3cEZm8) |
