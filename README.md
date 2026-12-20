# Makoro Bricks & Tanks — Polokwane website

This is a refreshed, responsive single-page website built from the supplied `index.html`.

## Confirmed Polokwane contact details used
- Address: Cnr Cambell & Church St, Ivypark, Polokwane, 0700
- Phone / WhatsApp: 063 715 6522
- Email: polokwane@makorobricks.co.za

## Important content choices
- No Gauteng branch information is included.
- The logo area is intentionally blank until the approved Makoro Bricks & Tanks logo is supplied.
- Brick and tank galleries contain clearly marked photo spaces. No product capacities, prices, technical specifications, certifications, ratings, trading hours or customer reviews have been invented.
- Quote requests are prepared in WhatsApp. The visitor must press Send in WhatsApp.

## Adding photos later
The product cards currently show placeholders. To add an image:
1. Put the image in the `images` folder.
2. In `index.html`, find the matching comment (for example `images/bricks-01.jpg`).
3. Add an image tag inside that card's `.photo-slot`, for example:
   `<img src="images/bricks-01.jpg" alt="Description of the actual brick product">`
4. Remove the `.photo-placeholder` div from that card.

Suggested filenames:
- `bricks-01.jpg` to `bricks-04.jpg`
- `tanks-01.jpg` to `tanks-04.jpg`
- `premises.jpg` for the About photo

## Adding the logo later
The header has an intentionally empty `.brand-mark` reserved for the approved logo. Replace that span with an image tag when the correct logo is supplied. Do not use a logo belonging to another branch or company.

## Preview
Open `index.html` in a browser. The site uses Google Fonts when internet access is available; system fonts will be used as fallback.
