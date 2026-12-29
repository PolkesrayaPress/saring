/* English user guidance. The route and order match help-content.js. */
export const GUIDE_EN=[
 {route:'vision',title:'01. Check a label manually',when:'Use this when you have a food package, drink bottle, seasoning or meal to check.',steps:[
  'Choose the food type: packaged food, packaged drink, ready-to-eat meal, raw ingredient, seasoning or complete recipe. This affects how SARING handles sodium values.',
  'For packaged items, read Nutrition Information and ingredients on the original package. Check the sodium amount in mg and whether it applies per serving or per 100 g/mL.',
  'Enter the name, sodium in mg, value basis, amount you will eat and any readable ingredients. Leave unknown numbers blank.',
  'For optional help from your own AI, copy the instructions in Check a food label, upload the photo to the AI service you choose and paste one complete JSON object. Check the draft against the original label. Enter a missing name yourself.',
  'Check the product name, sodium, basis, actual amount eaten and any additional values. An unknown value is not zero.',
  'Confirm only after matching the original label, then select Calculate and show result. You can prepare a daily plan before eating or a food record after eating, and must check the draft before saving. Use Check hidden sodium for ingredients and Calculate ingredients and portions for meals. The BPOM 10/2026 reference panel covers sodium label percentages and a beverage-only Nutri-Level simulation; read its conditions. Results are not automatically logged.'
 ],example:'A label shows 380 mg per serving and two servings per package. Enter 2 servings if you eat the entire package: 760 mg. One serving: 380 mg.',note:'A meal photo cannot establish its salt content. This page does not read photos automatically. Your own AI is optional, and its output must be checked against the original label.'},
 {route:'hidden',title:'02. Find hidden sodium sources',when:'Use this to identify salt and other possible sodium sources, including foods that do not taste salty.',steps:[
  'Read the package ingredient list and copy or type it into the text box. You do not need to copy the entire nutrition table.',
  'If you came from Check food, use Check hidden sodium to carry the ingredient text here.',
  'Select Find sodium sources. Look for salt, MSG, soy sauce, stock, sodium benzoate and additive names or codes.',
  'Read the Nutrition Information label for total sodium. Compare similar products if you want a lower-sodium option.'
 ],example:'Ingredients: flour, sugar, salt, MSG, soy sauce. SARING may identify several sources, but cannot determine the milligrams contributed by each ingredient.',note:'A detected ingredient does not automatically mean the product is harmful or high in sodium. Do not add MSG sodium again if the label total already includes it.'},
 {route:'calculator',title:'03. Calculate sodium',when:'Use this when you have a sodium value from a label or a matching food reference.',steps:[
  'Choose manual entry for a package label, or a suitable food reference. Check whether the food is raw or cooked.',
  'Enter sodium in mg and its basis. Select Per serving for 380 mg per serving, or Per 100 g for 250 mg per 100 g. Do not confuse grams of salt with milligrams of sodium.',
  'Enter the amount eaten and a matching unit: grams for per 100 g, mL for per 100 mL, or servings for per serving.',
  'To keep a personal portion example, weigh the edible part without the container or discarded parts. Record the food name and preparation, confirm and save. A photo is optional. A previous weight is an estimate until weighed again; a photo and weight do not provide sodium content.',
  'Record the source of the value, confirm the details and select Calculate.',
  'Read the result in mg of sodium. Do not invent missing values. Enter a food name before preparing a daily plan or food record. Recalculate and reconfirm if the amount or source changes.'
 ],example:'A food contains 500 mg sodium per 100 g. You use 50 g. The result is 250 mg sodium.',note:'TKPI, NutriSurvey and AndraFarm values requiring review are not automatically inserted. Use values you have checked.'},
 {route:'database',title:'04. Search the food database',when:'Use this to find sodium information for ingredients, foods and drinks.',steps:[
  'Open Food database and wait for built-in data to load. SARING includes 9,810 initial reference records and a Dayak food catalog. Search Central Kalimantan foods such as kalakai, bajei or segau, select the book edition and inspect whether sodium is listed. TKPI references are separate and do not fill calculations automatically.',
  'Search a food name in Indonesian or English. Similar spellings may be suggested. Check the actual type and preparation yourself.',
  'Filter by source when needed. Identically named foods may differ across sources.',
  'Read the sodium value, its basis, source and review status. Unknown is not zero.',
  'Use Calculate ingredients and portions for the amount eaten. If no result appears, try a more general name.'
 ],example:'Search nasi in TKPI and rice in USDA. Choose the entry that best matches your actual food, not simply the lowest value.',note:'This is a reference list, not a laboratory result for your food. The 9,810 records can include overlapping foods. For packaged products, search by name or barcode or photograph a barcode, then match the code and original label. The product catalog has no sodium values. Data import is for administrators.'},
 {route:'intelligence',title:'04a. Calculate ingredients and portions',when:'Use this to estimate a meal or ingredient for the amount you will eat.',steps:[
  'From Food database, open Calculate ingredients and portions. Search for a suitable food and inspect its source.',
  'Choose a whole-food reference or an ingredient breakdown. Do not count both the entire meal and its components.',
  'Choose a matching record and enter the weight or amount eaten. Select net edible weight if bones, skin and discarded parts were removed before weighing.',
  'For gross weight, enter an edible portion percentage from a suitable source. For example, 80% means only 80% of the weight is eaten. Do not apply it again to net weight.',
  'If you have not weighed the food, choose a suitable portion example. It is only an estimate. Confirm each ingredient.',
  'For an ingredient breakdown, include seasonings, sauces and broth consumed. Confirm completeness only when all items are included, then calculate. A result with unknown values is a known subtotal, not a complete total.'
 ],example:'Fish weighing 150 g gross, with 80% edible portion, yields 120 g net. At an illustrative 100 mg sodium per 100 g, the estimate is 120 mg. This is not a value for a specific fish.',note:'If any ingredient value is unknown or unverified, SARING can display only the sum of known values; the complete total cannot be established.'},
 {route:'compare',title:'05. Compare foods or drinks',when:'Use this when choosing between two comparable products before buying.',steps:[
  'Read sodium and serving size on both original labels.',
  'Use the same comparison basis, such as per 100 g or per 100 mL. Compare per serving only if the two serving sizes are the same.',
  'Enter both product names, sodium values on the same basis and their sources. Convert different label bases first.',
  'Confirm that product type, units and amounts are comparable. Select Compare to see the lower value and the difference.',
  'Also consider the amount you will consume, sugar, fat and other needs.'
 ],example:'Product A has 400 mg per 100 g; product B has 250 mg per 100 g. The difference is 150 mg at the same weight.',note:'Lower sodium does not automatically mean healthier in every respect. Do not compare a whole package to a single serving without matching amounts.'},
 {route:'recipe',title:'06. Reduce salt in a recipe',when:'Use this before cooking to explore changes to salt, soy sauce, sauces, stock or other ingredients.',steps:[
  'Add every sodium-containing ingredient, including the main ingredients. Choose a reference or enter a checked label value.',
  'Enter the ingredient name, sodium and its basis, unit, original and new amounts, and source. Use the same amounts if an ingredient is unchanged.',
  'A previously weighed personal portion can fill a new amount in grams when the food and preparation match. It remains an estimate; it does not change the original amount or sodium value.',
  'Enter original servings and, if different, new servings. Weigh the cooked edible dish separately before and after to calculate per 100 g; raw ingredient weights do not equal cooked weight.',
  'Include all ingredients without double counting. Leave unknown sodium blank. Confirm the sources and portions. The simulation assumes all ingredient sodium remains in the dish and portions are equal.',
  'Compare whole-recipe totals, per-serving values and cooked-food values separately. A lower total may not mean a lower value per serving. Only a complete, non-illustrative new recipe can be prepared as a one-serving draft for a plan or diary. Nothing is logged automatically.',
  'In Indonesian recipes, search by dish, ingredient or region, inspect the book and page, then import selected ingredient names. Complete their amounts, sources, sodium values and servings yourself.',
  'For practice, load the Bijak Garam example or a Central Kalimantan recipe, inspect the book amounts and fill the remaining values. A selected sodium reference does not fill the value automatically. Preservation recipes and some seasonings may not be imported.'
 ],example:'Built-in example: 2 g salt changes to 1 g salt plus 1 g MSG, while other ingredients remain at 1,470 mg. For four servings, the total changes from 2,256 to 1,986 mg, or from 564 to about 496.5 mg per serving.',note:'MSG contains sodium. This numerical simulation does not prove that taste stays the same. Do not reduce salt needed for preservation or fermentation without a validated food safety procedure. Potassium salt substitutes are not automatically suitable; ask a healthcare professional.'},
 {route:'budget',title:'07. Plan daily sodium',when:'Use this before eating to consider sodium already consumed and planned for today.',steps:[
  'Review today’s food diary and add known foods that are missing.',
  'Enter sodium already consumed in mg. A diary value may appear when every logged amount is known, but the diary can still omit foods. Confirm completeness only if all earlier intake was counted. Enter zero only when truly appropriate.',
  'Enter sodium per serving for the planned meal and the number of planned servings. If a previous result already covers the amount, use one serving to avoid counting twice.',
  'Calculate the plan. Read added sodium and the known subtotal. An estimated full total and comparison with the reference appear only when data is complete. Explore half- or quarter-portion scenarios as educational options.',
  'If the estimate approaches or exceeds the reference, consider another portion or compare products. Never enter zero just to hide unknown values.',
  'In Build a daily menu, choose a date and look up foods or recipes. Copy the name and source, then enter checked values, basis and amount. Choose meal time and food group, confirm and save.',
  'Review subtotals and the daily total. Confirm completeness only when foods, drinks and seasonings are included without double counting. A plan is not actual intake; use the diary after eating. Back up records before updating.',
  'The nutrient requirement panel shows sodium, potassium and chloride by age and sex under Permenkes 28/2019. Pregnancy and breastfeeding additions are separate. These are neither maximum limits nor personal targets and do not change the WHO reference used by the calculator.'
 ],example:'Recorded: 850 mg. Planned: one serving containing 760 mg. Estimated total: 1,610 mg, a difference of 390 mg from the 2,000 mg reference.',note:'WHO recommends less than 2,000 mg sodium per day for adults. This is not an allowance to use up, nor a personal target for children or people with certain medical conditions.'},
 {route:'umami',title:'08. Choose herbs and seasonings',when:'Use this for ideas to retain flavour while trying less salt.',steps:[
  'Search for an ingredient such as salt, soy sauce, MSG or garlic.',
  'Choose a realistic small change, such as measuring sauce with a spoon or using aromatics and spices.',
  'Check packaged seasoning labels; similar products can have different sodium values.',
  'Use Reduce salt in a recipe to explore numerical changes before applying them.'
 ],example:'Use a little less soy sauce in a stir-fry and add garlic, pepper or citrus as appropriate. Calculate any change using known sodium values.',note:'Herbs do not guarantee a specific sodium reduction. MSG still counts, and potassium salt substitutes are not automatically recommended.'},
 {route:'diary',title:'09. Keep a food diary',when:'Use this after eating or drinking to remember recorded sodium.',steps:[
  'Choose the consumption date and enter the food or drink name. Record sodium for the amount actually eaten, not the whole package if only part was consumed.',
  'Enter the source, such as a label or calculation. Leave an unavailable value blank; it is not zero.',
  'Save only after consuming the food. A prepared diary draft carries the name, amount and source but requires checking and confirmation before saving.',
  'Select a date in History to see recorded items. A day without records does not imply zero intake.',
  'Delete incorrect entries with confirmation and re-enter them. Back up regularly. Use one tab; if another tab changes the data, copy unsaved inputs and reload. In Recorded sodium trend, choose 7 or 30 days. Plans and actual records are separate; empty days and unknown values are not zero.'
 ],example:'After one serving of a drink containing 80 mg sodium, record its name, 80 mg and the label source. Avoid a duplicate diary entry.',note:'Records are kept only in the browser and are not medical records. Clearing site data can remove them.'},
 {route:'literacy',title:'10. Learn and take the nutrition quiz',when:'Use this alone, with family or in an education session to review sodium knowledge.',steps:[
  'Answer each true or false statement. There are 30 questions.',
  'Check your answers and read the score and explanations.',
  'Review errors before repeating the activity.',
  'In Explain in your own words, describe two actions before buying or cooking, then compare them with the reflection guidance.',
  'For an education session, manually enter pre- and post-education scores in Education assessment. The quiz does not automatically save participants’ scores.'
 ],example:'24 correct answers out of 30 yield a score of 24 ÷ 30 × 100 = 80 on a 0–100 scale.',note:'The quiz is an educational exercise, not a diagnostic or validated research instrument.'},
 {route:'family',title:'11. Healthy family habits',when:'Use this to choose simple changes to practise at home.',steps:[
  'Choose one specific action, such as measuring soy sauce before cooking or reading a label before buying.',
  'Add the goal and discuss when and how your family will do it.',
  'Mark it complete only after actually doing it.',
  'Delete outdated goals with confirmation. In the 30-day salt challenge, start today and mark only activities actually done. Missed days need not be filled later. Back up progress before an update.'
 ],example:'This week, measure soy sauce when stir-frying and compare sodium on two instant noodle labels.',note:'Do not enter family names or medical conditions. These reminders are not clinical monitoring.'},
 {route:'research',title:'12. Education assessment (for facilitators)',when:'Use this for a nutrition class or group learning activity. Other users may skip it.',steps:[
  'Give each participant a random code such as P001. Do not enter names, addresses, national ID numbers, phone numbers or medical conditions.',
  'Administer a pre-education and post-education quiz and calculate scores on a 0–100 scale.',
  'Enter code and scores, confirm that no identifying information was entered, then save.',
  'Review participant count and mean scores. Delete and correct an erroneous entry with confirmation.',
  'Download CSV for a spreadsheet or JSON for structured data. Keep the files safe.'
 ],example:'P001: pre-education score 60, post-education score 80. The summary shows the change and group mean scores.',note:'A score change does not by itself prove a health effect. Use reviewed instruments and methods for research conclusions.'},
 {route:'about',title:'Back up and restore records',when:'Use this before changing phone or browser or updating the application.',steps:[
  'Open Sources, privacy & backup and download a data backup.',
  'Keep it safe. It may include diary entries, family goals, education scores and additional data, and is not automatically encrypted.',
  'On another device, open SARING, choose the backup file, read the warning, confirm and restore.',
  'Restoring replaces all local records on the destination device. Check your records afterward.',
  'Do not delete all local data unless you intend to erase records. Back up first.'
 ],example:'To move records from a laptop to a phone, download the backup on the laptop, transfer it securely and restore it on the phone.',note:'Built-in food data need not be transferred. Records do not sync automatically across devices.'},
 {route:'faq',title:'Troubleshooting',when:'Read these steps when the application or a result does not look right.',steps:[
  'If the food list is incomplete, check connectivity, reload and wait for loading to finish. Contact the administrator if it still fails.',
  'If a label is unreadable, do not guess. Leave the value blank or find a verifiable source.',
  'For an implausible result, check mg versus g, per-serving versus per-100 g/mL basis, amount eaten and double counting.',
  'If the page looks outdated, close all SARING tabs and reopen when connected. Ask an administrator if needed. Back up before clearing site data.',
  'On a new device, restore a backup from the old one. Without a backup, old browser records may not be recoverable.'
 ],example:'If a 380 mg per-serving label was entered as 380 g, correct the unit from the package before calculating.',note:'For health symptoms or an individual sodium target, consult a healthcare professional. SARING is for education.'}
];

export const FAQ_EN=[
 ['What is SARING for?','SARING helps you identify sodium in foods and drinks, calculate portions, compare products and try using less salt in cooking. It does not diagnose or treat disease.'],
 ['How are salt and sodium different?','Sodium is a mineral found in table salt and other foods. About 5 g of salt corresponds to 2,000 mg sodium. WHO recommends less than this sodium amount per day for adults from all sources; individual needs differ.'],
 ['Is SARING free, and do I need an account?','SARING is free and its core functions need no account. If you choose another AI service, its own fees and terms apply.'],
 ['Can a food photo show its salt content precisely?','No. A photo may help read a label or identify ingredients, but amounts of salt, seasoning and portions often cannot be seen. Use label values, known weights or a suitable recipe.'],
 ['What if the label photo cannot be read?','Take a clearer, well-lit photo for your own AI service or type sodium and ingredient information yourself. Check food does not read the photo automatically. Enter the value from the label or use an AI service of your choice, then check the result.'],
 ['Do I need another AI service?','No. You can enter values from the label yourself. If you use an AI service, upload the photo yourself and check its draft against the original label before calculating.'],
 ['Do I need to provide my own database?','No. SARING loads 9,810 built-in food reference records. An additional packaged-product list has 9,266 searchable entries by name, brand or barcode, without sodium values. Check the label yourself.'],
 ['Why do foods with the same name have different values?','Sources, food types, preparation and measurements can differ. Choose the closest match. Do not average values or simply choose the lowest.'],
 ['What does “requires review” mean?','TKPI, NutriSurvey and AndraFarm values need further checking. You can view them as references, but SARING does not automatically enter them into calculations.'],
 ['What does “Unknown” mean?','Sodium is unavailable or cannot be confirmed. It is not zero. An unknown ingredient value means the meal total cannot be established.'],
 ['Is a product with MSG necessarily harmful?','No. MSG is one possible sodium source; its presence does not establish that the product is high in sodium. Check total sodium on the label and the amount consumed.'],
 ['Can I directly compare two products?','Yes, if their food types and value bases match, such as both per 100 g or equal-sized servings. Convert to the same basis first if needed.'],
 ['What about parts of food that are discarded?','Use net edible weight directly. If bones, skin or other discarded parts are included, apply a suitable edible portion percentage from an appropriate source.'],
 ['Does the 2,000 mg reference apply to everyone?','No. It is a general adult reference. Children and people with certain medical conditions need professional guidance. It is not a personal diet prescription.'],
 ['Is my data sent to a server?','Records and additional data stay in this device’s browser and are not sent to SARING servers. If you independently upload a photo to another AI service, that service’s privacy terms apply.'],
 ['Can I use it without internet?','Some functions are designed to work offline once all application files are saved on the device. The first visit needs internet. External AI help and the Montserrat font may need connectivity. Atlas photos may be available offline only after being loaded and saved. Offline capability of this candidate still needs runtime testing.'],
 ['Will records automatically appear on another phone?','No. Download a backup from the old device and restore it on the new one. Restoring replaces existing local data; read the confirmation.'],
 ['How do I record education session scores?','Use random participant codes and pre- and post-education scores on a 0–100 scale. Do not enter personal identifiers. Download results from Education assessment.'],
 ['What if I have a particular health condition?','Use SARING to understand food information, not to set treatment or a personal diet target. Ask a dietitian or healthcare professional about your needs.'],
 ['Where can I find developer information?','Select Developer at the top or scroll to the bottom of the page for the disclaimer, credits, module links and supporting information.']
];
