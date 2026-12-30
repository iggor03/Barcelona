# Barcelona walking map

A four-day walking tour of Barcelona that finds the shortest route between 26 sights, with 6 more to add. It also shows how to get to each one by metro, bus or train.

## Put it online

1. Upload every file here to the main folder of a GitHub repository. There are no subfolders.
2. Open Settings, then Pages. Under Branch choose `main` and `/ (root)`, then Save.
3. After a minute or two, open the address GitHub shows in Safari and allow location.
4. Tap Share, then Add to Home Screen.

Open it once with signal before you go. After that it also works offline with the saved map.

## Places and visited

Use the Places page in the app to add or remove stops. The route is worked out again each time. Visited places turn orange, and only when you mark them. Your choices are saved on your own phone.

## Food

The Food page shows 765 places from OpenStreetMap and the city's register of premises, compared on 30 December 2026, filtered by breakfast, lunch, dinner, snack, bar or grocery store. Go there now starts the walk. Adding a place to a day works out the shortest route again.

## Walking

Start walking draws a path from where you are to the next stop. It gets shorter as you walk and is worked out again if you take another street. Mark a stop as visited, or skip it, to move on. Keep the app open with the screen on.

## Metro, bus and train

Every sight has a Getting there block with its stations and a button that opens public transport directions in Google Maps. Each day has a Getting around block with the best rides, tickets and the way from the airport. These need signal only for the Google Maps button.

## History

The History page lists everything added, visited or removed. Go back to here returns your places to how they were right after that change. Visited marks stay.

## Walking together

To share visited marks and places between phones, make a free Firebase Realtime Database (console.firebase.google.com), choose Locked mode, and publish these rules:

```json
{
  "rules": {
    "trips": {
      "$code": {
        ".read": "$code.length >= 20",
        ".write": "$code.length >= 20"
      }
    }
  }
}
```

Paste the database address in the app under Places, Walking together, then tap Invite. The address and the trip code stay out of this repository. Anyone with the invite link can see and change the trip, so send it only to your group.

## Settings

The gear button opens Settings: theme (Barcelona, Light or Dark) and language (English, Spanish, German, Russian, Mandarin or Catalan). Both are saved on that phone only and never shared.

## Change it

- `places.js`: sights, opening hours, prices and tips
- `food.js`: places to eat, food shops, typical dishes and typical prices
- `CODE.md`: how the code works, and what is different from the Córdoba app
- The manual for making this app for another city is in the [Córdoba repository](https://github.com/iggor03/Cordoba/blob/main/MANUAL.md)
- `routes.js`: walking distances and street paths
- `es.js`, `de.js`, `ru.js`, `zh.js`, `ca.js`: texts in the other languages
- `guide.js` and the `.m4a` files: audio guides in English and Spanish
- `info.js`: the Info tab about the city and region
- `city-theme.js`: the Barcelona theme, its colours and logo
- `themes.js`: paints the map for the Barcelona and Dark themes
- `index.html`: the app

Map data © OpenStreetMap contributors (openstreetmap.org/copyright). Places to eat: © OpenStreetMap contributors (ODbL) and Cens de locals en planta baixa 2024, Ajuntament de Barcelona, Open Data BCN (CC BY 4.0). Walking routes by routing.openstreetmap.de. Map code: Leaflet.
