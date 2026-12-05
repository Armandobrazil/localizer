# Localize(r) interactive demo

A buildless frontend demonstration for investors and partners. English interface, USD, East Village. No backend, account service, payment service or live logistics is required.

## Run locally

From this directory:

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:4173. A new browser begins at demo sign-up. “Explore the demo first” skips buyer sign-up. “I run a shop” opens the fictional Moss & Thread merchant workspace directly.

## Five-minute demonstration

1. Create a demo account, enter an East Village street address or choose **Use demo address**, and continue through the leaf loader.
2. Discover AuH2O on the map/list. Read its mission, reasons, score and score-method explanation. Add a demo tee.
3. Visit Flower Power and add a soap. Open the bag and confirm the demo order: $40 subtotal + one $4.90 delivery = $44.90.
4. Preview each merchant workspace and mark its own items ready. In Demo controls, start the grouped delivery, then complete it.
5. Refer a shop. Use the sample recommendation if helpful. Preview its onboarding and submit the application. Open internal approval and approve it.
6. The new fictional shop appears in the map/list and the customer receives $50 illustrative credit, once. Credit spending is outside this version.
7. Use **Restart demo** in the header. Choose **Start from sign-up** for the full flow, or **Start on the map** for a shorter presentation.

## Research and simulation boundaries

Six real merchants were checked on public Google Maps listings and their official websites on December 4, 2026. `research-stores.json` retains addresses, sources, Google Maps CIDs, reasons and limitations. Coordinates are approximate centers decoded from displayed Google Plus Codes (about 14 m cells).

Merchants: AuH2O Thriftique, Flower Power Herbs & Roots, Cure Thrift, Live Live & Organic, Tokio 7, Tokyo Joe NYC. Merchant statements do not establish Localize(r) partnership or certification.

All products, prices, photos, delivery terms, orders, credit and Localize(r) assessment scores are illustrative. The method modal describes a proposed internal in-person assessment; it explicitly does not claim that the real shops were assessed. Merchant mission lines are editorial summaries, not quotations. Facts in reasons link to their official sources.

The map uses a local SVG with NYC Department of City Planning borough boundaries and illustrative streets. It is not a Google Maps tile layer or navigation service. Approximate shop coordinates are plotted over this base; `dist/assets/manhattan-source.txt` documents the source and the simplified elements.

Shop and product photos use illustrative stock photography. On eight selected shop pages, the Owners & storefront view shows AI-generated fictional people and storefronts. `dist/assets/sources.json` records stock sources and image-generation prompts. Google Fonts are an optional visual enhancement; system font fallbacks preserve the entire experience if unavailable.

## Delivery address and score

Onboarding matches the building, formats the address and uses its coordinates for the home marker. Address checks run locally against the bundled [NYC Open Data AddressPoint](https://data.cityofnewyork.us/City-Government/AddressPoint/uf93-f8nk/about_data) snapshot, clipped to [East Village NTA MN0303](https://data.cityofnewyork.us/City-Government/2020-Neighborhood-Tabulation-Areas-NTAs-Tabular/9nt8-h7nd/explore) on December 4, 2026. The snapshot retains street, building number, ZIP code and coordinates for the demo. Apartment details are optional and the lookup is at building level.

The **Our approach** page describes the proposed in-person review, four assessment categories and how their rounded average is illustrated in the demo. The store score dialog uses the same criteria and review steps.

## Files and state

- `dist/index.html`: page shell.
- `dist/styles.css`: responsive design.
- `dist/app.js`: interaction, state, views and simulation.
- `dist/stores.js`: sourced store fixtures and separately marked demo scores.
- `dist/research-stores.json`: public research provenance.
- `dist/assets/`: bundled photos, Manhattan map, NYC DCP boundary source, leaf icon and source records.

State is kept under `localizer-demo-v1` in browser localStorage. Buyer and merchant views share a single browser session; there is no cross-device sync. A confirmation prevents accidental reset. Escaped user-entered strings are rendered as text. Orders snapshot their line items; grouped delivery waits for all preparations; referral approval credits once.

## Verification

JavaScript syntax checks passed. The UI was exercised in Chrome at desktop and a 390 × 844 mobile viewport: signup, loader, score modal, product variant, two-store bag, one checkout, each merchant preparation, delivery through Delivered, referral onboarding and approval, new shop discovery, and persistence of the $50 credit after reload. The browser console reported no JavaScript errors. Reset and empty-search recovery were also checked before publication.

## Map and merchant workspace update

The map now filters results by the actual current viewport; the shopping radius has been removed. Drag, wheel/pinch zoom, keyboard panning and the zoom buttons update the visible shop list. Category icons, industry labels and illustrative scores appear on individual markers; nearby shops cluster and can be expanded. Clicking a shop first opens a rich preview with its description, reason and score before the full storefront.

`dist/assets/manhattan.svg` uses NYC Department of City Planning borough boundary geometry (dataset `gthc-hcne`) with simplified streets. East Village is highlighted; the rest of Manhattan is gray. A Manhattan overview and an East Village return button are provided. The home marker uses the confirmed building location, with a default East Village location for guest and older sessions.

Ten clearly marked fictional shops complement the six researched merchants. Mock store scores remain separate from source-backed merchant facts.

Role switching is now in the profile under “Are you a store owner?”. The merchant workspace includes overview metrics, a sample weekly sales chart, completed/upcoming/all orders, order details and preparation actions, CSV export, editable products (name, USD price, stock, visibility), and editable store information (name, description, mission, address text, hours, contact and cover). Changes persist locally and update the buyer storefront.

Creating an owner store profile is distinct from a customer referral: it saves a manageable draft, then simulated internal approval makes it discoverable; it does not issue referral credit. Browser state migrations preserve existing demo orders and credits. Reset restores the seeded state, including removing owner profiles and management edits.

## Store filters

The lower-right control on the discovery page now opens actual store filters: type, minimum illustrative Localize(r) score (0–100), and maximum distance from the saved demo home. These combine with search text and the current map viewport, updating both the list and markers. Draft filters show a matching count before applying; applied score/distance are summarized above the results. Reset restores all types, any score and any distance without resetting the map camera. Empty matches offer a clear recovery action.

Verified in the browser: personal care + minimum 90 + 500 m returns Flower Power only; any type + any score + 250 m returns AuH2O, Tokio 7 and Orchard Archive; a score of 100 returns the empty state and clearing restores the full current-view set. The panel was inspected at 390 × 844. The prior outside-click popup close remains in place.
