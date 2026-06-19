# index.html — Build Instructions

## Navigation
← from: (entry point — no previous page)
→ to: what.html, why.html, about.html, effects.html, instead.html

## Frame 1 Guidelines (node-id=1-1479 — main index page)

  1- read frame 1-1479 from figma mcp local server and follow below guidelines
     image reference: ./assets/images/

    1.1- BACKGROUND (sky gradient)
      1.1.1- use bg.png as full-screen background (object-fit: cover)
      1.1.2- sky is blue gradient (#5bc8f5 → #87d7f5), top to bottom

    1.2- EARTH (globe)
      1.2.1- use earth2.png positioned at bottom of screen
      1.2.2- only top cap is visible; extends below viewport
      1.2.3- position: left 11.75%, top 59.92%, width 76.8%

    1.3- ILLUSTRATION ELEMENTS (visible in state 0 only, fade out on click)
      1.3.1- windmill: windmill.png — left 5.54%, top 16.84%, width 32.78%
      1.3.2- cycle (bicycle): cycle.png — left 23.86%, top 32.88%, width 25.89%
      1.3.3- bulb: bulb.png — left 74.81%, top 28.1%, width 10%
      1.3.4- panel (solar): panel.png — left 71.66%, top 62.52%, width 10%
      1.3.5- flower-1: flower.png — left 13.03%, top 7.18%, width 4%
      1.3.6- flower-2: flower.png — left 75%, top 42%, width 4%
      1.3.7- leaf elements: leaf.png at multiple positions, floating animation
      1.3.8- cloud elements: cloud.png at left and center positions

    1.4- STATE 0 — Splash screen
      1.4.1- "SAVE ENERGY" large white Koulen text, top-left area
              left 15.79%, top -2%, right 12.13%
              font-size clamp(3rem, 14vw, 16rem), text-shadow
      1.4.2- "Click" button on earth surface (~top 74%)
              white pill button, blue text (#488bff), Rounded Mplus 1c / Nunito bold
      1.4.3- all illustration elements visible

    1.5- STATE 1 — Transition (600ms)
      1.5.1- large title fades out
      1.5.2- click button fades out
      1.5.3- illustration elements fade out
      1.5.4- earth remains

    1.6- STATE 2 — Menu screen (frame node-id=18-476)
      1.6.1- "SAVE ENERGY" pill header at top center
              white border, rounded rectangle, Koulen font, white text
              centered horizontally, top 3%
      1.6.2- earth remains (same position)
      1.6.3- 5 green menu cards arranged in arc on earth:
              card-1 (left 5%, top 55%): "What is Energy Conservation?"
              card-2 (left 22%, top 38%): "Why should we conserve Energy?"
              card-3 (left 38%, top 22%): "Benefits of Energy Conservation"
              card-4 (left 61%, top 34%): "Energy Facts"
              card-5 (left 75%, top 50%): "How can we conserve Energy?"
      1.6.4- each card: green bg (#4a9e2f), white text bold, rounded, shadow
              number circle: white circle, green number, top-center of card
      1.6.5- card navigation:
              card-1 → what.html
              card-2 → why.html
              card-3 → about.html
              card-4 → effects.html
              card-5 → instead.html

    1.7- HOME BUTTON [left-corner]
      1.7.1- home button.png at top-left (4% from top, 2% from left)
      1.7.2- links to ./index.html (self, reloads to state 0)

    1.8- LANGUAGE SELECTOR [language]
      1.8.1- E / H / G radio buttons, top-right
      1.8.2- override colors to green (#7bc821) for this project

## Prototype & Interaction Map

| Layer       | Interaction | Target     | Animation       |
| ----------- | ----------- | ---------- | --------------- |
| Click btn   | on click    | state 1→2  | fade 600ms      |
| card-1      | on click    | what.html  | instant nav     |
| card-2      | on click    | why.html   | instant nav     |
| card-3      | on click    | about.html | instant nav     |
| card-4      | on click    | effects.html | instant nav   |
| card-5      | on click    | instead.html | instant nav   |
