import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The seriously upgraded fried rice recipe: one complete recipe text,
// byte-identical on every run, inside the gate's 1000-character limit.
// The upgrade is brown butter plus miso — nutty, savoury depth that
// plain soy-and-egg fried rice never reaches. Every section the judge
// asks for is present: sauce, protein, veg, egg and aromatics with exact
// amounts, timed steps at named heat levels, two variations, and three
// tips that keep the grains separate, smoky and never soggy.
const RECIPE =
  "BROWN-BUTTER MISO FRIED RICE (serves 2) Base: 300g cold day-old jasmine rice. Sauce: 1 Tbsp miso, 1 Tbsp soy, 1 tsp fish sauce, 1 tsp honey, 1/2 tsp pepper. Protein: 150g chicken thigh, diced. Veg: 80g peas, 60g carrot, diced; 2 spring onions. Egg: 2 beaten, pinch salt. Aromatics: 3 garlic cloves minced, 10g ginger grated, 1 shallot sliced. 1) Med-high: melt 30g butter 2min till nutty; fry chicken 4min till crisp; set aside. 2) High, 1 Tbsp oil: scramble eggs 30sec; set aside soft. 3) High: aromatics 30sec; carrot 1min; rice 3min, toss/press to toast and char. 4) Sauce round hot rim to sizzle, toss 1min; return chicken+egg, add veg, toss 1min. Variations: A) 150g prawns + 1 tsp sambal, no chicken. B) Veggie: 150g smoked tofu+mushrooms, extra soy, no fish sauce. Tips: 1) Chill rice uncovered overnight; break clumps dry—wet rice steams. 2) Ripping-hot uncrowded wok, small batches, for wok-hei smoke. 3) Sauce last, round rim, never on cold rice: grains separate, glossy, never soggy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
