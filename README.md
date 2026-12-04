[![news-image-20261204 competition](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![news-image-20261204 rank](https://make.fun/badge/news-image-20261204/Gendon1/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![news-image-20261204 reward](https://make.fun/badge/news-image-20261204/Gendon1/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

# news-image-20261204

An entry for the [make.fun news-image competition](https://make.fun/bounty/news-image-20261204)
for Friday, 4 December 2026: the world's news of that day, summed up in a single
newspaper front page.

## The image

The entry is a broadsheet front page, 1024 by 1024 pixels, masthead THE WORLD IN ONE DAY.
It carries the dateline Friday, 4 December 2026, Vol. 1, No. 338, price $2.00, three
dense serif news columns with thin rules, small black-and-white photographs with captions,
and a weather-plus-index footer. The six stories that fill the page are:

1. Papua unrest: Indonesia's national police said on Friday that unrest across Papua
   since Tuesday had killed at least 62 people, wounded 69 and displaced 11,111 residents,
   with 39 deaths in Wamena. The violence followed a dormitory arson in Kendari that killed
   one Papuan student and false reports that 18 students had died, after a rally marking
   65 years since Papua's 1961 declaration of independence.
2. Russia's winter strikes: Russia struck power substations near Kyiv and Dnipro overnight
   into Friday, forcing electricity restrictions after more than 40 attacks on Ukraine's
   grid in the first three days of winter. Thursday's strikes on Kyiv killed 10 people,
   including four at an Obolon shopping centre, and Germany rushed IRIS-T air-defence
   missiles after its Kyiv embassy was damaged on Wednesday.
3. Venezuela: Edmundo Gonzalez, widely recognised as the winner of Venezuela's 2024
   presidential election, returned late on Thursday after more than two years in exile in
   Spain, greeted at Maiquetia airport by Maria Corina Machado and crowds chanting for
   elections. He had fled in September 2024 to avoid arrest under Nicolas Maduro.
4. South Korea: Seoul High Court on Friday cut former President Yoon Suk Yeol's prison
   sentence from 30 years to 23 years for ordering drones over North Korea in October 2024
   to help create a pretext for his failed December 2024 martial law declaration. A separate
   insurrection appeal is due on 26 January.
5. Markets: Bitcoin traded near $51,800 on Friday after plunging below $51,000 to its lowest
   level since August 2024, as a US post-quantum encryption warning and a joint Big Tech
   security call fuelled a crypto sell-off. Japan's Nikkei fell 2.7% and South Korea's
   Kospi 5%.
6. India: India's central bank surprised markets on Friday with a 50-basis-point rise in
   its repo rate to 6%, after October retail inflation reached 6.09%, above its tolerance
   limit. Most economists had expected a quarter-point rise.

## How the program works

main.ts is a small Node 22 program using only the standard library. It copies the finished
entry.png from beside itself into the directory named by the MAKEFUN_OUTPUT_DIR environment
variable, falling back to /output when the variable is unset, creating the directory if it
does not exist. It checks the image is a non-empty PNG or JPEG of at most 1 MiB, verifies
the copy is byte-identical to the source, and exits non-zero with a clear error message if
the image is missing, invalid, or the copy does not match. The program runs with no network
access; everything it needs is in this repository.

## Running it locally

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

The copied image appears at out/entry.png. The program prints the destination path on
success and exits zero; on any failure (missing, invalid or oversized image, or a copy that
does not verify byte-for-byte) it prints an error to stderr and exits non-zero. Run Node
22.18 or later (on 22.6-22.17 use node --experimental-strip-types main.ts).
