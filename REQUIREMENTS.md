# Matcha Builder App — Requirements

## Concept
An interactive matcha drink builder. Users start with a plain cup and add ingredients one by one. When they're happy with their combination, an animation shows the drink being made and reveals the drink name.

---

## Ingredients

| Ingredient | Behaviour |
|---|---|
| 🍵 Matcha | Adds normally |
| 🍓 Strawberry | Adds normally |
| 🍌 Banana Bread Syrup | Adds normally |
| 🤢 Baby Puke | Adds normally (it's a vibe) |
| 🥛 Milk | **Required** — must be selected before the user can finalize |
| 🍬 Sugar | **Blocked** — shows a popup: "Do you want diabetes? Not allowed 🚫" |

---

## Rules
- Milk must be selected to proceed — show a gentle reminder if user tries to finalize without it
- Sugar triggers a popup/modal (fun, not mean) — cannot be added
- Users can select/deselect ingredients freely (toggle on/off)
- At least matcha + milk required for a valid drink

---

## Drink Combinations & Names

| Combination | Drink Name |
|---|---|
| Matcha + Milk | Matcha Latte ☕ |
| Matcha + Strawberry + Milk | Strawberry Matcha 🍓 |
| Matcha + Banana Bread Syrup + Milk | Banana Bread Matcha Latte 🍌 |
| Matcha + Strawberry + Banana Bread Syrup + Milk | Strawberry Banana Bread Matcha 🍓🍌 |
| Matcha + Baby Puke + Milk | The Daveus Special 🤢 |
| Any other valid combo | The Clown Matcha 🤡 |

---

## UI Flow

1. **Start screen** — plain empty cup, title "Build Your Matcha"
2. **Ingredient selection** — grid of ingredient buttons, toggle on/off
   - Selected ingredients show as highlighted/checked
   - Sugar button exists but triggers popup when clicked
   - Milk shows a little "required" badge
3. **Cup preview** — a cute illustrated cup (pastel vibes). As ingredients are selected, the actual ingredient appears inside the cup with a fun drop-in animation. Each ingredient has its own visual:
   - 🍵 Matcha → green matcha powder (swirling green dust settling at the bottom)
   - 🍓 Strawberry → illustrated strawberries floating/sitting in the cup
   - 🍌 Banana Bread Syrup → brown-yellow syrup drizzling down the inside of the cup
   - 🤢 Baby Puke → gross animated blob (murky yellowy-green, wiggly/bubbly)
   - 🥛 Milk → creamy white liquid pouring in from the top
   When an ingredient is deselected, it disappears from the cup. The cup should look like a real (cute, illustrated) transparent cup so you can see everything inside.
4. **"Make It" button** — disabled until milk is selected
5. **Animation** — when user clicks "Make It", show a fun animation of the drink being poured/assembled
6. **Result screen** — shows the drink name, the final cup, and a "Make Another" button

---

## Visual Style
- Clean, minimal, cute
- Soft pastel colours matching each ingredient
- The cup should be a simple illustrated cup that fills up with coloured layers
- Fun and playful — not too corporate

---

## Tech
- Next.js + TypeScript + Tailwind (same as quiz project)
- CSS animations for the pour/assembly effect
- No backend needed — all client-side
