# Rawad Khaled Alokla · رواد خالد العقلة

**Front-End Developer** · React, TypeScript, Supabase · Arabic RTL and English LTR

[Portfolio](https://rawadalokla7.github.io/Rawad-Portfolio/) · [Selected work and product videos](https://rawadalokla7.github.io/Rawad-Portfolio/showcase/) · [Email](mailto:rawadalo777@gmail.com)

أطوّر واجهات تربط خطوات العمل اليومية بموقع أو لوحة تحكم. متاح للعمل عن بُعد والتعاون مع فرق المنتجات والوكالات.

## Engineering portfolio

I graduated in Informatics Engineering from Ittihad Private University, Syria, in 2025. These are independent projects built during more than 18 months of self-directed practice.

- **React and TypeScript** — [Wafra](https://github.com/rawadalokla7/Wafra) demonstrates bilingual state management and validation with a tested guest flow.
- **Form reliability** — [ASRAD](https://github.com/rawadalokla7/ASRAD) handles successful and unconfirmed inquiry submissions differently.
- **Business logic** — [Quote tests](tests/quotes.cjs) exercise Arabic numerals, repeated cities, per-city delivery charges and invalid prices.

[LinkedIn](https://www.linkedin.com/in/rawad-alokla/) · [English portfolio](https://rawadalokla7.github.io/Rawad-Portfolio/?lang=en)

## From a customer request to a supplier quote

[Start an order](https://rawadalokla7.github.io/Rawad-Portfolio/showcase/gifts/) · [Open the supplier desk](https://rawadalokla7.github.io/Rawad-Portfolio/showcase/quotes/) · [Source](showcase/quotes/index.html)

A supplier needs quantities per city before quoting delivery. Enter an occasion, delivery date and quantities, then use the supplier preview in the same tab. The form accepts Arabic and Western digits and groups matching city names after trimming whitespace.

**Try it** — 120 gifts in Riyadh and 80 in Jeddah at SAR 35 each, plus SAR 60 per city, produce SAR 7,120 before tax. Change the unit price to 35.25 and verify SAR 7,170. The quote uses integer halalas. Editing the status updates the queue. Invalid prices disable copying.

**Scope** — A browser prototype with fictional prices. Up to 25 requests stay in session storage in this tab. No customer database, cross-device sync, tax calculation or outbound messaging. Use fictional inputs only.

Run the interaction checks from the repository root with Node.js 22.13+ and jsdom installed (`npm install --no-save --package-lock=false jsdom@26`, then `node tests/quotes.cjs`).

## Selected work

| Project | What to try | Implementation |
| --- | --- | --- |
| [PDF to HTML](https://rawadalokla7.github.io/Rawad-Portfolio/showcase/chapter/) | Compare a two-page original with a responsive chapter | [Semantic tables, SVG and text alternatives](showcase/chapter/) |
| [Wafra](https://rawadalokla7.github.io/Wafra/) | Switch languages, explore spending and savings goals with sample data | [React, TypeScript, Supabase](https://github.com/rawadalokla7/Wafra) |
| [Lawz & Ward](https://lawz-ward-demo.radiantislet129.chatgpt.site/) | Build a mixed order, choose a pickup date and preview the Arabic message | [Vanilla JS, accessible dialog, local cart](showcase/lawz/) |
| [ASRAD](https://rawadalokla7.github.io/ASRAD/) | Browse a visual identity studio and prepare a project brief | [Arabic design and responsive development](https://github.com/rawadalokla7/ASRAD) |

## Product motion

[Watch the three vertical shorts](https://rawadalokla7.github.io/Rawad-Portfolio/showcase/#films) · 12 seconds each · 1080×1920 · original sound

<a href="showcase/lawz-reel.mp4"><img alt="Dessert campaign" src="showcase/lawz-reel.jpg" width="25%"></a> <a href="showcase/wafra-motion.mp4"><img alt="Wafra concept" src="showcase/wafra-motion.jpg" width="25%"></a> <a href="showcase/gym-motion.mp4"><img alt="Gym check-in" src="showcase/gym-motion.jpg" width="25%"></a>

The films are AI-assisted concept pieces using generated pastry imagery and illustrative interfaces. The dessert demo only prepares text. It never sends orders or accepts payments. Wafra is a simulated financial product.

## Local preview

The portfolio is a static site. Serve the repository root with a local HTTP server and navigate to `/showcase/` for the project selection. The showcase and ordering demo have no third-party runtime dependencies.

The contact form requests a receipt from a separate write-only intake service. If confirmation fails, visitors can still copy the message or open an email draft. No database credentials are shipped to the browser.
