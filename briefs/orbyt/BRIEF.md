# ORBYT: design brief

Dec 30, 2026 · Saiham Hossain · [Live doc with colour swatches](https://claude.ai/artifact/A4fxk6F4HXya1MCi7RsAUG)

## Brief

**A storefront where the price you see is the price you pay.** Duties and tax are included from the product page to the last step of checkout.

- **User:** someone buying electronics from another country.
- **Scope:** nine desktop screens in a [working prototype](https://uixsaiham.github.io/orbyt-ecommerce-website-design/).
- **Status:** a self-initiated concept with fictional products. Not shipped, no measured results.
- **Known gap:** the prototype has no phone layout yet, so pages are cut off on a phone.

## Problems and solutions

| Problem (assumption) | Solution |
| --- | --- |
| Shoppers can’t see the final price, delivery cost or return terms up front. | A country and currency switch in the top bar, with duties and delivery stated before any product. |
| Buyers want key specs before opening a product. | Four numbers in the hero, and a one-line spec on every card. |
| Comparing means opening many tabs. | Compare up to four products side by side, with the differences highlighted. |

## The flow: from discovery to delivery

1. Discover the Halo One on the homepage.
2. Compare it with two other headphones.
3. Check the bag, with duties and tax included.
4. Add the address and pay. The total stays €510.30.
5. Track the order, with the arrival day first.

**Not designed yet:** what happens when a payment fails or an item sells out during checkout.

## Screens

| Screen | Device | What it shows | Page |
| --- | --- | --- | --- |
| Home | Desktop | The Halo One launch and four key specs | / |
| Category | Desktop | Audio products with filters | /category/audio |
| Product | Desktop | Finish, model and bundle for the Halo One | /product/halo-one |
| Compare | Desktop | Three products side by side | /compare |
| Bag | Desktop | Two items and the full total | /bag |
| Shipping | Desktop | Contact and address | /checkout/shipping |
| Payment | Desktop | Express checkout and card | /checkout/payment |
| Confirmed | Desktop | What happens next, by date | /order-confirmed |
| Tracking | Desktop | Arrival day, map and steps | /track-order |

## Look and type

- **Signature:** one bright orange on a quiet stone background, so the product stands out.
- **Type:** Geist for text, DM Mono for small labels.
- **Shape:** corners from 6 to 28 px, with fully round buttons.
- **Voice:** short and confident: “Silence, reshaped.”

## Brand colours

| Role | Hex | Use it for |
| --- | --- | --- |
| Canvas | `#f3f2ee` | Page background. Cards on it are white. |
| Ink | `#0e0f12` | Text, dark sections and dark buttons |
| Action | `#ff4f1f` | The main button and the current step |
| Tint | `#ffe6dc` | Soft orange backgrounds |
| Success | `#1f9d55` | In stock and free delivery |
| Error | `#d93025` | Errors |
| Muted | `#6e6b64` | Captions and helper text |
| Line | `#dedbd3` | Dividers and card edges |

**Contrast (calculated):** ink on canvas 17.1 to 1, muted on canvas 4.7 to 1. White on orange is only 3.3 to 1, too low for normal button text. Ink on orange reaches 5.8 to 1.

## Do and don’t

| Do | Don’t |
| --- | --- |
| State duties next to the price | Add costs at the last step |
| Keep orange for one action per screen | Use orange for decoration |
| Lead tracking with the arrival day | Lead with the tracking number |

## Portfolio page

| Mockup | Devices | Screens |
| --- | --- | --- |
| Hero | Laptop | Home |
| Pair | Two turned laptops | Compare, Product |
| Wide | Three monitors | Bag, Shipping, Payment |
| Wide | Laptop | Tracking |

**Page copy**

- **The price is the price.** Duties and tax are included next to the amount.
- **The same total three times.** Bag, shipping and payment all show €510.30.
- **Know where it is.** The first thing on the page is when it arrives.
- **Label:** Self-initiated concept. Fictional products.
