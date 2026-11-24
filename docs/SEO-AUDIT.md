# SEO audit and keyword map

Audit date: 19 November 2026. Production origin: **https://www.drnbpanda.in**.

The apex domain `https://drnbpanda.in/` returns a permanent 308 redirect to the www hostname. All new metadata follows that existing deployment choice. Changes in this checkout must be redeployed before they affect the live website. Creating a sitemap makes URLs discoverable; it does not submit them to Google or guarantee indexing or rankings.

The [live baseline crawl](LIVE-SEO-BASELINE.md) checked all 24 public pages: every page returned HTTP 200, but all 24 canonicals pointed to the old domain homepage. Contact and booking reused homepage metadata, and booking lacked an H1 in its initial HTML.

## Findings and implemented fixes

| Priority | Finding | Change |
| --- | --- | --- |
| Critical | The live homepage canonical, Open Graph URL, robots sitemap declaration and sitemap entries point to `www.satyabhamadentalclinic.co.in`, rather than the deployed domain. | Updated the single production origin in `clinic.config.ts` to `https://www.drnbpanda.in`. |
| Critical | Root metadata supplies the same homepage canonical to every public route. | Every public page now has its own canonical, including treatment and education detail pages. Booking query parameters canonicalize to the clean booking URL. |
| High | Contact and booking pages inherit homepage titles and descriptions. Other titles repeat the clinic brand through the title template. | Centralized unique titles, descriptions, Open Graph and Twitter metadata for all 24 public routes. |
| High | The booking page wraps all meaningful content in a client search-parameter suspense boundary. | Query parameters are read on the server and passed to the interactive booking component; headings and content are available in the initial HTML. |
| High | The root schema hardcodes address, hours, approximate coordinates, a price range and a portrait as the logo. | Dentist, Person and WebSite entities now use the clinic configuration, real logo, map link and configured opening hours. Removed unverified coordinates and pricing. |
| High | Admin inherits indexable metadata; robots disallow alone does not guarantee removal from search. | Added admin noindex/nofollow metadata and response header; allow crawling of the login page so noindex can be seen. API endpoints have noindex/nosnippet headers and no-store caching, and are excluded from crawling. These controls are not authentication. |
| Medium | Sitemap marks every page as recently changed on every build. | Sitemap lists all 24 canonical public routes plus treatment/article image URLs. Omitted artificial modification dates and unsupported priority assumptions. |
| Medium | Images bypass Next.js optimization. | Enabled responsive image optimization and WebP delivery, preserving existing alt text and lazy loading. Requires a Next.js server or compatible host, as this project already does for APIs. |
| Medium | Homepage headline is generic; treatment links repeat generic anchor text. | Added the primary location to the homepage H1, localized treatment headings and named service links. |
| Medium | Education and treatment pages have few contextual links between them. | Added relevant guide-to-treatment and treatment-to-guide links, doctor-profile links, clinic directions and a footer link to all locations. |
| Medium | Detailed pages lack page-specific structured data. | Added BreadcrumbList and Service data on treatments; BreadcrumbList and Article data on education pages. No fabricated review scores, review dates, prices or medical-review claims were added. |
| Medium | Education copy includes unsupported brushing statistics, a guaranteed long-term root canal outcome and self-diagnosis wording. | Removed those statistics and the guarantee, used self-examination wording, and added relevant NHS, ADA and AAE further-reading links. Existing clinical claims still need the treating clinician's review. |
| Medium | No configurable search-engine ownership tokens. | Added optional `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` environment variables. Their tokens are intentionally public in rendered metadata. |

## Page-by-page keyword map

These are **proposed intent targets based on the clinic's actual services and locations**, not measured search-volume or difficulty data. Bold phrases are the primary targets. Use Search Console query data after launch to refine them. Avoid adding repetitive keyword blocks or meta-keywords tags; Google does not use meta keywords.

| Page | Primary target | Supporting terms / purpose |
| --- | --- | --- |
| `/` | **dentist in Saheed Nagar, Bhubaneswar** | Satyabhama Dental Clinic; dental clinic Bhubaneswar; Dr. N. B. Panda |
| `/about-doctor` | **Dr. N. B. Panda dentist Bhubaneswar** | Dr. Nagendra Behari Panda; qualifications; dental team |
| `/treatments` | **dental treatments in Bhubaneswar** | Dental services; preventive, restorative and cosmetic care |
| `/treatments/general-dentistry` | **dental checkup and cleaning Bhubaneswar** | General dentistry; oral examination; preventive care |
| `/treatments/root-canal-treatment` | **root canal treatment Bhubaneswar** | RCT; root canal consultation; natural tooth preservation |
| `/treatments/oral-surgery` | **oral surgery Bhubaneswar** | Tooth extraction; wisdom tooth removal; oral surgeon consultation |
| `/treatments/cosmetic-dentistry` | **cosmetic dentistry Bhubaneswar** | Smile design; teeth whitening; cosmetic dental consultation |
| `/treatments/orthodontic-dentistry` | **braces treatment Bhubaneswar** | Orthodontics; clear aligners; orthodontic consultation |
| `/treatments/dental-implants` | **dental implants Bhubaneswar** | Missing teeth; implant consultation; implant treatment stages |
| `/treatments/prosthodontics` | **dental crowns and dentures Bhubaneswar** | Dental bridges; prosthodontics; restorative dentistry |
| `/treatments/laser-dentistry` | **laser dentistry Bhubaneswar** | Soft-tissue dental procedures; diode laser consultation |
| `/treatments/maxillofacial-prosthetics` | **maxillofacial prosthetics Bhubaneswar** | Obturators; oral rehabilitation; prosthetic consultation |
| `/facilities` | **dental clinic facilities Saheed Nagar** | Treatment rooms; reception; consultation suite |
| `/gallery` | **Satyabhama Dental Clinic photos** | Clinic interiors; doctor photos; certificates |
| `/education` | **dental health and oral care guides** | Patient education; preventive dental care |
| `/education/oral-cancer-awareness-and-self-examination` | **oral cancer warning signs** | Mouth ulcers; self-examination; professional assessment |
| `/education/correct-brushing-techniques-for-life` | **how to brush and floss teeth** | Brushing technique; oral hygiene; interdental cleaning |
| `/education/understanding-and-treating-tooth-sensitivity` | **tooth sensitivity causes and treatment** | Sensitive teeth; hot and cold sensitivity |
| `/education/why-preserving-your-natural-tooth-matters` | **root canal and saving natural teeth** | Tooth preservation; endodontic treatment |
| `/contact` | **Satyabhama Dental Clinic contact** | Saheed Nagar address; clinic timings; phone; directions |
| `/locations` | **dental clinic locations Bhubaneswar and Khordha** | Saheed Nagar main centre; Jayadev Vihar and Khordha by appointment |
| `/book-appointment` | **book dentist appointment Bhubaneswar** | Dr. N. B. Panda consultation; provisional appointment request |
| `/privacy-policy` | **Satyabhama Dental Clinic privacy policy** | Trust and patient information; not a service acquisition page |
| `/terms-and-conditions` | **Satyabhama Dental Clinic appointment terms** | Provisional bookings and medical disclaimer |

No separate near-duplicate neighbourhood pages were created. Appointment-only locations remain identified as appointment-only. There are no invented “best dentist” claims, prices, review ratings, or keyword-volume estimates in the new SEO metadata.

## Project index for ongoing maintenance

| Area | Files | Purpose |
| --- | --- | --- |
| Business and clinical content | `clinic.config.ts`, re-exported by `src/clinic.config.ts` | Production domain, doctor, phone, addresses, hours, treatments, guides, source links and testimonials |
| Page search settings | `src/lib/seo.ts` | Public route index, title/description map, absolute URL builder and related-content links |
| Structured data | `src/lib/structured-data.ts`, `src/components/JsonLd.tsx` | Clinic entities, opening hours, breadcrumbs and safe JSON-LD serialization |
| Global metadata | `src/app/layout.tsx` | Default metadata, robots directives and ownership verification tokens |
| Public pages | `src/app/**/page.tsx` | Rendered content and page-level metadata; dynamic treatment/article slugs are generated from clinic configuration |
| Interactive routes | `src/app/contact/layout.tsx`, `src/app/book-appointment/layout.tsx`, `src/app/book-appointment/BookingContent.tsx` | Server metadata with preserved client interaction |
| Crawl discovery | `src/app/sitemap.ts`, `src/app/robots.ts` | Sitemap route inventory and crawler instructions |
| Exclusions and image delivery | `src/app/admin/layout.tsx`, `next.config.ts` | Private-area noindex settings, API response headers and image optimization |
| Reusable visible sections | `src/components/` | Navigation, service links, education previews, clinic information and forms |
| Appointment backend | `src/app/api/`, `src/lib/appointments.ts`, `src/lib/supabase.ts`, `supabase/schema.sql` | Booking and administration; security findings below are separate from SEO changes |
| Verification | `scripts/check-seo.py` | Read-only HTTP crawl of the built site, metadata, schema, links, sitemap and image checks |

## Deployment and indexing steps still required

1. Deploy this checkout to the existing project serving **www.drnbpanda.in**. Preserve the working permanent apex-to-www redirect. Verify `/`, `/robots.txt`, `/sitemap.xml` and at least one treatment page on the deployed build. Do not change the public origin to localhost or a temporary preview hostname.
2. Verify a Domain property for **drnbpanda.in** in Google Search Console using the provided DNS TXT record. Alternatively, use a URL-prefix property for **https://www.drnbpanda.in/** and the optional Google verification token. No ownership token or Search Console account was supplied during this audit.
3. Submit **https://www.drnbpanda.in/sitemap.xml** in the verified property. Inspect the homepage, treatment index, doctor profile and key treatment pages; test the live URLs and request indexing. A request does not guarantee indexing or a deadline. Do not use the Indexing API for ordinary clinic pages.
4. Use Google's Rich Results Test for the homepage and an education/detail page. Structured-data validity does not guarantee rich-result eligibility or display. Service and WebSite markup provide semantic context rather than a promise of special search features.
5. Check Google Business Profile ownership. Keep its website URL, actual clinic name, primary phone, address, hours and appointment link consistent with the site. Represent appointment-only branches accurately. Add genuine current photos and request honest reviews without incentives or fabricated content.
6. Confirm the existing email `contact@satyabhamadentalclinic.co.in` is still an active mailbox. It was preserved because a website-domain change does not establish a new email address. Confirm which of the configured reception numbers should be the primary phone across the website and Business Profile.
7. Have the clinician verify qualifications, institutions, service availability, treatment claims and educational copy. Confirm permission and provenance for existing testimonials. Add real review/publication dates only when they are actually recorded; do not invent freshness signals.
8. Measure actual production Core Web Vitals in Search Console and PageSpeed Insights after deployment. Local build checks do not establish a field-performance score. Compare query impressions, clicks, indexed pages and appointment conversions over subsequent weeks.
9. If the old domain is owned and was previously public, configure path-preserving permanent redirects from it to the matching www.drnbpanda.in URLs. Do not redirect every old page to the homepage. A Search Console Change of Address is only relevant if there was a genuine verified site move.

## Separate existing security findings

The source review found appointment API access controls that must be fixed before handling real patient data. These findings are based on local code inspection; no live patient records were requested.

- `GET /api/appointments` and `GET /api/admin/stats` have no server-side admin authorization check.
- `PATCH /api/appointments/[reference]` can change status/notes without checking an authenticated administrator.
- `GET /api/appointments/[reference]` returns the complete appointment, including personal information, based on a short guessable reference. Use an authenticated or otherwise securely verified patient lookup and return only the necessary fields.
- The existing auth endpoint accepts hardcoded fallback credentials and sets a fixed, unsigned cookie. Replace it with a validated server session and remove fallback access.
- The README describes these paths as secure, but robots exclusions and noindex headers do not fix any of the above. The authentication redesign is not included in this SEO patch.

## Verification

Completed on 19 November 2026:

- `npm run build` passed, including the framework's TypeScript checks.
- `npm run check:seo -- http://127.0.0.1:3100` passed for all 24 public routes with the final www.drnbpanda.in configuration.
- Invalid treatment, article and arbitrary routes returned HTTP 404 with a noindex directive.
- The image optimizer returned a WebP image successfully.
- `git diff --check` passed.
- The updated homepage was visually checked in a desktop browser. Mobile visual testing and field Core Web Vitals were not measured in this audit.
- The live crawl reflects the pre-deployment site. This checkout was not deployed and no Search Console sitemap submission was made.


Run a production build and start the server, then crawl it:

```sh
npm run build
npm run start -- --hostname 127.0.0.1 --port 3100
# In a second terminal:
npm run check:seo -- http://127.0.0.1:3100
```

The checker verifies route coverage, successful public responses, unique titles/descriptions, self-canonicals, social metadata, one server-rendered H1 per public page, parseable JSON-LD and matching breadcrumbs, internal route targets, sitemap image files, booking query canonicalization, admin/API noindex, 404 responses and WebP image delivery. It does not submit forms, alter bookings, retrieve patient records or submit anything to search engines.

## Reference documentation

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google canonical URL guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Request Google recrawling](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- [Local business structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Improve local ranking on Google](https://support.google.com/business/answer/7091)
