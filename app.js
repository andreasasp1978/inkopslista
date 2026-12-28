const byId = (id) => document.getElementById(id);
const storageKey = "inkopslista-v1";
const initialRoute = ["Frukt och grönt", "Bröd", "Kött och fisk", "Mejeri", "Skafferi", "Frys"];
const coopSections = {
  "Blommor": ["Blommor", "Tulpaner"],
  "Frukt och grönt": [],
  "Skafferi": ["Buljong", "Grönsaksbuljong", "Kryddor", "Svartpeppar"],
  "Ost, korv och kylda köttbullar": [
    "Fetaost", "Färskost", "Halloumi", "Hushållsost", "Mjukost", "Mozzarella",
    "Ost", "Parmesan", "Riven ost", "Salladsost", "Chorizo", "Falukkorv",
    "Grillkorv", "Korv", "Köttbullar", "Kylda köttbullar",
  ],
  "Konserverad fisk och pålägg": [
    "Ansjovis", "Kaviar", "Leverpastej", "Salami", "Sill", "Skinka", "Tonfisk på burk",
  ],
  "Förpackat kött, kyckling och bacon": [],
  "Fisk- och delikatessdisk": [
    "Gravad lax", "Kallrökt lax", "Lax", "Räkor", "Torsk", "Varmrökt lax",
  ],
  "Färdigmat och tårtor": [
    "Caesarsallad", "Kyld färdigrätt", "Färdigsallad", "Pastasallad", "Smörgåstårta", "Tårta",
  ],
  "Bröd": [],
  "Mejeri": ["Juice", "Äppeljuice"],
  "Dryck och chips": ["Chips", "Läsk", "Mineralvatten", "Saft"],
  "Hushållspapper och städ": [
    "Diskmedel", "Hushållspapper", "Rengöringsmedel", "Toalettpapper",
  ],
  "Frys": ["Fryst basilika", "Fryst dill", "Fryst persilja", "Frysta kryddor", "Pyttipanna"],
  "Hygien": ["Bindor", "Schampo", "Tamponger", "Tandkräm", "Tvål"],
  "Godis": ["Choklad", "Godis", "Lösgodis"],
};
const coopStore = { id: "coop-mellerud", name: "Coop Mellerud", route: Object.keys(coopSections) };
const previousIcaRoute = [
  "Blommor", "Frukt & grönt", "Skafferi", "Chark", "Ost", "Fisk", "Kött & fågel",
  "Bröd, kex & bageri", "Mejeri", "Baby", "Hälsa & Skönhet", "Städ & Disk",
  "Fryst", "Dryck", "Godis & snacks",
];
const icaStore = {
  id: "ica-kronan-mellerud",
  name: "ICA Supermarket Kronan",
  route: [
    "Blommor", "Frukt & grönt", "Skafferi", "Chark", "Ost", "Färdigmat & sallader",
    "Fisk", "Kött & fågel", "Bröd, kex & bageri", "Mejeri", "Baby", "Barn",
    "Hälsa & Skönhet", "Djur", "Städ & disk",
    "Fryst", "Dryck", "Godis & snacks",
  ],
};
const hemkopSections = {
  "Blommor": [],
  "Färdigmat": [],
  "Färska kryddor": ["Basilika", "Dill", "Färsk basilika", "Färsk dill", "Färsk persilja", "Koriander", "Persilja"],
  "Frukt och grönt": [],
  "Bröd": [],
  "Hushållspapper, ljus och servetter": ["Stearinljus", "Servetter", "Värmeljus"],
  "Kaffe, te och sylt": ["Kaffe", "Bryggkaffe", "Te", "Sylt", "Hallonsylt", "Jordgubbssylt"],
  "Mejeri, ägg och juice": ["Juice", "Äppeljuice", "Apelsinjuice"],
  "Taco": ["Salsa", "Tacoskal", "Tacokrydda", "Tacosås", "Tortillabröd"],
  "Barn": ["Barnschampo", "Barntandborste", "Barntandkräm"],
  "Förpackat kött, fågel, chark och röror": ["Skagenröra", "Räkröra"],
  "Fryst": ["Hamburgare", "Frysta hamburgare", "Fryst fisk", "Fryspizza", "Pytt i panna"],
  "Förpackad ost": [],
  "Manuell kött-, fisk-, ost- och delikatessdisk": [
    "Färsk fisk", "Färsk lax", "Färsk torsk", "Ost från delikatessdisken",
  ],
  "Konserver, kryddor och skafferi": ["Ansjovis", "Kaviar", "Sill", "Tonfisk på burk"],
  "Hygien": [],
  "Dryck": [],
  "Godis och snacks": ["Chips"],
  "Glass": ["Glass", "Vaniljglass", "Chokladglass", "Glasspinnar"],
};
const hemkopStore = { id: "hemkop-torget-mellerud", name: "Hemköp Torget", route: Object.keys(hemkopSections) };
const presetStores = [coopStore, icaStore, hemkopStore];
const hemkopDepartmentByIca = {
  "Frukt & grönt": "Frukt och grönt",
  "Färdigmat & sallader": "Färdigmat",
  "Bröd, kex & bageri": "Bröd",
  "Städ & disk": "Hushållspapper, ljus och servetter",
  "Mejeri": "Mejeri, ägg och juice",
  "Baby": "Barn",
  "Kött & fågel": "Förpackat kött, fågel, chark och röror",
  "Chark": "Förpackat kött, fågel, chark och röror",
  "Ost": "Förpackad ost",
  "Fisk": "Manuell kött-, fisk-, ost- och delikatessdisk",
  "Skafferi": "Konserver, kryddor och skafferi",
  "Hälsa & Skönhet": "Hygien",
  "Godis & snacks": "Godis och snacks",
};
const icaDepartmentByCoop = {
  "Frukt och grönt": "Frukt & grönt",
  "Ost, korv och kylda köttbullar": "Ost",
  "Konserverad fisk och pålägg": "Fisk",
  "Förpackat kött, kyckling och bacon": "Kött & fågel",
  "Fisk- och delikatessdisk": "Fisk",
  "Färdigmat och tårtor": "Färdigmat & sallader",
  "Bröd": "Bröd, kex & bageri",
  "Dryck och chips": "Dryck",
  "Hushållspapper och städ": "Städ & disk",
  "Frys": "Fryst",
  "Hygien": "Hälsa & Skönhet",
  "Godis": "Godis & snacks",
};
const icaExceptions = {
  "Chark": [
    "Bacon", "Chorizo", "Falukkorv", "Grillkorv", "Korv", "Köttbullar",
    "Kylda köttbullar", "Leverpastej", "Salami", "Skinka",
  ],
  "Skafferi": ["Tonfisk på burk"],
  "Bröd, kex & bageri": ["Smörgåstårta", "Tårta"],
  "Dryck": ["Apelsinjuice", "Juice", "Äppeljuice"],
  "Godis & snacks": ["Chips"],
};
const groceries = {
  "Frukt och grönt": [
    "Apelsin", "Avokado", "Banan", "Blomkål", "Blåbär", "Broccoli", "Champinjoner",
    "Citron", "Clementin", "Fänkål", "Gul lök", "Gurka", "Hallon", "Isbergssallad",
    "Jordgubbar", "Kiwi", "Körsbärstomater", "Lime", "Majskolvar", "Mango",
    "Morötter", "Paprika", "Plommon", "Potatis", "Purjolök", "Päron", "Ruccola",
    "Rödbetor", "Rödlök", "Sallad", "Sockerärter", "Spenat", "Sötpotatis",
    "Tomater", "Vindruvor", "Vitkål", "Vitlök", "Zucchini", "Äpple",
  ],
  "Bröd": [
    "Baguette", "Frallor", "Hamburgerbröd", "Kanelbullar", "Kex", "Knäckebröd",
    "Korvbröd", "Limpa", "Pitabröd", "Rostbröd", "Rågbröd", "Surdegsbröd",
    "Tortillabröd", "Tunnbröd",
  ],
  "Kött och fisk": [
    "Bacon", "Blandfärs", "Chorizo", "Falukkorv", "Fläskfilé", "Fläskkotlett",
    "Gravad lax", "Grillkorv", "Hel kyckling", "Kallrökt lax", "Kycklingfilé",
    "Kycklinglårfilé", "Köttbullar", "Köttfärs", "Lax", "Nötfärs", "Räkor",
    "Salami", "Sill", "Skinka", "Torsk", "Varmrökt lax",
  ],
  "Mejeri": [
    "Apelsinjuice", "Cottage cheese", "Crème fraîche", "Fetaost", "Filmjölk",
    "Färskost", "Grekisk yoghurt", "Grädde", "Gräddfil", "Halloumi", "Havredryck",
    "Havredryck till kaffe", "Hushållsost", "Jäst", "Kvarg", "Laktosfri mjölk",
    "Lättmjölk", "Matlagningsgrädde", "Mellanmjölk", "Mjölk", "Mjukost",
    "Mozzarella", "Ost", "Parmesan", "Riven ost", "Salladsost", "Smör",
    "Standardmjölk", "Vaniljyoghurt", "Vispgrädde", "Yoghurt", "Ägg",
  ],
  "Skafferi": [
    "Bakpulver", "Basmatiris", "Bulgur", "Bönor", "Couscous", "Dijonsenap",
    "Flingor", "Glutenfri mjölmix", "Glutenfri pasta",
    "Havregryn", "Honung", "Jasminris", "Jordnötssmör", "Kaffe", "Kakao",
    "Ketchup", "Kikärter", "Kokosmjölk", "Kondenserad mjölk", "Krossade tomater",
    "Lasagneplattor", "Linguine", "Majs på burk", "Makaroner", "Majsstärkelse",
    "Majonnäs", "Mjöl", "Mjölmix", "Müsli", "Nudlar", "Oliver", "Olivolja",
    "Pasta", "Pastasås", "Penne", "Pesto", "Rapsolja", "Ris", "Röda linser",
    "Salt", "Senap", "Soja", "Socker", "Spaghetti", "Ströbröd", "Sylt",
    "Tacokrydda", "Tacosås", "Te", "Tomatpuré", "Tonfisk på burk", "Vetemjöl",
  ],
  "Frys": [
    "Fiskpinnar", "Fryst broccoli", "Fryst falafel", "Fryst kycklingfilé", "Fryst lax", "Fryst pizza",
    "Fryst torsk", "Frysta blåbär", "Frysta bär", "Frysta grönsaker", "Frysta hallon",
    "Frysta köttbullar", "Frysta räkor", "Frysta ärtor", "Glass", "Potatisklyftor",
    "Pommes frites", "Sommargrönsaker", "Vitlöksbaguette", "Wokgrönsaker",
  ],
  "Baby": ["Barnmat", "Blöjor", "Välling", "Våtservetter"],
  "Barn": ["Barnschampo", "Barntandborste", "Barntandkräm"],
  "Djur": ["Hundmat", "Hundgodis", "Kattmat", "Kattsand"],
};
const normalize = (value) => value.trim().normalize("NFC").toLocaleLowerCase("sv");
const icaDepartments = new Map(Object.entries(icaExceptions)
  .flatMap(([department, names]) => names.map((name) => [normalize(name), department])));
const groceryCatalog = new Map(Object.entries(groceries)
  .flatMap(([category, names]) => names.map((name) => [normalize(name), { name, category }])));
const coopDepartments = new Map();
for (const [department, names] of Object.entries(coopSections)) {
  for (const name of names) {
    const key = normalize(name);
    coopDepartments.set(key, department);
    if (!groceryCatalog.has(key)) groceryCatalog.set(key, { name, category: department });
  }
}
const hemkopDepartments = new Map();
for (const [department, names] of Object.entries(hemkopSections)) {
  for (const name of names) {
    const key = normalize(name);
    hemkopDepartments.set(key, department);
    if (!groceryCatalog.has(key)) groceryCatalog.set(key, { name, category: department });
  }
}
const grocerySuggestions = [...groceryCatalog.values()]
  .sort((a, b) => a.name.localeCompare(b.name, "sv"));
const defaultState = {
  stores: [{ id: "default", name: "Min butik", route: initialRoute }, ...presetStores],
  selected: "default",
  items: [],
};

function showError(message, target = byId("error")) {
  target.textContent = message;
  target.hidden = false;
}

let state = defaultState;
try {
  const saved = localStorage.getItem(storageKey);
  if (saved) state = JSON.parse(saved);
  const missingPresets = presetStores.filter((preset) =>
    !state.stores.some((store) => store.id === preset.id));
  const stores = state.stores.map((store) => {
    const usesPreviousIcaRoute = store.id === icaStore.id &&
      store.route.length === previousIcaRoute.length &&
      store.route.every((department, index) => department === previousIcaRoute[index]);
    return usesPreviousIcaRoute ? { ...store, route: icaStore.route } : store;
  });
  state = { ...state, stores: [...stores, ...missingPresets] };
} catch {
  showError("Det gick inte att läsa den sparade listan.");
}

function save(next, error = byId("error")) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    showError("Det gick inte att spara på enheten. Försök igen.", error);
    return false;
  }
  state = next;
  error.hidden = true;
  return true;
}

const activeStore = () => state.stores.find((store) => store.id === state.selected);

function catalogKey(name) {
  const key = normalize(name);
  return groceryCatalog.has(key) ? key : normalize(withoutQuantity(name));
}

function withoutQuantity(name) {
  return itemParts(name).name;
}

const numberText = "(?:\\d{1,3}(?:[ \\u00a0\\u202f]\\d{3})+|\\d+)(?:[,.]\\d+|/\\d+)?";
const amountText = `${numberText}(?:\\s*[–-]\\s*${numberText})?`;
const unitText = "(?:kg|g|hg|mg|liter|l|ml|dl|cl|st|stycken|paket|pkt|burkar?|förp\\.?|förpackningar?|pås[ae]r?|flaskor?|flaska|msk|tsk|knipp[ea]n?|nypor?|nypa|klyftor?|klyfta)";
const leadingQuantity = new RegExp(`^(${amountText}(?:\\s*[x×]\\s*${amountText})?(?:\\s*${unitText}\\b\\.?)?|[½¼¾](?:\\s*${unitText}\\b)?)(?:\\s*[x×])?\\s+(.+)$`, "iu");
const trailingQuantity = new RegExp(`^(.+?)(?:\\s*[-–—]\\s*|\\s+)(?:\\((${amountText}\\s*${unitText}\\.?)\\)|(${amountText}\\s*${unitText}\\.?))$`, "iu");

function itemParts(text) {
  const original = text.trim();
  if (groceryCatalog.has(normalize(original))) return { name: original, quantity: "" };
  const leading = original.match(leadingQuantity);
  if (leading) return { name: leading[2].trim(), quantity: leading[1] };
  const trailing = original.match(trailingQuantity);
  if (trailing) return { name: trailing[1].trim(), quantity: trailing[2] || trailing[3] };
  return { name: original, quantity: "" };
}

function itemDepartment(name, category, store) {
  const key = catalogKey(name);
  if (category && category === rememberedDepartment(name, store)) return category;
  const standard = groceryCatalog.get(key)?.category;
  const coop = coopDepartments.get(key) ??
    (standard === "Kött och fisk" ? "Förpackat kött, kyckling och bacon" : standard);
  const ica = icaDepartments.get(key) ?? icaDepartmentByCoop[coop] ?? coop;
  const hemkop = hemkopDepartments.get(key) ?? hemkopDepartmentByIca[ica] ?? ica;
  const storeDepartments = { [coopStore.id]: coop, [icaStore.id]: ica, [hemkopStore.id]: hemkop };
  const preferred = storeDepartments[store.id] ?? standard;
  const routeMatch = (value) => value && store.route.find((entry) => normalize(entry) === normalize(value));
  if (category && [standard, coop, ica, hemkop].includes(category)) {
    return routeMatch(preferred) || routeMatch(category) || "";
  }
  return routeMatch(category) || "";
}

function rememberedDepartment(name, store) {
  const learned = store.learnedDepartments;
  const key = catalogKey(name);
  const category = learned && Object.hasOwn(learned, key) ? learned[key].category : "";
  return store.route.includes(category) ? category : "";
}

function departmentSuggestion(name, store) {
  const known = groceryCatalog.get(catalogKey(name));
  return rememberedDepartment(name, store) || itemDepartment(name, known?.category, store);
}

function storesWithChoices(choices) {
  if (!choices.length) return state.stores;
  const store = activeStore();
  const learnedDepartments = { ...store.learnedDepartments };
  for (const { name, category } of choices) {
    const key = catalogKey(name);
    if (category && key) learnedDepartments[key] = { name: withoutQuantity(name), category };
    else delete learnedDepartments[key];
  }
  return state.stores.map((entry) => entry.id === store.id ? { ...store, learnedDepartments } : entry);
}
const nameInput = byId("name");
const categoryInput = byId("category");
const suggestions = byId("suggestions");
const routeDialog = byId("route-dialog");
const importDialog = byId("import-dialog");
const addDialog = byId("add-dialog");
let clearedItems = [];
let suggestedCategory = false;
let manualCategory = false;
const collapsedDepartments = new Set();

let reviewedItems = [];

function clearSuggestions() {
  suggestions.replaceChildren();
  suggestions.hidden = true;
}

function resetSuggestedCategory() {
  if (suggestedCategory) categoryInput.value = "";
  suggestedCategory = false;
}

nameInput.addEventListener("input", () => {
  resetSuggestedCategory();
  clearSuggestions();
  const query = normalize(nameInput.value);
  if (query.length < 2) return;

  const store = activeStore();
  const remembered = rememberedDepartment(nameInput.value, store);
  if (remembered && !manualCategory) {
    categoryInput.value = remembered;
    suggestedCategory = true;
  }
  const learnedSuggestions = Object.entries(store.learnedDepartments || {})
    .filter(([key, { category }]) => !groceryCatalog.has(key) && store.route.includes(category))
    .map(([, item]) => item);
  const available = [...grocerySuggestions, ...learnedSuggestions];
  const startsWithQuery = ({ name }) => normalize(name).startsWith(query);
  const matches = [
    ...available.filter(startsWithQuery),
    ...available.filter((entry) => !startsWithQuery(entry) && normalize(entry.name).includes(query)),
  ].slice(0, 6);
  for (const { name } of matches) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    const title = document.createElement("span");
    title.textContent = name;
    button.append(title);
    const department = departmentSuggestion(name, store);
    if (department) {
      const subtitle = document.createElement("small");
      subtitle.textContent = department;
      button.append(subtitle);
    }
    button.addEventListener("click", () => {
      nameInput.value = name;
      manualCategory = false;
      if (department) {
        categoryInput.value = department;
        suggestedCategory = true;
      }
      clearSuggestions();
      nameInput.focus();
    });
    item.append(button);
    suggestions.append(item);
  }
  suggestions.hidden = matches.length === 0;
});

byId("add").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !suggestions.hidden) {
    clearSuggestions();
    nameInput.focus();
  }
});

categoryInput.addEventListener("change", () => {
  suggestedCategory = false;
  manualCategory = true;
});

function renderStore() {
  manualCategory = false;
  const store = activeStore();
  byId("store").replaceChildren(...state.stores.map((entry) => new Option(entry.name, entry.id)));
  byId("store").value = store.id;
  byId("store-current").textContent = store.name;
  byId("store-name").value = store.name;
  byId("departments").value = store.route.join("\n");
  const category = byId("category");
  const previous = category.value;
  category.replaceChildren(new Option("Utan avdelning", ""),
    ...store.route.map((name) => new Option(name, name)));
  category.value = store.route.includes(previous) ? previous : "";
  clearSuggestions();
}

function icon(name, className = "icon") {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", className);
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", `#i-${name}`);
  svg.append(use);
  return svg;
}

function departmentIcon(category) {
  const name = normalize(category);
  if (/frukt|grönt|grönsak|färska kryddor|blommor/.test(name)) return "leaf";
  if (/mejeri|ost|ägg/.test(name)) return "milk";
  if (/frys|glass/.test(name)) return "snow";
  if (/kött|fågel|fisk|chark|delikatess/.test(name)) return "fish";
  if (/bröd|bageri/.test(name)) return "bread";
  if (/dryck/.test(name)) return "bottle";
  if (/skafferi|konserv|taco|kaffe/.test(name)) return "jar";
  return "bag";
}

function itemText(text) {
  const { name, quantity } = itemParts(text);
  const title = document.createElement("span");
  title.className = "item-name";
  title.textContent = name;
  const amount = document.createElement("span");
  amount.className = "quantity";
  amount.textContent = quantity;
  return [title, amount];
}

function row(item) {
  const li = document.createElement("li");
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = item.done;
  checkbox.dataset.id = item.id;
  label.append(checkbox, ...itemText(item.name));
  li.append(label);
  return li;
}

function renderItems() {
  const items = byId("items");
  const pending = state.items.filter((item) => !item.done);
  const completed = state.items.filter((item) => item.done);
  const store = activeStore();
  const groups = new Map([...store.route, ""].map((department) => [department, []]));
  for (const item of pending) {
    groups.get(itemDepartment(item.name, item.category, store)).push(item);
  }
  items.replaceChildren();
  byId("count").textContent = `${completed.length} av ${state.items.length} plockade`;
  byId("remaining-count").textContent = pending.length === 1 ? "1 vara" : `${pending.length} varor`;
  const progress = byId("progress");
  progress.max = state.items.length || 1;
  progress.value = completed.length;
  byId("percent").textContent = `${Math.round(100 * completed.length / progress.max)} %`;
  const empty = byId("empty");
  empty.hidden = pending.length > 0;
  empty.toggleAttribute("data-complete", completed.length > 0);
  byId("empty-title").textContent = completed.length ? "Allt är plockat" : "Listan är tom";
  byId("empty-text").textContent = completed.length
    ? "Under Plockat kan du återställa eller rensa varor."
    : "Lägg till en vara eller importera en lista.";
  for (const [category, group] of groups) {
    if (!group.length) continue;
    const section = document.createElement("details");
    section.className = "department card";
    const sectionKey = JSON.stringify([store.id, category]);
    section.open = !collapsedDepartments.has(sectionKey);
    section.addEventListener("toggle", () => {
      if (section.open) collapsedDepartments.delete(sectionKey);
      else collapsedDepartments.add(sectionKey);
    });
    const summary = document.createElement("summary");
    const heading = document.createElement("h3");
    heading.textContent = category || "Övrigt";
    const remaining = document.createElement("span");
    remaining.className = "department-count";
    remaining.textContent = group.length;
    remaining.setAttribute("aria-label", `${group.length} kvar`);
    const list = document.createElement("ul");
    list.className = "item-list";
    list.append(...group.map(row));
    summary.append(icon(departmentIcon(category)), heading, remaining, icon("chevron"));
    section.append(summary, list);
    items.append(section);
  }
  byId("done").replaceChildren(...completed.map(row));
  byId("done-section").hidden = !completed.length;
  byId("done-count").textContent = `Plockat (${completed.length})`;
  if (!completed.length) byId("done-section").open = false;
}

byId("store").addEventListener("change", (event) => {
  resetSuggestedCategory();
  save({ ...state, selected: event.target.value });
  renderStore();
  renderItems();
});

byId("manage-route").addEventListener("click", () => {
  const store = activeStore();
  byId("store-name").value = store.name;
  byId("departments").value = store.route.join("\n");
  byId("route-error").hidden = true;
  byId("route-title").textContent = "Butiksvarv";
  delete byId("route").dataset.newStore;
  routeDialog.showModal();
});

byId("close-route").addEventListener("click", () => routeDialog.close());
byId("open-add").addEventListener("click", () => {
  byId("add-error").hidden = true;
  addDialog.showModal();
  nameInput.focus();
});
byId("close-add").addEventListener("click", () => addDialog.close());

const importText = byId("import-text");
const importPreview = byId("import-preview");
const importConfirm = byId("import-confirm");
const importError = byId("import-error");

function resetImportPreview() {
  reviewedItems = [];
  importPreview.replaceChildren();
  byId("import-results").hidden = true;
  byId("import-bottom").hidden = true;
  importError.hidden = true;
}

byId("open-import").addEventListener("click", () => {
  resetImportPreview();
  importDialog.showModal();
});
byId("close-import").addEventListener("click", () => importDialog.close());
importText.addEventListener("input", resetImportPreview);

byId("import-form").addEventListener("submit", (event) => {
  event.preventDefault();
  resetImportPreview();
  const store = activeStore();
  const headings = new Set(state.stores.flatMap((entry) => entry.route.map(normalize)));
  ["inköpslista", "handlingslista", "varor"].forEach((heading) => headings.add(heading));
  for (const rawLine of importText.value.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (/^#{1,6}\s|^[-*_]{3,}$|^(?:\s*\|.*\|\s*)$/u.test(line)) continue;
    const name = line.replace(/^(?:[-*+•]|\d+[.)])\s+/u, "")
      .replace(/^(?:\[[ xX]\]|[☐☑✓])\s*/u, "").replace(/\*\*/gu, "").trim();
    if (!name || name.endsWith(":") || headings.has(normalize(name))) continue;
    const category = departmentSuggestion(name, store);
    reviewedItems.push({ name, category });
  }
  if (!reviewedItems.length) {
    showError("Jag hittade inga varurader. Klistra in en vara per rad.", importError);
    return;
  }
  for (const item of reviewedItems) {
    const row = document.createElement("li");
    const preview = document.createElement("div");
    preview.className = "preview-item";
    const mark = document.createElement("span");
    mark.className = "preview-mark";
    mark.append(icon("check"));
    const text = document.createElement("div");
    const [title, amount] = itemText(item.name);
    const department = document.createElement("select");
    department.setAttribute("aria-label", `Avdelning för ${item.name}`);
    department.append(new Option("Övrigt", ""), ...store.route.map((name) => new Option(name, name)));
    department.value = item.category;
    department.addEventListener("change", () => {
      item.category = department.value;
      item.manual = true;
    });
    text.append(title, department);
    preview.append(mark, text, amount);
    row.append(preview);
    importPreview.append(row);
  }
  byId("import-results").hidden = false;
  byId("import-bottom").hidden = false;
  byId("import-count").textContent = `${reviewedItems.length} hittade`;
  byId("import-confirm-text").textContent = reviewedItems.length === 1 ? "Lägg till 1 vara" : `Lägg till ${reviewedItems.length} varor`;
  byId("import-preview-title").scrollIntoView?.({ block: "nearest" });
});

importConfirm.addEventListener("click", () => {
  if (!reviewedItems.length) return;
  const imported = reviewedItems.map(({ name, category }) => ({ name, category, id: crypto.randomUUID(), done: false }));
  const stores = storesWithChoices(reviewedItems.filter((item) => item.manual));
  if (save({ ...state, stores, items: [...state.items, ...imported] }, importError)) {
    importText.value = "";
    resetImportPreview();
    renderItems();
    importDialog.close();
  }
});

byId("new-store").addEventListener("click", () => {
  const name = byId("store-name");
  name.value = "";
  name.focus();
  byId("route").dataset.newStore = "true";
  byId("route-title").textContent = "Nytt butiksvarv";
});

byId("route").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = byId("store-name").value.trim();
  const route = [...new Set(byId("departments").value.split("\n").map((line) => line.trim()).filter(Boolean))];
  if (!name || !route.length) {
    showError("Ange ett butiksnamn och minst en avdelning.", byId("route-error"));
    return;
  }
  const creating = event.currentTarget.dataset.newStore === "true";
  const id = creating ? crypto.randomUUID() : state.selected;
  const store = creating ? { id, name, route } : { ...activeStore(), name, route };
  const stores = creating ? [...state.stores, store] :
    state.stores.map((entry) => entry.id === id ? store : entry);
  if (save({ ...state, stores, selected: id }, byId("route-error"))) {
    resetSuggestedCategory();
    renderStore();
    renderItems();
    routeDialog.close();
  }
});

byId("add").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = byId("name");
  const name = input.value.trim();
  if (!name) return;
  const item = { id: crypto.randomUUID(), name, category: categoryInput.value, done: false };
  const stores = storesWithChoices(manualCategory || (!suggestedCategory && item.category) ? [item] : []);
  if (save({ ...state, stores, items: [...state.items, item] }, byId("add-error"))) {
    input.value = "";
    if (manualCategory) categoryInput.value = "";
    manualCategory = false;
    resetSuggestedCategory();
    clearSuggestions();
    renderItems();
    addDialog.close();
  }
});

for (const list of [byId("items"), byId("done")]) {
  list.addEventListener("change", (event) => {
    const checkbox = event.target;
    const visibleInputs = () => [...list.querySelectorAll("input")]
      .filter((input) => !input.closest("details:not([open])"));
    const index = visibleInputs().indexOf(checkbox);
    const items = state.items.map((item) => item.id === checkbox.dataset.id
      ? { ...item, done: checkbox.checked } : item);
    if (save({ ...state, items })) {
      renderItems();
      const remaining = visibleInputs();
      const fallback = list === byId("done") && !byId("done-section").hidden
        ? byId("done-section").querySelector("summary")
        : byId("list-title");
      (remaining[Math.min(index, remaining.length - 1)] || fallback).focus({ preventScroll: true });
    } else {
      checkbox.checked = !checkbox.checked;
    }
  });
}

byId("clear").addEventListener("click", () => {
  const removed = state.items.flatMap((item, index) => item.done ? [{ item, index }] : []);
  if (save({ ...state, items: state.items.filter((item) => !item.done) })) {
    clearedItems = removed;
    renderItems();
    byId("undo-panel").hidden = false;
    byId("notice").textContent = removed.length === 1 ? "1 vara rensad" : `${removed.length} varor rensade`;
    byId("undo").focus({ preventScroll: true });
  }
});

byId("undo").addEventListener("click", () => {
  const items = [...state.items];
  for (const { item, index } of clearedItems) items.splice(index, 0, item);
  if (save({ ...state, items })) {
    clearedItems = [];
    byId("undo-panel").hidden = true;
    renderItems();
    byId("done-section").open = true;
    byId("done-section").querySelector("summary").focus();
  }
});

renderStore();
renderItems();

async function enableOffline() {
  const status = byId("offline");
  status.textContent = "Förbereder offline-läge…";
  try {
    const registration = await navigator.serviceWorker.register("./sw.js");
    const ready = () => {
      status.textContent = "Redo offline";
      status.dataset.ready = "";
    };
    if (registration.active) {
      ready();
      return;
    }
    const worker = registration.installing || registration.waiting;
    worker?.addEventListener("statechange", () => {
      if (worker.state === "redundant" && !registration.active) {
        status.textContent = "Offline-läget kunde inte förberedas";
      }
    });
    await navigator.serviceWorker.ready;
    ready();
  } catch {
    status.textContent = "Offline-läget kunde inte förberedas";
  }
}

if (location.protocol !== "file:" && "serviceWorker" in navigator) enableOffline();
else byId("offline").textContent = "Offline-stöd kräver HTTPS eller localhost";
