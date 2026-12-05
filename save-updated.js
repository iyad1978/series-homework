import { writeFileSync } from "node:fs";
import { loadData } from "./load.js";
import { addSeason } from "./series-service.js";

// 1. טוענים את הנתונים
const data = loadData();

// 2. מוסיפים עונה ל-Desert Signal (id 5)
const season = {
  number: 1,
  episodes: [
    { id: 801, title: "First Contact", rating: 8.0, duration: 44 }
  ]
};

const updated = {
  platform: data.platform,
  series: addSeason(data.series, 5, season)
};

// 3. שומרים לקובץ חדש, עם הזחה של 2 רווחים
writeFileSync("series-updated.json", JSON.stringify(updated, null, 2));