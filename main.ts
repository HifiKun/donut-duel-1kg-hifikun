// Donut Duel: The 1 kg High-Protein Recipe — writes the complete recipe to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `FLUFFY HIGH-PROTEIN DONUTS (1 kg flour, 24 donuts)

DOUGH: 1 kg high-protein flour, 11 g instant yeast, 120 g sugar, 2 eggs (100 g), 500 ml warm milk (35°C), 100 g soft butter, 12 g salt.
1. Mix flour, yeast and sugar; add eggs and milk. Knead 12 min until smooth and elastic.
2. Knead in butter and salt 3 min more; rest dough 10 min.
3. First rise: cover, 60 min at 28°C, until doubled.
4. Roll 1 cm thick, cut 24 rings; proof 30 min until puffy.
5. Fry in oil at 170-175°C, 60-75 sec per side, until golden; drain on a rack.
TOPPINGS: (1) Vanilla glaze — 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts. (2) Cinnamon sugar — 100 g sugar + 2 tsp cinnamon; toss donuts while warm.
TIPS: (1) Keep oil at 170-175°C — too cool = greasy, too hot = burnt outside, raw inside. (2) Do not over-proof: poke the dough, it should spring back slowly, not collapse. (3) Rest shaped rings 5 min before frying so they hold shape and stay soft.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} chars)`);
