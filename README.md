# CCCD 2026 · Castor and Pollux

Public project site for SpaceTech Rocketry’s 2026 Colombian Sport Rocketry Competition campaign at Universidad de los Andes.

Run `python -m http.server 8000 --bind 127.0.0.1` in this folder and open [the local preview](http://127.0.0.1:8000/). The project renderer reads `metadata.json` over HTTP and uses the portfolio's shared CSS and scripts.

The site is structured like the [CCCD 2025 project page](https://luisarodrigueza.com/projects/cccd2025/). The shared renderer builds the title, gallery, references, and figure cross-links from `metadata.json`. Gallery items are numbered in display order because the article's `Img. N` references use that order.

GitHub Pages uses the GitHub Actions source. The Pages workflow stages the article, its metadata, and its selected assets from `main`. The portfolio catalog and its generated redirects point to [luisarodrigueza.com/cccd2026/](https://luisarodrigueza.com/cccd2026/).

Figure captions name the vehicle, review stage, and original figure. The reviews and results presentation are credited in the article. The repository includes selected photographs, review figures, and two launch excerpts with captions.
