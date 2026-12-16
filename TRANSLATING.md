# Translating Comfort Zone Card

Thank you for helping! The card picks its language from your Home Assistant profile language. Languages available now: English, Deutsch, Русский.

You don't need to be a programmer: a translation is one text file. You can even do it entirely on github.com without installing anything.

## Add a new language

1. **Find your language code.** It is the code Home Assistant uses, usually two letters: `fr`, `uk`, `pl`, `nl`, `es`… For regional variants use the full code in lower case, e.g. `pt-br` or `zh-hans`.
2. **Copy the English file.** Copy [`src/translations/en.ts`](src/translations/en.ts) to `src/translations/<code>.ts`, e.g. `src/translations/fr.ts`.
3. **Translate the texts in quotes.** Change only the text on the right side, inside the quotes:

   ```ts
   heat_up: "Turn up the heating",        // before
   heat_up: "Augmentez le chauffage",     // after
   ```

   Do not change the keys on the left (`heat_up`), the numbers in `status` (`"-2"`, `"1"`…) or the braces and commas.
4. **Rename the variable** at the top and bottom of the file from `en` to your code (use `_` instead of `-`, e.g. `pt_br`), and set `language` to the language's own name, e.g. `"Français"`.
5. **Register the file** in [`src/translations/index.ts`](src/translations/index.ts): add an `import` line and add the code to `TRANSLATIONS`:

   ```ts
   import fr from "./fr";
   // …
   export const TRANSLATIONS: Record<string, Translation> = {
     en,
     de,
     ru,
     fr,
   };
   ```

   For a regional variant write the key in quotes: `"pt-br": pt_br,`.
6. **Open a pull request.** The checks tell you if a text is missing or empty. If you edited on github.com, GitHub offers to create the pull request for you.

To **fix or improve** an existing translation, just edit that language's file and open a pull request.

## What the sections are

| Section | Where it appears | Tips |
|---|---|---|
| `card` | Labels on the card: axis labels of the target (Hot / Cold / Dry / Humid), "Outdoor", "Dew point", "Show history"… | Axis labels are shown in CAPITALS and should be short (one word). |
| `recommendations` | The tips under the readings | Short and imperative, like a friendly instruction: "Air the room", not "You should consider airing the room". Keys starting with `out_` are about going outside. |
| `status` | The status in the card header: `<temperature> <and> <humidity>` | See below. |
| `editor` | Field labels in the visual card editor | |
| `options` | Choices in the editor's dropdowns (comfort standard, season, layout) | Keep the standard names (DIN, GOST, ASHRAE…) as they are. |

### The status in words

The header combines a temperature word and a humidity word: **"Cool and dry"**, **"Hot and very humid"**. When the humidity is fine, only the temperature word is shown: **"Comfortable"**, **"Warm"**.

- `temperature` words start with a capital letter: they begin the phrase.
- `humidity` words are lower case: they follow `and`.
- `-2` / `2` mean far outside the comfort zone, `-1` / `1` slightly outside, `0` comfortable.

Check that your three pieces read naturally together, e.g. in German "Kühl und trocken", in Russian "Прохладно и сухо". If your language needs a different word order, mention it in the pull request.

## Check your translation

If you have Node.js installed:

```bash
npm install
npm test           # fails if a text is missing or empty
npm run typecheck  # fails if a key is missing or misspelled
npm run build
```

To see the card in your language without Home Assistant, serve the repository folder with any static web server (for example `python3 -m http.server`) and open:

```
http://localhost:8000/demo/screens.html?card=rooms&lang=fr
```

`card` can be `single`, `side`, `rooms`, `outdoor`, `notarget` or `history`. Look out for texts that are too long for the card.

---

# Как перевести карточку (кратко по-русски)

1. Скопируйте [`src/translations/en.ts`](src/translations/en.ts) в `src/translations/<код>.ts`, где код — это код языка в Home Assistant (`uk`, `pl`, `fr`…).
2. Переведите только текст в кавычках справа. Ключи слева, числа в `status`, скобки и запятые не меняйте.
3. Переименуйте переменную `en` в код языка и укажите в `language` самоназвание языка («Українська»).
4. Добавьте файл в [`src/translations/index.ts`](src/translations/index.ts): строку `import` и код в `TRANSLATIONS`.
5. Откройте pull request. Проверки подскажут, если какой-то строки не хватает.

Слова статуса собираются во фразу «<температура> <и> <влажность>», например «Прохладно и сухо». Слова температуры пишутся с заглавной буквы, слова влажности — со строчной. Проверить вид карточки можно на странице `demo/screens.html?card=rooms&lang=<код>`.
