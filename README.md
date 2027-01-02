# Afgang

A departure board for public transport in Denmark, Germany and the other
countries [Transitous](https://transitous.org/sources/) covers. It shows planned and actual
departure times, with live delays and cancellations, for the stations you pick.

- **Many countries**: choose Denmark, Hamburg, Berlin, Germany or "Everywhere" in the
  search. "Near me" finds the country by itself. Times are the local time of the stop.
  Outside Denmark long-distance trains and coaches are left out. How many live times
  there are differs a lot between countries
- **Near me**: the next departures from all stops around you, in one list
- **Star**: save a stop you found, with all its lines
- **Later departures**: look ahead, or pick a date and time
- **Walking route** to a stop, on a map
- **Opens without a connection**, with the last known times marked as old

It is a plain web page (`web/`): no server program, no account, no key. Your
browser fetches the times itself.

## Put it online

Any host for static files works. On Cloudflare Pages, connect this repository,
leave the build command empty and set the build output directory to `web`.

## Files

| File | What it does |
|---|---|
| `web/index.html` | The page: layout, styling and program |
| `web/lang.js` | Danish and English texts |
| `web/line-colors.js` | Colours of the train and metro lines |
| `web/leaflet.*` | [Leaflet](https://leafletjs.com) 1.9.4, draws the map (own licence: `web/leaflet-LICENSE`) |
| `web/sw.js` | Offline helper (service worker): keeps a copy of the page on the phone |
| `web/manifest.webmanifest` | Name and icons for the home screen |
| `web/*.png` | The icons |
| `web/_headers` | Instructions for Cloudflare Pages |

## Privacy

Your stations, their last known times, language, text size and background picture are saved
only in your own browser. To fetch departures, the browser asks Transitous about your stations.
If you tap the location button or open "Near me" or a walking route, your position, rounded to roughly 100 m, goes to
Transitous to find stops nearby. The same rounded position is used for "Near me" and
for walking routes; the last metres are worked out on your phone. "Open in Google
Maps" passes on the stop only, not your position. The map pictures come from OpenStreetMap, which
can tell from them which area you are looking at.

## Data

[Rejseplanen](https://www.rejseplanen.dk) for Denmark and the transport
authorities of the other countries, all through
[Transitous](https://transitous.org/sources/), and
© [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
Transitous is run by volunteers and for non-commercial use only; see its
[usage rules](https://transitous.org/api/). The map follows the
[OpenStreetMap tile rules](https://operations.osmfoundation.org/policies/tiles/).

## Contact

Questions or problems: open an
[issue](https://github.com/olliimnetz/afgang-web/issues). Issues are public, so
please leave out personal details.

## Licence

[MIT](LICENSE). Leaflet has its own licence, see `web/leaflet-LICENSE`.
