# Minsu Suanming · 民俗测算馆

A single-file Chinese metaphysics （命理） web app: BaZi （八字）, Zi Wei Dou Shu （紫微斗数）, marriage compatibility （合婚）, almanac （黄历）, name analysis （姓名五格）, and more — all in one HTML file, no build step, works offline.

**Open `index.html` in any browser. That is the whole install.**

## Highlights

- **Accurate chart casting** powered by [lunar-javascript](https://github.com/6tail/lunar-javascript) (calendar, solar terms to the second, BaZi pillars, Da Yun / Qi Yun) and [iztro](https://github.com/SylarLong/iztro) (Zi Wei Dou Shu), both inlined for offline use.
- **True solar time correction** with a 371-city longitude selector — birthplace matters, and charts near a two-hour boundary （时辰） flip pillars correctly.
- **Six-step guided BaZi reading** （看四柱步骤）: 气势 → 强弱 → 病药 → 原局 → 大运 → 流年， each step pre-filled with the chart's data, guiding questions, and per-chart notes you can export as plain text.
- **刑冲合会害 relationship graph** (ECharts) for the four pillars, plus a five-element radar chart.
- **Two themes**: 新中式宣纸 (rice-paper light, default) and 玄青古金 (dark), plaque-style pillar cards with a vermilion 日主 seal, unified SVG icons.
- **Name analysis** with a 6,346-character Kangxi stroke table, five-grid （五格） and three-talent （三才） evaluation.
- Marriage compatibility, almanac, history records, PDF export, responsive layout for phone and desktop.

## Why a single file?

So it can be sent to anyone, opened anywhere, and kept forever without a server, an account, or a subscription. Your birth data never leaves your device — everything is computed locally in the browser.

## Credits

- [6tail/lunar-javascript](https://github.com/6tail/lunar-javascript) — MIT
- [SylarLong/iztro](https://github.com/SylarLong/iztro) — MIT
- [apache/echarts](https://github.com/apache/echarts) — Apache-2.0

## Disclaimer

For cultural study and entertainment. Chart casting follows the conventions stated in the app (true solar time on by default); interpretation models are the author's own and differ between schools.
