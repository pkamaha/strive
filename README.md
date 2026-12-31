# Strive • personal beta

On Windows, extract the ZIP and open index.html in a modern browser. Keep it at the same path. File storage varies by browser. For more reliable storage serve the folder on localhost (with Python installed, run py -m http.server 8080 --bind 127.0.0.1 and visit http://localhost:8080/index.html). For iPhone installation serve the files on a trusted HTTPS host, open index.html in Safari and choose Share → Add to Home Screen. No hosting or account included.

Entries live in browser local storage per device and origin. Clearing storage can erase them. Settings → Export backup regularly. Restore replaces all entries. Only import your own trusted backups. Keep these files private and outside the web folder. Anyone using the browser can open Progress.

Kitchen → Add groceries with cost 0 for supplies already at home. Add custom foods with complete serving macros. Stock is measured in the library unit. Cooking creates a separate finished food, and batch creation is permanent. Log portions in grams. Away meals skip inventory. Stock represents current balances even when viewing past dates. Dates follow Nairobi time. Targets apply across dates. Weekly averages count days with any food logged.

Includes Lucide icons under LICENSE-icons.

## Kitchen

Use Groceries to confirm receipt lines and Pantry for existing supplies. Check all quantities and totals. New products need a serving size and nutritional values. Receipt recognition runs locally using Tesseract.js v5 and tesseract.js-core with English fast data from @tesseract.js-data/eng (Apache 2.0, see ocr/LICENSE). The initial reader download requires internet. Images are not uploaded. Cook saves recipes and creates stock unless you select Eat it all now. Older batches lack storage and ingredient tracking metadata, so they appear as Prepared and previously tracked ingredients are inferred from current tracking. Export a backup before editing older data.
