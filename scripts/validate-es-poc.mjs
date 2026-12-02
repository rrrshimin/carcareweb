/**
 * ES preview validation (13 product routes + /es/blog hub + 46 guides).
 * Requires dist-es-preview from build:es-preview.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const previewDir = path.join(root, "dist-es-preview");

const ES_PRODUCT_PATHS = [
  "/es",
  "/es/app-mantenimiento-coche",
  "/es/historial-mantenimiento-coche",
  "/es/app-historial-mantenimiento-coche",
  "/es/registro-mantenimiento-vehiculo",
  "/es/recordatorios-mantenimiento-coche",
  "/es/compartir-historial-mantenimiento-coche",
  "/es/como-funciona-carcare-diary",
  "/es/gestion-mantenimiento-flotas",
  "/es/app-mantenimiento-flotas",
  "/es/mantenimiento-vehiculos-pequenas-empresas",
  "/es/mantenimiento-flotas-alquiler-coches",
  "/es/historial-mantenimiento-vehiculos-compraventa",
];

const ES_GUIDE_PATHS = [
  "/es/blog",
  "/es/blog/lista-mantenimiento-coche",
  "/es/blog/mantenimiento-coche-por-kilometros",
  "/es/blog/que-incluir-historial-mantenimiento-coche",
  "/es/blog/cuando-cambiar-liquido-refrigerante",
  "/es/blog/cuando-cambiar-aceite-motor",
  "/es/blog/cuando-cambiar-pastillas-freno",
  "/es/blog/por-que-mi-coche-no-arranca",
  "/es/blog/cuando-revisar-presion-neumaticos",
  "/es/blog/testigo-motor-encendido-causas",
  "/es/blog/cuando-cambiar-liquido-frenos",
  "/es/blog/que-liquidos-coche-revisar",
  "/es/blog/checklist-comprar-coche-segunda-mano",
  "/es/blog/cuando-cambiar-filtro-aceite",
  "/es/blog/cuando-cambiar-filtro-combustible",
  "/es/blog/cuando-cambiar-liquido-direccion-asistida",
  "/es/blog/cuando-cambiar-aceite-transmision",
  "/es/blog/cuando-hacer-alineacion-ruedas",
  "/es/blog/cuando-cambiar-discos-freno",
  "/es/blog/cuando-cambiar-filtro-habitaculo",
  "/es/blog/cuando-cambiar-bateria-coche",
  "/es/blog/cuando-cambiar-filtro-aire-motor",
  "/es/blog/cuando-cambiar-bombillas-faros-coche",
  "/es/blog/cuando-cambiar-correa-accesorios-coche",
  "/es/blog/cuando-cambiar-amortiguadores-coche",
  "/es/blog/cuando-cambiar-bujias-coche",
  "/es/blog/cuando-cambiar-correa-distribucion-coche",
  "/es/blog/cuando-cambiar-neumaticos-coche",
  "/es/blog/cuando-cambiar-escobillas-limpiaparabrisas",
  "/es/blog/cada-cuanto-rotar-neumaticos",
  "/es/blog/cuando-revisar-aire-acondicionado-coche",
  "/es/blog/por-que-chirrian-frenos-coche",
  "/es/blog/desgaste-irregular-neumaticos-causas",
  "/es/blog/bateria-coche-se-descarga-constantemente",
  "/es/blog/olor-quemado-coche-causas",
  "/es/blog/olor-gasolina-coche-causas",
  "/es/blog/organizar-historial-mantenimiento-coche",
  "/es/blog/preparar-coche-viaje-largo",
  "/es/blog/como-registrar-mantenimiento-coche",
  "/es/blog/perdida-liquido-refrigerante-coche",
  "/es/blog/fuga-aceite-motor-coche",
  "/es/blog/motor-coche-se-calienta-causas",
  "/es/blog/coche-se-desvia-hacia-un-lado",
  "/es/blog/coche-vibra-causas",
  "/es/blog/por-que-coche-consume-mas-combustible",
  "/es/blog/volante-vibra-causas",
  "/es/blog/humo-blanco-escape-coche",
];

const ES_PATHS = [...ES_PRODUCT_PATHS, ...ES_GUIDE_PATHS];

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

assert(ES_PRODUCT_PATHS.length === 13, "manifest expects 13 ES product URLs");
assert(ES_GUIDE_PATHS.length === 47, "expects /es/blog hub + 46 guides");

for (const p of ES_PATHS) {
  const file = htmlFor(p);
  assert(fs.existsSync(file), `static HTML exists for ${p}`);
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, "utf8");
  assert(html.includes('lang="es"'), `${p}: lang=es`);
  assert(html.includes('data-ssg="es-preview"'), `${p}: data-ssg=es-preview`);
  assert(/noindex/i.test(html), `${p}: noindex present`);
  assert(html.includes('data-seo="es-preview-noindex"'), `${p}: preview noindex marker`);
  assert(html.includes(`https://www.carcarediary.com${p}`), `${p}: canonical`);
  assert(html.includes("application/ld+json"), `${p}: JSON-LD`);
  assert(/<h1[\s>]/i.test(html), `${p}: H1`);
  assert(!html.includes("## SEO"), `${p}: no editorial SEO heading`);
  assert(!html.includes("## CTAs"), `${p}: no editorial CTA heading`);
  assert(!html.includes("## Enlaces internos"), `${p}: no editorial links heading`);
  assert(!html.includes("[Insertar CTA"), `${p}: no CTA placeholders`);
  assert(!html.includes("Implementación"), `${p}: no editorial implementation notes`);
}

const FAQ_EXPECT = {
  "/es/blog/cuando-revisar-presion-neumaticos": 7,
  "/es/blog/cuando-cambiar-amortiguadores-coche": 7,
  "/es/blog/coche-se-desvia-hacia-un-lado": 7,
};

for (const p of ES_GUIDE_PATHS.slice(1)) {
  const html = fs.readFileSync(htmlFor(p), "utf8");
  const faqCount = (html.match(/"@type":"Question"/g) || []).length;
  const expected = FAQ_EXPECT[p] ?? 6;
  assert(faqCount === expected, `${p}: ${expected} FAQ JSON-LD questions (got ${faqCount})`);
  assert(html.includes("Descargar gratis") || html.includes("data-guide-cta"), `${p}: CTA present`);
  assert(!html.includes("/es/blog/how-to-"), `${p}: no unpublished ES guide slugs`);
}

const checklist = fs.readFileSync(htmlFor("/es/blog/lista-mantenimiento-coche"), "utf8");
assert(checklist.includes("Aceite del motor"), `${"/es/blog/lista-mantenimiento-coche"}: oil category`);
assert(checklist.includes("Neumáticos"), `${"/es/blog/lista-mantenimiento-coche"}: tires category`);

const mileage = fs.readFileSync(htmlFor("/es/blog/mantenimiento-coche-por-kilometros"), "utf8");
assert(/<table/i.test(mileage), `${"/es/blog/mantenimiento-coche-por-kilometros"}: mileage table`);

const history = fs.readFileSync(htmlFor("/es/blog/que-incluir-historial-mantenimiento-coche"), "utf8");
assert(history.includes("Bosch") || history.includes("aceite"), `${"/es/blog/que-incluir-historial-mantenimiento-coche"}: example cards`);

const usedCar = fs.readFileSync(htmlFor("/es/blog/checklist-comprar-coche-segunda-mano"), "utf8");
assert(usedCar.includes("Probefahrt") === false, `${"/es/blog/checklist-comprar-coche-segunda-mano"}: no leftover German`);
assert(/motor/i.test(usedCar) && /frenos/i.test(usedCar), `${"/es/blog/checklist-comprar-coche-segunda-mano"}: inspection sections`);

const checkEngine = fs.readFileSync(htmlFor("/es/blog/testigo-motor-encendido-causas"), "utf8");
const ceSafety = checkEngine.indexOf("Importante");
const ceCta = checkEngine.indexOf("data-guide-cta");
assert(ceSafety !== -1 && ceCta !== -1 && ceSafety < ceCta, `${"/es/blog/testigo-motor-encendido-causas"}: safety before CTA`);

const fluids = fs.readFileSync(htmlFor("/es/blog/que-liquidos-coche-revisar"), "utf8");
assert(/Nunca abras/i.test(fluids) || /nunca abras/i.test(fluids), `${"/es/blog/que-liquidos-coche-revisar"}: hot-cap warning`);

const brakeRotors = fs.readFileSync(htmlFor("/es/blog/cuando-cambiar-discos-freno"), "utf8");
const brSafety = brakeRotors.indexOf("Importante");
const brCta = brakeRotors.indexOf("data-guide-cta");
assert(brSafety !== -1 && brCta !== -1 && brSafety < brCta, `${"/es/blog/cuando-cambiar-discos-freno"}: safety before CTA`);
assert(/espesor mínimo/i.test(brakeRotors), `${"/es/blog/cuando-cambiar-discos-freno"}: thickness criterion`);

const ps = fs.readFileSync(htmlFor("/es/blog/cuando-cambiar-liquido-direccion-asistida"), "utf8");
assert(/dirección asistida eléctrica/i.test(ps) || /EPS/i.test(ps), `${"/es/blog/cuando-cambiar-liquido-direccion-asistida"}: EPS distinction`);

const timingBelt = fs.readFileSync(htmlFor("/es/blog/cuando-cambiar-correa-distribucion-coche"), "utf8");
const tbSafety = timingBelt.indexOf("Importante");
const tbCta = timingBelt.indexOf("data-guide-cta");
assert(tbSafety !== -1 && tbCta !== -1 && tbSafety < tbCta, `${"/es/blog/cuando-cambiar-correa-distribucion-coche"}: safety before CTA`);

const tires = fs.readFileSync(htmlFor("/es/blog/cuando-cambiar-neumaticos-coche"), "utf8");
assert(/abultamiento/i.test(tires) || /flanco/i.test(tires), `${"/es/blog/cuando-cambiar-neumaticos-coche"}: sidewall warning`);
const tireSafety = tires.indexOf("Importante") !== -1 ? tires.indexOf("Importante") : tires.indexOf("Atención");
const tireCta = tires.indexOf("data-guide-cta");
assert(tireSafety !== -1 && tireCta !== -1 && tireSafety < tireCta, `${"/es/blog/cuando-cambiar-neumaticos-coche"}: safety before CTA`);

const sparkPlugs = fs.readFileSync(htmlFor("/es/blog/cuando-cambiar-bujias-coche"), "utf8");
assert(/<table/i.test(sparkPlugs), `${"/es/blog/cuando-cambiar-bujias-coche"}: plug-type table`);

const shocks = fs.readFileSync(htmlFor("/es/blog/cuando-cambiar-amortiguadores-coche"), "utf8");
assert(/<table/i.test(shocks), `${"/es/blog/cuando-cambiar-amortiguadores-coche"}: guidance table`);

const rotateTires = fs.readFileSync(htmlFor("/es/blog/cada-cuanto-rotar-neumaticos"), "utf8");
assert(/<table/i.test(rotateTires), `${"/es/blog/cada-cuanto-rotar-neumaticos"}: drivetrain table`);
assert(/FWD/i.test(rotateTires) && /AWD/i.test(rotateTires), `${"/es/blog/cada-cuanto-rotar-neumaticos"}: FWD/AWD rows`);

const unevenTires = fs.readFileSync(htmlFor("/es/blog/desgaste-irregular-neumaticos-causas"), "utf8");
assert(/<table/i.test(unevenTires), `${"/es/blog/desgaste-irregular-neumaticos-causas"}: wear-pattern table`);
const unevenSafety = unevenTires.indexOf("Importante");
const unevenCta = unevenTires.indexOf("data-guide-cta");
assert(unevenSafety !== -1 && unevenCta !== -1 && unevenSafety < unevenCta, `${"/es/blog/desgaste-irregular-neumaticos-causas"}: safety before CTA`);

const brakesSq = fs.readFileSync(htmlFor("/es/blog/por-que-chirrian-frenos-coche"), "utf8");
const brSqSafety = brakesSq.indexOf("Importante");
const brSqCta = brakesSq.indexOf("data-guide-cta");
assert(brSqSafety !== -1 && brSqCta !== -1 && brSqSafety < brSqCta, `${"/es/blog/por-que-chirrian-frenos-coche"}: safety before CTA`);

const burning = fs.readFileSync(htmlFor("/es/blog/olor-quemado-coche-causas"), "utf8");
const burnSafety = burning.indexOf("Importante");
const burnCta = burning.indexOf("data-guide-cta");
assert(burnSafety !== -1 && burnCta !== -1 && burnSafety < burnCta, `${"/es/blog/olor-quemado-coche-causas"}: safety before CTA`);
assert(/aceite quemado/i.test(burning) && /goma quemada/i.test(burning) && /plástico/i.test(burning), `${"/es/blog/olor-quemado-coche-causas"}: smell groups`);

const gasSmell = fs.readFileSync(htmlFor("/es/blog/olor-gasolina-coche-causas"), "utf8");
const gasSafety = gasSmell.indexOf("Importante");
const gasCta = gasSmell.indexOf("data-guide-cta");
assert(gasSafety !== -1 && gasCta !== -1 && gasSafety < gasCta, `${"/es/blog/olor-gasolina-coche-causas"}: safety before CTA`);
assert(/no lee códigos OBD/i.test(gasSmell), `${"/es/blog/olor-gasolina-coche-causas"}: no OBD reader claim`);
assert(/habitáculo/i.test(gasSmell), `${"/es/blog/olor-gasolina-coche-causas"}: cabin odor stop-driving`);

const acService = fs.readFileSync(htmlFor("/es/blog/cuando-revisar-aire-acondicionado-coche"), "utf8");
assert(/filtro del habitáculo/i.test(acService), `${"/es/blog/cuando-revisar-aire-acondicionado-coche"}: cabin-filter-first`);
assert(/no debería consumir refrigerante/i.test(acService), `${"/es/blog/cuando-revisar-aire-acondicionado-coche"}: sealed system`);

function safetyBeforeCta(html, path, needle = "Importante") {
  const safety = html.indexOf(needle);
  const cta = html.indexOf("data-guide-cta");
  assert(safety !== -1 && cta !== -1 && safety < cta, `${path}: safety before CTA`);
}

const oilLeak = fs.readFileSync(htmlFor("/es/blog/fuga-aceite-motor-coche"), "utf8");
safetyBeforeCta(oilLeak, "/es/blog/fuga-aceite-motor-coche");
assert(/<table/i.test(oilLeak), `${"/es/blog/fuga-aceite-motor-coche"}: fluid-identification table`);
assert(/presión de aceite/i.test(oilLeak), `${"/es/blog/fuga-aceite-motor-coche"}: oil-pressure vs level`);

const coolantLeak = fs.readFileSync(htmlFor("/es/blog/perdida-liquido-refrigerante-coche"), "utf8");
safetyBeforeCta(coolantLeak, "/es/blog/perdida-liquido-refrigerante-coche");
assert(/Nunca abras/i.test(coolantLeak) || /nunca abras/i.test(coolantLeak), `${"/es/blog/perdida-liquido-refrigerante-coche"}: hot-cap warning`);

const overheat = fs.readFileSync(htmlFor("/es/blog/motor-coche-se-calienta-causas"), "utf8");
safetyBeforeCta(overheat, "/es/blog/motor-coche-se-calienta-causas");
assert(/No abras el tapón/i.test(overheat) || /no abras el tapón/i.test(overheat), `${"/es/blog/motor-coche-se-calienta-causas"}: hot-cap warning`);

const whiteSmoke = fs.readFileSync(htmlFor("/es/blog/humo-blanco-escape-coche"), "utf8");
safetyBeforeCta(whiteSmoke, "/es/blog/humo-blanco-escape-coche");
assert(/condensación/i.test(whiteSmoke) && /persiste/i.test(whiteSmoke), `${"/es/blog/humo-blanco-escape-coche"}: condensation vs persistent smoke`);

const pulling = fs.readFileSync(htmlFor("/es/blog/coche-se-desvia-hacia-un-lado"), "utf8");
safetyBeforeCta(pulling, "/es/blog/coche-se-desvia-hacia-un-lado");

const shaking = fs.readFileSync(htmlFor("/es/blog/coche-vibra-causas"), "utf8");
safetyBeforeCta(shaking, "/es/blog/coche-vibra-causas");

const steering = fs.readFileSync(htmlFor("/es/blog/volante-vibra-causas"), "utf8");
safetyBeforeCta(steering, "/es/blog/volante-vibra-causas");

const fuelEcon = fs.readFileSync(htmlFor("/es/blog/por-que-coche-consume-mas-combustible"), "utf8");
assert(/no calcula automáticamente el consumo/i.test(fuelEcon), `${"/es/blog/por-que-coche-consume-mas-combustible"}: no auto fuel tracking`);
assert(/no lee códigos OBD/i.test(fuelEcon), `${"/es/blog/por-que-coche-consume-mas-combustible"}: no OBD reader claim`);

const trackMaint = fs.readFileSync(htmlFor("/es/blog/como-registrar-mantenimiento-coche"), "utf8");
assert(/plan gratuito/i.test(trackMaint), `${"/es/blog/como-registrar-mantenimiento-coche"}: free-plan one vehicle`);
assert(/análisis de gastos no forman parte del plan gratuito/i.test(trackMaint), `${"/es/blog/como-registrar-mantenimiento-coche"}: spending not free`);

const keepRecords = fs.readFileSync(htmlFor("/es/blog/organizar-historial-mantenimiento-coche"), "utf8");
assert(/cinco pasos/i.test(keepRecords), `${"/es/blog/organizar-historial-mantenimiento-coche"}: five-step system`);

const roadTrip = fs.readFileSync(htmlFor("/es/blog/preparar-coche-viaje-largo"), "utf8");
assert(/solo con el motor frío/i.test(roadTrip), `${"/es/blog/preparar-coche-viaje-largo"}: cold coolant check`);

const distEs = path.join(root, "dist", "es");
if (fs.existsSync(distEs)) {
  assert(false, "production dist/es must not exist after preview-only work");
} else {
  assert(true, "production dist/es absent");
}

if (failed) {
  console.error(`\nvalidate-es-poc: ${failed} failure(s).`);
  process.exit(1);
}
console.log("\nvalidate-es-poc: all checks passed.");
