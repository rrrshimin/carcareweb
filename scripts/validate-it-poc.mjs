/**
 * IT preview validation (13 product routes + /it/blog hub + 46 guides).
 * Requires dist-it-preview from build:it-preview.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const previewDir = path.join(root, "dist-it-preview");

const IT_PRODUCT_PATHS = [
  "/it",
  "/it/app-manutenzione-auto",
  "/it/storico-manutenzione-auto",
  "/it/app-storico-manutenzione-auto",
  "/it/registro-manutenzione-auto",
  "/it/promemoria-manutenzione-auto",
  "/it/condividere-storico-manutenzione-auto",
  "/it/come-funziona-carcare-diary",
  "/it/gestione-manutenzione-flotte",
  "/it/app-manutenzione-flotte",
  "/it/gestione-flotta-piccole-imprese",
  "/it/manutenzione-flotte-autonoleggio",
  "/it/storico-manutenzione-auto-concessionari",
];

const IT_GUIDE_PATHS = [
  "/it/blog",
  "/it/blog/quando-cambiare-olio-motore",
  "/it/blog/quando-cambiare-liquido-refrigerante",
  "/it/blog/quando-cambiare-pastiglie-freni",
  "/it/blog/perche-la-macchina-non-parte",
  "/it/blog/checklist-manutenzione-auto",
  "/it/blog/manutenzione-auto-per-chilometraggio",
  "/it/blog/cosa-inserire-storico-manutenzione-auto",
  "/it/blog/quando-controllare-pressione-pneumatici",
  "/it/blog/spia-motore-accesa-cosa-significa",
  "/it/blog/quando-cambiare-liquido-freni",
  "/it/blog/quali-liquidi-auto-controllare",
  "/it/blog/checklist-acquisto-auto-usata",
  "/it/blog/quando-cambiare-filtro-olio",
  "/it/blog/quando-cambiare-filtro-carburante",
  "/it/blog/quando-cambiare-liquido-servosterzo",
  "/it/blog/quando-cambiare-olio-cambio",
  "/it/blog/quando-fare-convergenza-auto",
  "/it/blog/quando-cambiare-dischi-freno",
  "/it/blog/quando-cambiare-filtro-abitacolo",
  "/it/blog/quando-cambiare-batteria-auto",
  "/it/blog/quando-cambiare-filtro-aria-motore",
  "/it/blog/quando-cambiare-lampadine-fari-auto",
  "/it/blog/quando-cambiare-cinghia-servizi-auto",
  "/it/blog/quando-cambiare-ammortizzatori-auto",
  "/it/blog/quando-cambiare-candele-auto",
  "/it/blog/quando-cambiare-cinghia-distribuzione",
  "/it/blog/quando-cambiare-pneumatici-auto",
  "/it/blog/quando-cambiare-spazzole-tergicristallo",
  "/it/blog/ogni-quanti-chilometri-invertire-pneumatici",
  "/it/blog/quando-controllare-aria-condizionata-auto",
  "/it/blog/perche-freni-auto-fischiano",
  "/it/blog/usura-irregolare-pneumatici-cause",
  "/it/blog/batteria-auto-si-scarica-continuamente",
  "/it/blog/odore-bruciato-auto-cause",
  "/it/blog/odore-benzina-auto-cause",
  "/it/blog/come-registrare-manutenzione-auto",
  "/it/blog/organizzare-storico-manutenzione-auto",
  "/it/blog/preparare-auto-viaggio-lungo",
  "/it/blog/perdita-liquido-refrigerante-auto",
  "/it/blog/perche-auto-perde-olio",
  "/it/blog/perche-motore-auto-si-surriscalda",
  "/it/blog/auto-tira-da-un-lato-cause",
  "/it/blog/perche-auto-vibra-cause",
  "/it/blog/auto-consuma-piu-carburante-cause",
  "/it/blog/perche-volante-auto-vibra",
  "/it/blog/fumo-bianco-scarico-auto",
];

const IT_PATHS = [...IT_PRODUCT_PATHS, ...IT_GUIDE_PATHS];

const FAQ_EXPECT = {
  "/it": 8,
  "/it/app-manutenzione-auto": 6,
  "/it/storico-manutenzione-auto": 6,
  "/it/app-storico-manutenzione-auto": 6,
  "/it/registro-manutenzione-auto": 6,
  "/it/promemoria-manutenzione-auto": 6,
  "/it/condividere-storico-manutenzione-auto": 6,
  "/it/come-funziona-carcare-diary": 7,
  "/it/gestione-manutenzione-flotte": 7,
  "/it/app-manutenzione-flotte": 7,
  "/it/gestione-flotta-piccole-imprese": 6,
  "/it/manutenzione-flotte-autonoleggio": 6,
  "/it/storico-manutenzione-auto-concessionari": 6,
};

const ALLOWED_IT_BLOG = new Set(IT_GUIDE_PATHS);

let failed = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error(`FAIL: ${msg}`);
    failed++;
  } else {
    console.log(`PASS: ${msg}`);
  }
}

function htmlFor(p) {
  return path.join(previewDir, ...p.slice(1).split("/"), "index.html");
}

function unpublishedItBlogLinks(html) {
  const found = new Set();
  const re = /\/it\/blog(?:\/[a-z0-9-]+)?/g;
  let match;
  while ((match = re.exec(html))) {
    const href = match[0];
    if (!ALLOWED_IT_BLOG.has(href)) found.add(href);
  }
  return [...found];
}

assert(IT_PRODUCT_PATHS.length === 13, "manifest expects 13 IT product URLs");
assert(IT_GUIDE_PATHS.length === 47, "expects /it/blog hub + 46 guides");

const titles = new Set();
const h1s = new Set();

for (const p of IT_PATHS) {
  const file = htmlFor(p);
  assert(fs.existsSync(file), `static HTML exists for ${p}`);
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, "utf8");
  assert(html.includes('lang="it"'), `${p}: lang=it`);
  assert(html.includes('data-ssg="it-preview"'), `${p}: data-ssg=it-preview`);
  assert(/noindex/i.test(html), `${p}: noindex present`);
  assert(html.includes('data-seo="it-preview-noindex"'), `${p}: preview noindex marker`);
  assert(html.includes(`https://www.carcarediary.com${p}`), `${p}: canonical`);
  assert(html.includes("application/ld+json"), `${p}: JSON-LD`);
  assert(/<h1[\s>]/i.test(html), `${p}: H1`);
  const unpublished = unpublishedItBlogLinks(html);
  assert(unpublished.length === 0, `${p}: no unpublished /it/blog slugs (${unpublished.join(", ")})`);
  assert(!html.includes('href="/blog/how-to-'), `${p}: no leftover EN how-to hrefs`);
  assert(!html.includes("## SEO"), `${p}: no editorial SEO heading`);
  assert(!html.includes("## CTAs"), `${p}: no editorial CTA heading`);
  assert(!html.includes("<!-- CTA_PRIMARIA"), `${p}: no CTA_PRIMARIA comments`);
  assert(!html.includes("[Insertar CTA"), `${p}: no CTA placeholders`);
  assert(!html.includes("illimitat"), `${p}: no unlimited Pro wording`);
}

for (const p of IT_PRODUCT_PATHS) {
  const html = fs.readFileSync(htmlFor(p), "utf8");
  const faqCount = (html.match(/"@type":"Question"/g) || []).length;
  const expected = FAQ_EXPECT[p];
  assert(faqCount === expected, `${p}: ${expected} FAQ JSON-LD questions (got ${faqCount})`);
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
  assert(Boolean(title), `${p}: title present`);
  if (title) {
    assert(!titles.has(title), `${p}: unique title`);
    titles.add(title);
  }
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, "").trim();
  assert(Boolean(h1), `${p}: H1 text`);
  if (h1) {
    assert(!h1s.has(h1), `${p}: unique H1`);
    h1s.add(h1);
  }
}

const GUIDE_FAQ_EXPECT = {
  "/it/blog/quando-controllare-pressione-pneumatici": 7,
  "/it/blog/quando-cambiare-ammortizzatori-auto": 7,
  "/it/blog/auto-tira-da-un-lato-cause": 7,
};

for (const p of IT_GUIDE_PATHS.slice(1)) {
  const html = fs.readFileSync(htmlFor(p), "utf8");
  const faqCount = (html.match(/"@type":"Question"/g) || []).length;
  const expectedFaqs = GUIDE_FAQ_EXPECT[p] ?? 6;
  assert(faqCount === expectedFaqs, `${p}: ${expectedFaqs} FAQ JSON-LD questions (got ${faqCount})`);
  assert(html.includes("Scarica gratis") || html.includes("data-guide-cta"), `${p}: CTA present`);
  assert(!html.includes("/it/blog/how-to-"), `${p}: no unpublished IT guide slugs`);
  assert(!html.includes('"datePublished":"2026-04-30"'), `${p}: no invented datePublished default`);
  assert(!html.includes('"dateModified":"2026-08-06"'), `${p}: no invented dateModified default`);
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
  assert(Boolean(title), `${p}: title present`);
  if (title) {
    assert(!titles.has(title), `${p}: unique title`);
    titles.add(title);
  }
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, "").trim();
  assert(Boolean(h1), `${p}: H1 text`);
  if (h1) {
    assert(!h1s.has(h1), `${p}: unique H1`);
    h1s.add(h1);
  }
}

const oil = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-olio-motore"), "utf8");
const oilSafety = oil.search(/pressione dell(?:['’]|&#x27;|&apos;)olio/i);
const oilCta = oil.indexOf("data-guide-cta");
assert(oilSafety !== -1 && oilCta !== -1 && oilSafety < oilCta, `${"/it/blog/quando-cambiare-olio-motore"}: oil-pressure warning before CTA`);

const coolant = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-liquido-refrigerante"), "utf8");
const coolantSafety = coolant.search(/tappo/i);
const coolantCta = coolant.indexOf("data-guide-cta");
assert(coolantSafety !== -1 && coolantCta !== -1 && coolantSafety < coolantCta, `${"/it/blog/quando-cambiare-liquido-refrigerante"}: hot-cap warning before CTA`);

const pads = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-pastiglie-freni"), "utf8");
const padsSafety = pads.search(/sfregamento metallico|spazio di frenata/i);
const padsCta = pads.indexOf("data-guide-cta");
assert(padsSafety !== -1 && padsCta !== -1 && padsSafety < padsCta, `${"/it/blog/quando-cambiare-pastiglie-freni"}: grinding/stopping warning before CTA`);

const checklist = fs.readFileSync(htmlFor("/it/blog/checklist-manutenzione-auto"), "utf8");
assert(/olio/i.test(checklist), `${"/it/blog/checklist-manutenzione-auto"}: oil category`);
assert(/pneumatic/i.test(checklist) || /gomme/i.test(checklist), `${"/it/blog/checklist-manutenzione-auto"}: tires category`);
assert(/fren/i.test(checklist), `${"/it/blog/checklist-manutenzione-auto"}: brakes category`);

const mileage = fs.readFileSync(htmlFor("/it/blog/manutenzione-auto-per-chilometraggio"), "utf8");
assert(/<table/i.test(mileage), `${"/it/blog/manutenzione-auto-per-chilometraggio"}: mileage table`);
const mileageRows = (mileage.match(/<tr/gi) || []).length;
assert(mileageRows >= 16, `${"/it/blog/manutenzione-auto-per-chilometraggio"}: 15 data rows (+ header) (got ${mileageRows} tr)`);

const history = fs.readFileSync(htmlFor("/it/blog/cosa-inserire-storico-manutenzione-auto"), "utf8");
assert(/olio/i.test(history), `${"/it/blog/cosa-inserire-storico-manutenzione-auto"}: example cards`);

const fluids = fs.readFileSync(htmlFor("/it/blog/quali-liquidi-auto-controllare"), "utf8");
assert(/<table/i.test(fluids), `${"/it/blog/quali-liquidi-auto-controllare"}: fluids table`);
const fluidRows = (fluids.match(/<tr/gi) || []).length;
assert(fluidRows >= 8, `${"/it/blog/quali-liquidi-auto-controllare"}: 7 data rows (+ header) (got ${fluidRows} tr)`);
const fluidsSafety = fluids.search(/tappo/i);
const fluidsCta = fluids.indexOf("data-guide-cta");
assert(fluidsSafety !== -1 && fluidsCta !== -1 && fluidsSafety < fluidsCta, `${"/it/blog/quali-liquidi-auto-controllare"}: hot-cap warning before CTA`);
assert(/non guidare/i.test(fluids) || /frenata/i.test(fluids), `${"/it/blog/quali-liquidi-auto-controllare"}: braking warning`);

const brakeFluid = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-liquido-freni"), "utf8");
const bfSafety = brakeFluid.search(/non continuare a guidare|non continuare/i);
const bfCta = brakeFluid.indexOf("data-guide-cta");
assert(bfSafety !== -1 && bfCta !== -1 && bfSafety < bfCta, `${"/it/blog/quando-cambiare-liquido-freni"}: unsafe-braking warning before CTA`);
assert(/DOT 5/i.test(brakeFluid), `${"/it/blog/quando-cambiare-liquido-freni"}: DOT 5 distinction`);

const oilFilter = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-filtro-olio"), "utf8");
const ofSafety = oilFilter.search(/pressione dell(?:['’]|&#x27;|&apos;)olio/i);
const ofCta = oilFilter.indexOf("data-guide-cta");
assert(ofSafety !== -1 && ofCta !== -1 && ofSafety < ofCta, `${"/it/blog/quando-cambiare-filtro-olio"}: oil-pressure warning before CTA`);

const fuelFilter = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-filtro-carburante"), "utf8");
const ffSafety = fuelFilter.search(/infiammabil|alta pressione/i);
const ffCta = fuelFilter.indexOf("data-guide-cta");
assert(ffSafety !== -1 && ffCta !== -1 && ffSafety < ffCta, `${"/it/blog/quando-cambiare-filtro-carburante"}: fuel-system warning before CTA`);

const checkEngine = fs.readFileSync(htmlFor("/it/blog/spia-motore-accesa-cosa-significa"), "utf8");
const ceSafety = checkEngine.search(/lampegg|insicur/i);
const ceCta = checkEngine.indexOf("data-guide-cta");
assert(ceSafety !== -1 && ceCta !== -1 && ceSafety < ceCta, `${"/it/blog/spia-motore-accesa-cosa-significa"}: flashing/safety warning before CTA`);

const usedCar = fs.readFileSync(htmlFor("/it/blog/checklist-acquisto-auto-usata"), "utf8");
assert(/carrozzeria/i.test(usedCar) && /abitacolo/i.test(usedCar), `${"/it/blog/checklist-acquisto-auto-usata"}: inspection sections`);
const usedH3 = (usedCar.match(/<h3[\s>]/gi) || []).length;
assert(usedH3 >= 27, `${"/it/blog/checklist-acquisto-auto-usata"}: 27 checks as h3 (got ${usedH3})`);
const usedSafety = usedCar.search(/tappo/i);
const usedCta = usedCar.indexOf("data-guide-cta");
assert(usedSafety !== -1 && usedCta !== -1 && usedSafety < usedCta, `${"/it/blog/checklist-acquisto-auto-usata"}: hot-cap warning before CTA`);

const tirePressure = fs.readFileSync(htmlFor("/it/blog/quando-controllare-pressione-pneumatici"), "utf8");
assert(/TPMS/i.test(tirePressure), `${"/it/blog/quando-controllare-pressione-pneumatici"}: TPMS mentioned`);
assert(!/GPS/i.test(tirePressure), `${"/it/blog/quando-controllare-pressione-pneumatici"}: no GPS claim`);

const psFluid = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-liquido-servosterzo"), "utf8");
const psSafety = psFluid.search(/sterzo/i);
const psCta = psFluid.indexOf("data-guide-cta");
assert(psSafety !== -1 && psCta !== -1 && psSafety < psCta, `${"/it/blog/quando-cambiare-liquido-servosterzo"}: steering warning before CTA`);
assert(/EPS|elettric/i.test(psFluid) && /idraulic/i.test(psFluid), `${"/it/blog/quando-cambiare-liquido-servosterzo"}: HPS vs EPS`);

const trans = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-olio-cambio"), "utf8");
const transSafety = trans.search(/slitta|trazione|innesta/i);
const transCta = trans.indexOf("data-guide-cta");
assert(transSafety !== -1 && transCta !== -1 && transSafety < transCta, `${"/it/blog/quando-cambiare-olio-cambio"}: drivetrain warning before CTA`);
assert(/CVT/i.test(trans) && /DSG|doppia frizione|DCT/i.test(trans), `${"/it/blog/quando-cambiare-olio-cambio"}: transmission types`);

const align = fs.readFileSync(htmlFor("/it/blog/quando-fare-convergenza-auto"), "utf8");
const alignSafety = align.search(/instabil|fermati/i);
const alignCta = align.indexOf("data-guide-cta");
assert(alignSafety !== -1 && alignCta !== -1 && alignSafety < alignCta, `${"/it/blog/quando-fare-convergenza-auto"}: stability warning before CTA`);
assert(/equilibrat/i.test(align) || /bilanciament/i.test(align), `${"/it/blog/quando-fare-convergenza-auto"}: alignment vs balancing`);

const rotors = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-dischi-freno"), "utf8");
const rotSafety = rotors.search(/non continuare a guidare|metallo/i);
const rotCta = rotors.indexOf("data-guide-cta");
assert(rotSafety !== -1 && rotCta !== -1 && rotSafety < rotCta, `${"/it/blog/quando-cambiare-dischi-freno"}: braking warning before CTA`);
assert(/spessore/i.test(rotors), `${"/it/blog/quando-cambiare-dischi-freno"}: minimum thickness`);

const battery = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-batteria-auto"), "utf8");
const batSafety = battery.search(/alternatore|ricarica/i);
const batCta = battery.indexOf("data-guide-cta");
assert(batSafety !== -1 && batCta !== -1 && batSafety < batCta, `${"/it/blog/quando-cambiare-batteria-auto"}: charging-system warning before CTA`);

const cabin = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-filtro-abitacolo"), "utf8");
assert(/antipolline|abitacolo/i.test(cabin), `${"/it/blog/quando-cambiare-filtro-abitacolo"}: cabin filter terms`);

const engAir = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-filtro-aria-motore"), "utf8");
assert(/aspirazione|polvere/i.test(engAir), `${"/it/blog/quando-cambiare-filtro-aria-motore"}: engine air filter`);

const headlights = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-lampadine-fari-auto"), "utf8");
const hlSafety = headlights.search(/visibilit|buio|non funzion/i);
const hlCta = headlights.indexOf("data-guide-cta");
assert(hlSafety !== -1 && hlCta !== -1 && hlSafety < hlCta, `${"/it/blog/quando-cambiare-lampadine-fari-auto"}: lighting warning before CTA`);
assert(/alogen/i.test(headlights) && /HID|xenon|xeno/i.test(headlights) && /LED/i.test(headlights), `${"/it/blog/quando-cambiare-lampadine-fari-auto"}: halogen/HID/LED`);

const serpentine = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-cinghia-servizi-auto"), "utf8");
const serpSafety = serpentine.search(/surriscald|sterzo|fermati/i);
const serpCta = serpentine.indexOf("data-guide-cta");
assert(serpSafety !== -1 && serpCta !== -1 && serpSafety < serpCta, `${"/it/blog/quando-cambiare-cinghia-servizi-auto"}: belt/overheating/steering warning before CTA`);
assert(/distribuzione/i.test(serpentine) && /alternatore/i.test(serpentine), `${"/it/blog/quando-cambiare-cinghia-servizi-auto"}: not timing belt; accessories`);

const shocks = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-ammortizzatori-auto"), "utf8");
const shockSafety = shocks.search(/instabil|fermati/i);
const shockCta = shocks.indexOf("data-guide-cta");
assert(shockSafety !== -1 && shockCta !== -1 && shockSafety < shockCta, `${"/it/blog/quando-cambiare-ammortizzatori-auto"}: suspension warning before CTA`);
assert(/montant/i.test(shocks), `${"/it/blog/quando-cambiare-ammortizzatori-auto"}: struts vs shocks`);
assert((shocks.match(/<tr[\s>]/gi) || []).length >= 6, `${"/it/blog/quando-cambiare-ammortizzatori-auto"}: decision table`);

const plugs = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-candele-auto"), "utf8");
const plugSafety = plugs.search(/mancat|catalizzatore|lampegg/i);
const plugCta = plugs.indexOf("data-guide-cta");
assert(plugSafety !== -1 && plugCta !== -1 && plugSafety < plugCta, `${"/it/blog/quando-cambiare-candele-auto"}: misfire warning before CTA`);
assert(/48\.000|48000/.test(plugs) && /iridio|platino/i.test(plugs), `${"/it/blog/quando-cambiare-candele-auto"}: material intervals`);

const timing = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-cinghia-distribuzione"), "utf8");
const timingSafety = timing.search(/interferenza|intervallo|fermati|registro/i);
const timingCta = timing.indexOf("data-guide-cta");
assert(timingSafety !== -1 && timingCta !== -1 && timingSafety < timingCta, `${"/it/blog/quando-cambiare-cinghia-distribuzione"}: overdue-belt warning before CTA`);
assert(/catena/i.test(timing) && /interferenza/i.test(timing), `${"/it/blog/quando-cambiare-cinghia-distribuzione"}: belt vs chain; interference`);

const tires = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-pneumatici-auto"), "utf8");
const tireSafety = tires.search(/rigonfiament|non continuare|non continu/i);
const tireCta = tires.indexOf("data-guide-cta");
assert(tireSafety !== -1 && tireCta !== -1 && tireSafety < tireCta, `${"/it/blog/quando-cambiare-pneumatici-auto"}: bulge warning before CTA`);
assert(/1[,.]6\s*mm/i.test(tires) && /3\s*mm/i.test(tires), `${"/it/blog/quando-cambiare-pneumatici-auto"}: tread depth guidance`);

const wipers = fs.readFileSync(htmlFor("/it/blog/quando-cambiare-spazzole-tergicristallo"), "utf8");
const wiperSafety = wipers.search(/visibilit|fermati/i);
const wiperCta = wipers.indexOf("data-guide-cta");
assert(wiperSafety !== -1 && wiperCta !== -1 && wiperSafety < wiperCta, `${"/it/blog/quando-cambiare-spazzole-tergicristallo"}: visibility warning before CTA`);
assert(/spazzol/i.test(wipers) && /tergicristallo/i.test(wipers), `${"/it/blog/quando-cambiare-spazzole-tergicristallo"}: wiper terms`);

const rotate = fs.readFileSync(htmlFor("/it/blog/ogni-quanti-chilometri-invertire-pneumatici"), "utf8");
assert(/inversion/i.test(rotate), `${"/it/blog/ogni-quanti-chilometri-invertire-pneumatici"}: inversione`);
assert(/FWD|anteriore/i.test(rotate) && /AWD|integrale/i.test(rotate), `${"/it/blog/ogni-quanti-chilometri-invertire-pneumatici"}: drivetrain table`);
assert((rotate.match(/<tr[\s>]/gi) || []).length >= 3, `${"/it/blog/ogni-quanti-chilometri-invertire-pneumatici"}: drivetrain table rows`);

const ac = fs.readFileSync(htmlFor("/it/blog/quando-controllare-aria-condizionata-auto"), "utf8");
assert(/abitacolo|antipolline/i.test(ac), `${"/it/blog/quando-controllare-aria-condizionata-auto"}: cabin filter`);
assert(/refrigerant|refrigerante/i.test(ac), `${"/it/blog/quando-controllare-aria-condizionata-auto"}: refrigerant`);

const squeak = fs.readFileSync(htmlFor("/it/blog/perche-freni-auto-fischiano"), "utf8");
const squeakSafety = squeak.search(/metallo|non continuare|fermati/i);
const squeakCta = squeak.indexOf("data-guide-cta");
assert(squeakSafety !== -1 && squeakCta !== -1 && squeakSafety < squeakCta, `${"/it/blog/perche-freni-auto-fischiano"}: brake warning before CTA`);

const uneven = fs.readFileSync(htmlFor("/it/blog/usura-irregolare-pneumatici-cause"), "utf8");
const unevenSafety = uneven.search(/rigonfiament|tele visibil|non continuare/i);
const unevenCta = uneven.indexOf("data-guide-cta");
assert(unevenSafety !== -1 && unevenCta !== -1 && unevenSafety < unevenCta, `${"/it/blog/usura-irregolare-pneumatici-cause"}: structural-damage warning before CTA`);
assert((uneven.match(/<tr[\s>]/gi) || []).length >= 7, `${"/it/blog/usura-irregolare-pneumatici-cause"}: 7-pattern wear table`);

const dying = fs.readFileSync(htmlFor("/it/blog/batteria-auto-si-scarica-continuamente"), "utf8");
assert(/3.?5 anni|3-5 anni/i.test(dying), `${"/it/blog/batteria-auto-si-scarica-continuamente"}: typical battery life`);
assert(/50\s*mA/i.test(dying), `${"/it/blog/batteria-auto-si-scarica-continuamente"}: parasitic-draw reference`);
assert(/alternatore/i.test(dying), `${"/it/blog/batteria-auto-si-scarica-continuamente"}: battery vs alternator`);
assert(!/GPS/i.test(dying), `${"/it/blog/batteria-auto-si-scarica-continuamente"}: no GPS claim`);

const burning = fs.readFileSync(htmlFor("/it/blog/odore-bruciato-auto-cause"), "utf8");
const burnSafety = burning.search(/fumo|ferma l(?:['’]|&#x27;|&apos;)auto|spegni il motore/i);
const burnCta = burning.indexOf("data-guide-cta");
assert(burnSafety !== -1 && burnCta !== -1 && burnSafety < burnCta, `${"/it/blog/odore-bruciato-auto-cause"}: fire/smoke warning before CTA`);
assert(burning.includes("/it/blog/perche-auto-perde-olio"), `${"/it/blog/odore-bruciato-auto-cause"}: oil-leak IT link`);
assert(burning.includes("/it/blog/perche-motore-auto-si-surriscalda"), `${"/it/blog/odore-bruciato-auto-cause"}: overheating IT link`);

const gasSmell = fs.readFileSync(htmlFor("/it/blog/odore-benzina-auto-cause"), "utf8");
const gasSafety = gasSmell.search(/abitacolo|incendio|spegni il motore/i);
const gasCta = gasSmell.indexOf("data-guide-cta");
assert(gasSafety !== -1 && gasCta !== -1 && gasSafety < gasCta, `${"/it/blog/odore-benzina-auto-cause"}: fuel/fire warning before CTA`);
assert(/non legge|non è uno scanner|non legge direttamente/i.test(gasSmell), `${"/it/blog/odore-benzina-auto-cause"}: no OBD-read claim`);

const track = fs.readFileSync(htmlFor("/it/blog/come-registrare-manutenzione-auto"), "utf8");
assert(/chilometraggio/i.test(track) && /data/i.test(track), `${"/it/blog/come-registrare-manutenzione-auto"}: date + mileage`);
assert(!/illimitat/i.test(track), `${"/it/blog/come-registrare-manutenzione-auto"}: no unlimited Pro wording`);

const keep = fs.readFileSync(htmlFor("/it/blog/organizzare-storico-manutenzione-auto"), "utf8");
assert(/storico/i.test(keep), `${"/it/blog/organizzare-storico-manutenzione-auto"}: records terms`);

const trip = fs.readFileSync(htmlFor("/it/blog/preparare-auto-viaggio-lungo"), "utf8");
assert(/pressione|freni|liquidi/i.test(trip), `${"/it/blog/preparare-auto-viaggio-lungo"}: pre-trip checks`);

const coolantLeak = fs.readFileSync(htmlFor("/it/blog/perdita-liquido-refrigerante-auto"), "utf8");
const coolantLeakSafety = coolantLeak.search(/tappo|caldo|ustion|fermati/i);
const coolantLeakCta = coolantLeak.indexOf("data-guide-cta");
assert(coolantLeakSafety !== -1 && coolantLeakCta !== -1 && coolantLeakSafety < coolantLeakCta, `${"/it/blog/perdita-liquido-refrigerante-auto"}: hot-cap warning before CTA`);

const oilLeak = fs.readFileSync(htmlFor("/it/blog/perche-auto-perde-olio"), "utf8");
const oilLeakSafety = oilLeak.search(/pressione dell(?:['’]|&#x27;|&apos;)olio|spia rossa/i);
const oilLeakCta = oilLeak.indexOf("data-guide-cta");
assert(oilLeakSafety !== -1 && oilLeakCta !== -1 && oilLeakSafety < oilLeakCta, `${"/it/blog/perche-auto-perde-olio"}: oil-pressure warning before CTA`);
assert((oilLeak.match(/<tr[\s>]/gi) || []).length >= 6, `${"/it/blog/perche-auto-perde-olio"}: 6-fluid identification table`);
assert(/liquido freni|freni/i.test(oilLeak), `${"/it/blog/perche-auto-perde-olio"}: brake-fluid safety row`);

const overheat = fs.readFileSync(htmlFor("/it/blog/perche-motore-auto-si-surriscalda"), "utf8");
const overheatSafety = overheat.search(/tappo|caldo|fermati|spegni/i);
const overheatCta = overheat.indexOf("data-guide-cta");
assert(overheatSafety !== -1 && overheatCta !== -1 && overheatSafety < overheatCta, `${"/it/blog/perche-motore-auto-si-surriscalda"}: overheating warning before CTA`);
assert(/complet|fredd/i.test(overheat), `${"/it/blog/perche-motore-auto-si-surriscalda"}: fully cold, not a fixed timer`);

const pulling = fs.readFileSync(htmlFor("/it/blog/auto-tira-da-un-lato-cause"), "utf8");
const pullingSafety = pulling.search(/fermati|frenat|non prosegu/i);
const pullingCta = pulling.indexOf("data-guide-cta");
assert(pullingSafety !== -1 && pullingCta !== -1 && pullingSafety < pullingCta, `${"/it/blog/auto-tira-da-un-lato-cause"}: pull/brake warning before CTA`);
assert(!/lascia(?:re)? il volante in (?:coda|traffico|marcia)/i.test(pulling), `${"/it/blog/auto-tira-da-un-lato-cause"}: no release-wheel-in-traffic advice`);

const shaking = fs.readFileSync(htmlFor("/it/blog/perche-auto-vibra-cause"), "utf8");
const shakingSafety = shaking.search(/fermati|fren|sterz|ruota/i);
const shakingCta = shaking.indexOf("data-guide-cta");
assert(shakingSafety !== -1 && shakingCta !== -1 && shakingSafety < shakingCta, `${"/it/blog/perche-auto-vibra-cause"}: vibration warning before CTA`);

const fuelEco = fs.readFileSync(htmlFor("/it/blog/auto-consuma-piu-carburante-cause"), "utf8");
assert(/non .*calcolatore automatico|non .*lettore OBD|non considerare CarCare Diary un lettore/i.test(fuelEco), `${"/it/blog/auto-consuma-piu-carburante-cause"}: no auto fuel/OBD claim`);

const steerShake = fs.readFileSync(htmlFor("/it/blog/perche-volante-auto-vibra"), "utf8");
const steerSafety = steerShake.search(/fermati|impatto|fren/i);
const steerCta = steerShake.indexOf("data-guide-cta");
assert(steerSafety !== -1 && steerCta !== -1 && steerSafety < steerCta, `${"/it/blog/perche-volante-auto-vibra"}: steering warning before CTA`);

const whiteSmoke = fs.readFileSync(htmlFor("/it/blog/fumo-bianco-scarico-auto"), "utf8");
const smokeSafety = whiteSmoke.search(/fermati|surriscald|refrigerante/i);
const smokeCta = whiteSmoke.indexOf("data-guide-cta");
assert(smokeSafety !== -1 && smokeCta !== -1 && smokeSafety < smokeCta, `${"/it/blog/fumo-bianco-scarico-auto"}: persistent-smoke warning before CTA`);
assert(/condens/i.test(whiteSmoke), `${"/it/blog/fumo-bianco-scarico-auto"}: cold condensation vs persistent smoke`);

assert(true, "preview checks complete (production dist/it is validated separately)");

if (failed) {
  console.error(`\nvalidate-it-poc: ${failed} failure(s).`);
  process.exit(1);
}
console.log("\nvalidate-it-poc: all checks passed.");
