# Signature interactions (follow with AGENTS.md)

Build each as a reusable component in `components/motion/`, show all on `/styleguide`, and wait for my approval.
Press springs: stiffness 500, damping 30. Glides: stiffness 380, damping 34. Tune by eye.

| Interaction | Where | Behaviour | Make it better |
|---|---|---|---|
| Toggle squash | Gift wrap, filters | Knob stretches while moving, settles with a small squash | Real switch role, state also shown by text or icon |
| Hold to confirm | Clear cart, delete address | Fill runs for 900ms; release early cancels | Works with Space/Enter held; offer a plain confirm step too. Never use on checkout |
| Magnetic button | Hero button only | Follows the cursor by 6px at most | Mouse only; the tap area does not move |
| Tab pill glide | Age tabs, category chips | One pill slides to the chosen tab (`layoutId`) | Arrow keys work; chosen tab is scrolled into view |
| Skeleton handoff | Grids, product page | Skeleton cross-fades into content | Same size as content, no jump; skip if loading is under 200ms |
| Button to progress | Add to cart, pay | Label becomes progress, then a tick | Fixed width; block double taps; show real success or failure, never fake percent |
| Origin-aware menu | Sort, account | Grows from the button that opened it | Flips near screen edges; Esc closes and returns focus |
| Search expand | Navbar | Icon widens into a field | Autofocus, Esc closes, full width on phones |
| Liquid heart | Wishlist | Liquid rises inside the heart, one small wave | Instant save with undo if it fails; use a soft blush fill |
| Fly to cart | Add to cart | Small image arcs to the cart, count bumps | One at a time, under 600ms |
| Image morph | Card to product page | Photo grows into the product gallery | Normal navigation where unsupported |
| Rolling price | Cart total, quantity | Digits roll to the new value | Tabular numbers so width stays still |
| Delivery meter | Cart | Bar fills toward free delivery | Only if the shop really offers it |

## Rules for all
- Each one must show a change or confirm an action. No decoration-only motion.
- Never delay a tap or block input while animating. Interrupting must look smooth.
- Prefer transform and opacity; SVG or clip-path is fine for the heart and hold fill.
- Reduced motion: swap movement for an instant change or short fade.
- Test on a mid-range Android phone, with keyboard and touch. Remove any that stutter.

## More interactions
| Interaction | Where | Behaviour | Make it better |
|---|---|---|---|
| Number odometer | Price, cart count | Digits roll (try NumberFlow) | Screen readers hear only the final value |
| Confirmation card | Added to cart, order placed | Card grows from the pressed button with photo, name and next step | Order card stays; small ones close and can be reopened from cart |
| Toast with undo | Remove, wishlist | Small stack at the bottom (try Sonner) | Pause on hover and focus |
| Card stack hover | "Gift sets" | 3 photos fan out | Tap on phones; one section only |
| Error shake | Form fields, coupon | Two small shakes, 6px | Red-rose text says what is wrong and how to fix it; focus the field |
| Bottom sheet | Filters on phones | Slides up from the filter button | Close button as well as swipe |
| Zoom gallery | Product photos | Grows from the thumbnail; swipe between | Pinch zoom, Esc closes |
| Success tick | Order, newsletter | Line draws once, a few soft stars | No full-screen confetti |

## Custom baby loaders (own SVG, brand hue)
- Page: a crib mobile with moon, star and cloud swaying gently.
- Button: three building blocks hopping.
- Images: soft blurred preview of the real photo.
- Empty states: a sleeping bear, with a button to keep shopping.
Show loaders only after 200ms. Never add fake waiting. Skeletons for content, loaders for actions.

## Origin-aware everything
Menus, sheets, dialogs, popovers and confirmation cards grow from their trigger and return to it.
Set `transform-origin` from the trigger position. Focus goes in on open and back on close.

## Baby theme details
Rounded shapes, pill buttons, soft wavy section edges, small hand-drawn icons in one line style,
gentle wording. Keep it calm, not cartoonish.

## Where to borrow code
Motion (engine), Animate UI (menus, tabs, toggles), Motion Primitives, Magic UI and React Bits (effects).
Check each license (React Bits adds a Commons Clause). Install only the pieces used, restyle them,
and do not mix lookalike versions of the same component.

## Motion tokens
Instant 100ms, quick 180ms, standard 280ms, reveal 500ms. Exits are faster than entrances.
Keep these and the two springs in one file. Record each interaction in slow motion and fix jumps before approval.
