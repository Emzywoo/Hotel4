# Bonhill Blu Hotel website proposal

An independent GLN Enterprise proposal for Bonhill Blu Hotel in Asaba. The site gives overnight guests, diners and small groups separate ways to enquire.

## Run locally

Requires Node.js 22 or later.

```sh
npm ci
npm run dev
```

Run `npm run lint`, `npm run build` and `npm run typecheck` to verify production readiness. Vercel can use its Next.js preset. The proposal uses noindex metadata.

## Property research and photos

[Google Maps](https://www.google.com/maps?cid=8771928769547864232) supplies the property pin and the published telephone number, **+234 905 012 0121**. Maps lists **6 Enotel Street**. [Hotels.ng](https://hotels.ng/hotel/1470826-bonhill-blu-hotel) gives **8 Enotel Street** and lists a restaurant, bar, swimming pool and small event centre. The proposal uses Enotel Street without a street number and links to the Maps pin. Confirm the entrance with reception before publishing a street number.

The gallery links to the public property listing for actual photos. The six images hosted in this repository are original generated concepts and are labelled as illustrative. Confirm photography rights and obtain approval before adding property photos. Room names, room occupancies and booking rates in this demo are illustrative. Hotel management can supply current inventory, rates, dining menus, opening hours and capacity information.

## Enquiries and checkout

The dining and gathering forms build local, copyable enquiries with a preferred date, time and party size. The contact page also prepares room enquiries. The forms create drafts for the visitor to copy.

The booking demo estimates a total from dates, room selection and room count. Card and bank transfer simulations produce a sample receipt with a download button. Guest fields remain in the current tab. The walkthrough makes no booking or charge.

For optional hosted Paystack test checkout, set `PAYSTACK_TEST_SECRET_KEY` to a test secret. Use `BOOKING_DEMO_ORIGIN` to set a custom or local site origin. Vercel deployments can use their generated origin. The server validates the selection, computes the amount in kobo, and verifies the Paystack test result. It uses a sample email for the provider and rejects live keys.

A live release requires approved inventory and rates, a booking backend, an authorised merchant account, verified payment webhooks, and the hotel's reservation and refund policies.

## Additional hotel proposals

Use routes under `app/(proposals)/demos/<hotel-slug>` for additional sites in this repository. The Bonhill Blu site lives in its own route group and keeps its root URL, metadata and booking routes. The Lone Palm concept is available at `/demos/lone-palm` on deployments that include this branch.

[Lone Palm's Hotels.ng listing](https://hotels.ng/hotel/83594-lone-palm-hotel-delta) supplies the address. [AfricaBZ](https://ng.africabz.com/delta/lone-palm-hotel-67136) and [AfricaBizInfo](https://www.africabizinfo.com/NG/lone-palm-hotel_2p-0806-248-8166) list the same phone number. Confirm the number with reception before commercial outreach. The labelled [illustrative room photo](https://images.unsplash.com/photo-1611892440504-42a792e24d32) is supplied under the [Unsplash License](https://unsplash.com/license).
