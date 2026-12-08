// Transparent cut-outs of each category's first pack, used in the product page banners.
import snack_food from "@/assets/packs/pack-snack-food.png.asset.json";
import soaps_and_detergents from "@/assets/packs/pack-soaps-and-detergents.png.asset.json";
import dairy_products from "@/assets/packs/pack-dairy-products.png.asset.json";
import frozen_foods from "@/assets/packs/pack-frozen-foods.png.asset.json";
import sauce_soups_and_condiments from "@/assets/packs/pack-sauce-soups-and-condiments.png.asset.json";
import confectionary from "@/assets/packs/pack-confectionary.png.asset.json";
import teas_and_coffees from "@/assets/packs/pack-teas-and-coffees.png.asset.json";
import other from "@/assets/packs/pack-other.png.asset.json";
export const packCutouts: Record<string, string> = {"snack-food": snack_food.url, "soaps-and-detergents": soaps_and_detergents.url, "dairy-products": dairy_products.url, "frozen-foods": frozen_foods.url, "sauce-soups-and-condiments": sauce_soups_and_condiments.url, "confectionary": confectionary.url, "teas-and-coffees": teas_and_coffees.url, "other": other.url};
