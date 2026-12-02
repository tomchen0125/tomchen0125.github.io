# Production mobile performance baseline

Measured on December 2, 2026 from 15:05:12 to 15:05:39 Taipei time (07:05:12–07:05:39 UTC, navigation starts). All six navigations returned HTTP 200. This is an emulated lab baseline for the production site at the time of testing. Field data was not collected.

## Reproduce

Use Playwright with headless Microsoft Edge 158.0.4370.45 on Windows. Create a fresh browser context per run with viewport 390 × 844 CSS px, DPR 3, mobile and touch emulation, and service workers blocked. Use a CDP session to disable the browser HTTP cache, apply 4× CPU slowdown and set cellular 4G emulation to 150 ms latency, 200,000 B/s down and 93,750 B/s up. Run the pages in the order below without scrolling, clicking or changing tabs. The browser process is shared across runs, so DNS, connection and CDN caches may still affect measurements.

Wait for the page load event plus 3.75 seconds. Record the last buffered Largest Contentful Paint candidate and the largest Layout Shift session window (less than 1 second between shifts and less than 5 seconds per window, excluding recent input). Record TTFB as navigation responseStart. Sum CDP loadingFinished encodedDataLength for successful responses observed in the same window. Bytes represent what CDP reported, including response overhead where counted. The session ended 4.45–6.92 seconds after navigation, so later shifts or interactions are outside the sample.

## Measurements

| Production page | Run | Start Taipei time | LCP (ms) | CLS | TTFB (ms) | Successful requests | Bytes |
|---|---:|---|---:|---:|---:|---:|---:|
| Home | 1 | 15:05:12.929 | 2712 | 0 | 1914 | 8 | 107062 |
| Home | 2 | 15:05:20.018 | 972 | 0 | 261 | 8 | 107069 |
| Home | 3 | 15:05:25.085 | 932 | 0 | 262 | 8 | 107045 |
| **Home median** | | | **972** | **0** | **262** | **8** | **107062** |
| Panadol | 1 | 15:05:30.162 | 792 | 0 | 369 | 4 | 15983 |
| Panadol | 2 | 15:05:34.826 | 688 | 0 | 265 | 4 | 15967 |
| Panadol | 3 | 15:05:39.410 | 688 | 0 | 271 | 4 | 15966 |
| **Panadol median** | | | **688** | **0** | **271** | **4** | **15967** |

Tested [home](https://tom-chen.com/) and [Panadol case](https://tom-chen.com/panadol-cold-flu.html). The measured pre-interaction LCP candidate was the portrait for all home runs and the YouTube cover for all case runs. For the cross-origin cover, the reported LCP timestamp is the browser API's value and has no separately measured paint-time breakdown here. INP was outside this noninteractive test.

## Resource findings and follow-up

- **Home:** portrait about 79.7 KB transferred, about 74% of the median transfer total. The YouTube thumbnail took about 11.7 KB, HTML about 4.5 KB, the two motion scripts about 7.1 KB combined and CSS about 2.3 KB. Trial a mobile portrait variant using a responsive source set and compare bytes and LCP at the same DPR. The first home run had 1.91 s TTFB with transfer totals similar to the other runs. Repeat across distinct browser launches and networks before attributing that outlier.
- **Panadol:** thumbnail about 11.7 KB, CSS about 2.3 KB, HTML about 1.5 KB, and click-to-load script about 0.5 KB. Four successful requests were observed on every run during the pre-interaction window. When the staged high-resolution poster is published, re-measure its lab transfer and LCP against this baseline. Check the local fallback on networks that block the external poster.
- **After release:** re-run the same six trials. Collect real-user data separately if available. Browser lab medians are distinct from Core Web Vitals field percentiles. [Web Vitals](https://web.dev/articles/vitals) · [CLS session windows](https://web.dev/articles/cls)
