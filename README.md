# 民俗测算馆 · Minsu Suanming

A single-file Chinese metaphysics web app. Open `index.html` in any browser — no build step, no server, works offline. All calculation engines are inlined.

## Features (v2.7)

- **BaZi （八字）**: four pillars with true-solar-time correction (371-city longitude selector), strength/favorable-element analysis, climate adjustment （调候， from 《穷通宝鉴》), six-step guided chart reading, 刑冲合会害 relationship graph, five-element radar
- **ZiWei DouShu （紫微斗数）**: full chart, 47 classic patterns （格局）, four transformations （四化）
- **Synastry （合盘）**: two-chart compatibility — five-element complementarity, ten gods, day-master interaction, branch relations, scores by relationship type
- **LiuYao （六爻纳甲）**: coin/manual line entry, najia, six relatives, six spirits, hidden spirits, void branches
- **MeiHua （梅花易数）**: time/number/character casting, body-use analysis
- **ChengGu （称骨算命）**: Yuan Tiangang bone-weight fortune with verses
- **Daily fortune （每日运势/流日）**, almanac （黄历）, tarot, Western astrology, name five-grid （姓名五格）
- Lunar or solar birth-date input, unknown-birth-hour mode (three pillars + twelve candidate hour pillars), multiple profiles, one-click structured export to paste into an AI chat
- Light （新中式宣纸） and dark （玄青古金） themes, mobile friendly

## Built on open source

Engines are integrated, not reinvented. Upstream MIT-licensed projects, with license notices kept in the file:

- [lunar-javascript](https://github.com/6tail/lunar-javascript) — calendar / BaZi core
- [iztro](https://github.com/SylarLong/iztro) — ZiWei charting
- [ziwei-doushu](https://github.com/Renhuai123/ziwei-doushu) — patterns & four-transformation knowledge
- [mingyu](https://github.com/Brhiza/mingyu) — MeiHua, LiuYao najia, climate data, synastry, daily fortune
- [chenggu](https://github.com/chxb/chenggu) — bone-weight tables and verses
- [ECharts](https://github.com/apache/echarts) — charts

## Usage

Download `index.html` and open it. Your data stays in your browser's localStorage; nothing is uploaded.

For entertainment and cultural study. Issues and discussion welcome.
