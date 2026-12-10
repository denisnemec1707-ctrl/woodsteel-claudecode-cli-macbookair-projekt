import seoExport from "./seo-export.json";
import { clanokSkloHtml } from "./clanok-sklo";
import { clanokVyuzitieHtml } from "./clanok-vyuzitie";
import { clanokRealizaciaHtml } from "./clanok-realizacia";
import { clanokMaterialHtml } from "./clanok-material";
import { clanokTienenieHtml } from "./clanok-tienenie";
import { clanokVizualizaciaHtml } from "./clanok-vizualizacia";
import { clanokCenaHtml } from "./clanok-cena";
import { clanokPristresokHtml } from "./clanok-pristresok";
import { clanokJesenHtml } from "./clanok-jesen";
import { clanokZasklenieVyhodyHtml } from "./clanok-zasklenie-vyhody";
import { clanokZimnaVsPergolaHtml } from "./clanok-zimna-vs-pergola";
import { clanokPovolenieHtml } from "./clanok-povolenie";
import { clanokZakladyHtml } from "./clanok-zaklady";
import { clanokSnehHtml } from "./clanok-sneh";
import { clanokOdvodnenieHtml } from "./clanok-odvodnenie";
import { clanokVykurovanieHtml } from "./clanok-vykurovanie";
import { clanokVetranieHtml } from "./clanok-vetranie";
import { clanokElektrikaHtml } from "./clanok-elektrika";
import { clanokLamelyHtml } from "./clanok-lamely";
import { clanokPodlahaHtml } from "./clanok-podlaha";
import { clanokPosuvyHtml } from "./clanok-posuvy";
import { clanokSeverHtml } from "./clanok-sever";
import { clanokSieteHtml } from "./clanok-siete";
import { clanokZimnaMontazHtml } from "./clanok-zimna-montaz";
import { clanokZarukaHtml } from "./clanok-zaruka";
import { clanokRozmerHtml } from "./clanok-rozmer";
import { clanokBalkonHtml } from "./clanok-balkon";
import { clanokCistenieHtml } from "./clanok-cistenie";
import { clanokPonukaHtml } from "./clanok-ponuka";

/** Autori článkov — meno, rola a orezaná guľatá fotka. */
export const autori = {
  "denis-nemec":    { jmeno: "Denis Nemec",    role: "Zakladateľ",                  foto: "/images/autor-denis-nemec.jpg" },
  "peter-kurilla":  { jmeno: "Peter Kurilla",  role: "Riaditeľ obchodného oddelenia", foto: "/images/autor-peter-kurilla.jpg" },
  "branislav-kmec": { jmeno: "Branislav Kmec", role: "Zakladateľ",                  foto: "/images/autor-branislav-kmec.jpg" },
  "viktor-farda":   { jmeno: "Viktor Farda",   role: "Senior obchodný manažér",     foto: "/images/autor-viktor-farda.jpg" },
} as const;

export type AutorId = keyof typeof autori;

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  image: string;
  excerpt: string;
  /** Zhrnutie do rámčeka nad článkom. Keď chýba, použije sa `excerpt`. */
  summary?: string;
  /** Kto článok napísal. Keď chýba, uvedie sa Denis Nemec. */
  author?: AutorId;
  /** Dátum poslednej úpravy textu — ide len do <lastmod> v sitemape.
      Dátum vydania (`date`) ani to, čo vidí čitateľ, nemení. */
  updated?: string;
  /** Titulok pre Google. Keď chýba, zloží sa z `title` + " - Woodsteel.sk".
      Má prednosť aj pred titulkom z prod crawlu (lib/seo.ts). */
  seoTitle?: string;
  /** Meta popis. Keď chýba, použije sa popis z crawlu, inak `excerpt`. */
  seoDescription?: string;
  category: "Pergoly" | "Zimné záhrady" | "Zasklenia" | "Všeobecné";
  contentHtml?: string;
  contentLength?: number;
};

const PLACEHOLDER_IMG =
  "/images/zimna-zahrada-rovinka.jpeg";

type SeoEntry = {
  path: string;
  content_html?: string;
  content_text_length?: number;
};
const seoMap = new Map<string, SeoEntry>(
  (seoExport as SeoEntry[]).map((e) => [e.path.replace(/^\//, "").replace(/\/$/, ""), e])
);

function enrich(post: Omit<BlogPost, "contentLength"> & { contentLength?: number }): BlogPost {
  const entry = seoMap.get(post.slug);
  return {
    ...post,
    // Vlastné HTML má prednosť — články písané tu nie sú v seo-exporte.
    contentHtml: post.contentHtml ?? entry?.content_html,
    contentLength: post.contentLength ?? entry?.content_text_length,
  };
}

export const blogPosts: BlogPost[] = [
  enrich({
    slug: "ako-citat-cenovu-ponuku-na-zimnu-zahradu",
    title: "Ako čítať cenovú ponuku: položka po položke",
    date: "2026-12-10",
    image: "/images/co-ovplyvnuje-cenu.jpg",
    author: "peter-kurilla",
    excerpt:
      "Dve ponuky na to isté sa líšia o tretinu. Rozdiel je takmer vždy v troch položkách — a tie v ponuke býva najťažšie nájsť.",
    summary:
      "Dobrá ponuka nie je najnižšia, ale tá, v ktorej viete, čo dostanete. V ponuke majú byť konkrétne rozmery, rozpon medzi stĺpmi, snehová oblasť, typ zasklenia, systém profilov, odvodnenie, kotvenie a základy, doprava aj montáž. Rozdiel medzi dvoma ponukami hľadajte v troch položkách: dimenzovanie na sneh, typ skla a kotvenie so základmi. Najčastejšie chýbajú základy, elektrický prívod, napojenie odvodnenia, demontáž starej konštrukcie a doplnky, ktoré ste považovali za samozrejmosť.",
    category: "Všeobecné",
    contentHtml: clanokPonukaHtml,
  }),
  enrich({
    slug: "cistenie-a-udrzba-zasklenia",
    title: "Čistenie a údržba zasklenia: hodina práce dvakrát do roka",
    date: "2026-12-09",
    image: "/images/zasklenie-ramovy-system.jpg",
    author: "branislav-kmec",
    excerpt:
      "Hliník a sklo sú bezúdržbové. Vodiace lišty nie — a práve tie rozhodujú o tom, či sa posuvné krídlo po piatich rokoch otvorí jednou rukou.",
    summary:
      "Celá údržba zasklenej terasy a zimnej záhrady má tri časti: sklo, vodiace lišty a odvodnenie. Sklo stačí umyť dvakrát do roka vlažnou vodou so saponátom, bez abrazív a kyselín. Spodnú lištu vysávajte pri každom umývaní a raz do roka naneste na pojazdy silikónové mazivo — nikdy nie tuk. Žľaby a vtoky prepláchnite po páde lístia. Pred zimou vytiahnite rolety a sieťky nahor a skontrolujte, či v lištách nestojí voda.",
    category: "Zasklenia",
    contentHtml: clanokCistenieHtml,
  }),
  enrich({
    slug: "pergola-a-zasklenie-na-balkone-a-terase-bytu",
    title: "Pergola a zasklenie na terase bytu a v radovej zástavbe",
    date: "2026-12-08",
    image: "/images/zasklenie-bezramove-hnede.jpg",
    author: "viktor-farda",
    excerpt:
      "Na terase bytu sa nedá betónovať pätka a v radovej zástavbe je sused tri metre ďaleko. Väčšinou sa to aj tak dá — len treba vyriešiť kotvenie a súhlasy.",
    summary:
      "Pri byte a strešnej terase sú okrem konštrukcie navyše dve veci: súhlas spoločenstva vlastníkov a kotvenie bez poškodenia hydroizolácie. Na schôdzu vlastníkov sa chodí s vizualizáciou, nie s popisom. Vo vyšších podlažiach je kritickejší vietor než sneh. V radovej zástavbe rozhoduje vzdialenosť od hranice pozemku, odtok vody mimo susedov pozemok a bočné tienenie pre súkromie. Bezrámové zasklenie balkóna predĺži sezónu, ale nenahradí vykurovanú miestnosť.",
    category: "Všeobecné",
    contentHtml: clanokBalkonHtml,
  }),
  enrich({
    slug: "ako-velka-ma-byt-pergola",
    title: "Aká veľká má byť pergola? Merajte nábytok, nie terasu",
    date: "2026-12-07",
    image: "/images/hlinikova-pergola-svetla.jpeg",
    author: "denis-nemec",
    excerpt:
      "Najčastejšia vec, ktorú by zákazníci po realizácii zmenili, nie je farba ani strecha. Je to rozmer — a vždy v jednom smere.",
    summary:
      "Pergola sa nenavrhuje na plochu existujúcej terasy, ale na nábytok plus prechod okolo neho. Stôl pre šesť ľudí potrebuje hĺbku aspoň 3,5 m, pohodlne 4 m; sedenie s pohovkou približne 3 × 3 m; kombinácia stolu a sedenia šírku aspoň 6 m. Na kuchynskú časť pripočítajte metr hĺbky a gril nechajte mimo podstrešia. Pri väčšej hĺbke treba aj väčšiu výšku, inak priestor pôsobí ako tunel — a výšku limituje fasáda, preto sa rieši ako prvá.",
    category: "Pergoly",
    contentHtml: clanokRozmerHtml,
  }),
  enrich({
    slug: "zaruka-servis-a-nahradne-diely",
    title: "Záruka, servis a náhradné diely: čo si overiť pred podpisom",
    date: "2026-12-06",
    image: "/images/realizace-montaz.jpg",
    author: "peter-kurilla",
    excerpt:
      "Konštrukcia má na dome zostať dvadsať rokov. Otázka, kto ju opraví za sedem, je rovnako dôležitá ako cena — a rieši sa takmer nikdy.",
    summary:
      "Záruka nie je jedno číslo: inak dlhá je na konštrukciu, na povrchovú úpravu a na pohyblivé a elektrické časti, kde sa reálne niečo pokazí. Rovnako dôležitá je dostupnosť náhradných dielov, teda z akého systému je konštrukcia, a to, či montuje vlastný tím alebo subdodávateľ. Záruka nikdy nekryje sneh ponechaný nad limit, rolety nechané vonku v mraze, zanesené žľaby, mechanické poškodenie ani zásah tretej strany. Pred podpisom sa vyplatí poslať päť konkrétnych otázok písomne.",
    category: "Všeobecné",
    contentHtml: clanokZarukaHtml,
  }),
  enrich({
    slug: "montaz-pergoly-v-zime",
    title: "Dá sa pergola stavať v zime? Áno, a má to výhody",
    date: "2026-12-05",
    image: "/images/zimni-zahrada-podzim-vecer.jpg",
    author: "branislav-kmec",
    excerpt:
      "Od novembra do februára dostávame rovnakú otázku: nemá zmysel čakať do jari? Nie — len treba vedieť, čo sa v mraze robiť dá a čo nie.",
    summary:
      "Hliníková konštrukcia sa montuje mechanicky, bez mokrých procesov, takže mráz montáži ani zaskleniu nebráni. Obmedzuje len betónovanie pätiek, zemné práce a lepené podlahy — tie sa riešia zimnou zmesou, prípravou skôr alebo odkladom na jar. Zimný termín má tri výhody: kratšie čakanie, hotovo pred sezónou a viac času na rozhodovanie. Montáž sa prerušuje len pri silnom vetre, snežení alebo ľade na pracovisku. Kto chce mať hotovo v apríli, má volať v decembri alebo januári.",
    category: "Všeobecné",
    contentHtml: clanokZimnaMontazHtml,
  }),
  enrich({
    slug: "sietky-proti-hmyzu-a-screen-rolety",
    title: "Sieťky proti hmyzu a screen rolety: najčastejšie dopĺňaná vec",
    date: "2026-12-04",
    image: "/images/hlinikova-pergola-senec.jpeg",
    author: "viktor-farda",
    excerpt:
      "V júni si to nikto nepredstaví. Potom príde prvý júlový večer so svetlom pod strechou a je jasné, prečo sa to malo riešiť pri návrhu.",
    summary:
      "Sieťky a screen rolety potrebujú vodiace lišty, box a pri motore aj prívod elektriky — všetko sa dá skryť do profilov, ale len pri výrobe. Dodatočné doplnenie znamená lišty na povrchu a vyššiu cenu, než stojí samotná roleta. Sieťky sú rolovacie, plisované alebo pevné rámové; screen roleta navyše tieni zvonku, zastaví vietor a dáva súkromie. Pri motorickom ovládaní sa vyplatí vetrové čidlo a na zimu sa rolety vytahujú nahor, aby nenamrzli do líšt.",
    category: "Pergoly",
    contentHtml: clanokSieteHtml,
  }),
  enrich({
    slug: "zimna-zahrada-na-severnej-strane",
    title: "Zimná záhrada na severnej strane: má to zmysel?",
    date: "2026-12-03",
    image: "/images/zimna-zahrada-kittse.jpeg",
    author: "denis-nemec",
    excerpt:
      "„Máme terasu na sever, tak to asi nemá zmysel.“ Túto vetu slýchame pravidelne a takmer vždy je to nedorozumenie.",
    summary:
      "Severná zimná záhrada nie je kompromis, ale iný typ priestoru: rozptýlené svetlo bez odleskov, stabilná teplota a nulové prehrievanie. Hodí sa na prácu, čítanie, jedáleň a rastliny, ktoré neznášajú priame slnko, a zostáva príjemná aj po horúcom dni. Navyše treba vyriešiť tepelné straty — izolačné dvojsklo alebo trojsklo, profily s prerušeným tepelným mostom, zdroj tepla pod zasklením a väčší podiel pevných polí. Pri severnej pergole sa rieši dážď a vietor, nie tienenie.",
    category: "Zimné záhrady",
    contentHtml: clanokSeverHtml,
  }),
  enrich({
    slug: "posuvne-dvere-harmonika-alebo-pevne-zasklenie",
    title: "Posuv, harmonika alebo pevné zasklenie? Ako sa rozhodnúť",
    date: "2026-12-02",
    image: "/images/zasklenie-bezramovy-system.jpg",
    author: "peter-kurilla",
    excerpt:
      "Zasklenie sa nevyberá podľa skla, ale podľa toho, ako sa otvára. Práve to rozhoduje, či budete priestor používať ako terasu alebo ako miestnosť.",
    summary:
      "Posuvné krídla sú najlepší pomer komfortu, tesnosti a ceny, ale celú šírku neotvoria. Bezrámové posuvné zasklenie otvorí takmer všetko a dá výhľad bez rámov, zato má jednosklo a nižšiu izoláciu. Harmonika otvorí väčšinu šírky, potrebuje však miesto na zložené krídla a drahšie kovanie. Pevné zasklenie tesní a izoluje najlepšie a je najlacnejšie na metr štvorcový, ale nevetrá. Najčastejšia a najlepšia kombinácia je veľké pevné pole na výhľad plus jeden posuv na vstup a vetranie.",
    category: "Zasklenia",
    contentHtml: clanokPosuvyHtml,
  }),
  enrich({
    slug: "podlaha-do-zimnej-zahrady-a-na-terasu",
    title: "Podlaha do zimnej záhrady a na terasu pod pergolou",
    date: "2026-12-01",
    image: "/images/zimna-zahrada-dunajska-luzna.jpeg",
    author: "branislav-kmec",
    excerpt:
      "Konštrukcia vydrží desiatky rokov. Podlaha pod ňou býva prvá vec, ktorú zákazníci po pár rokoch riešia znova.",
    summary:
      "Prvá otázka je, či bude priestor vykurovaný: v nevykurovanej zimnej záhrade musí byť podlaha mrazuvzdorná ako na vonkajšej terase, vo vykurovanej môže byť rovnaká ako v dome. Najčastejšie sa používa mrazuvzdorná keramická dlažba, veľkoformátová dlažba na terčoch, drevo alebo kompozit a liate povrchy. Dôležitejšie než materiál sú detaily: výška hotovej podlahy známa pred výrobou, spád, riešenie prahu posuvných dverí, rovina s interiérom a pružná škára po obvode.",
    category: "Zimné záhrady",
    contentHtml: clanokPodlahaHtml,
  }),
  enrich({
    slug: "lamelova-strecha-alebo-pevna-strecha-pergoly",
    title: "Lamely, pevná strecha alebo sklo? Rozhodnutie, ktoré sa neodkladá",
    date: "2026-11-30",
    image: "/images/hlinikova-pergola2.jpg",
    author: "viktor-farda",
    excerpt:
      "Pri výbere pergoly sa väčšina rozhodnutí dá odložiť. Jedno sa odložiť nedá: aká bude strecha. Od toho sa odvíja cena aj to, ako priestor budete používať.",
    summary:
      "Pevná strecha chráni pred dažďom najlepšie, nemá motory ani elektroniku a je najlacnejšia — tieň v nej však je stále a môže ubrať svetlo v miestnostiach za terasou. Bioklimatické lamely sú jediná strecha, ktorú prispôsobíte ročnému obdobiu: regulujú slnko aj vetranie, zato potrebujú motor a prívod a v zime majú zostať zavreté. Zasklená strecha dá maximum svetla, ale vyžaduje tienenie. Rozhoduje orientácia terasy, to čo je za ňou a či plánujete neskôr zaskliť boky.",
    category: "Pergoly",
    contentHtml: clanokLamelyHtml,
  }),
  enrich({
    slug: "osvetlenie-a-elektrika-v-pergole",
    title: "Osvetlenie a elektrika v pergole: čo pripraviť vopred",
    date: "2026-11-29",
    image: "/images/ako-vyuzit-pergolu-v2.jpg",
    author: "denis-nemec",
    excerpt:
      "Najčastejšie dopĺňaná vec po realizácii nie je vykurovanie ani svetlá. Je to vedenie k nim — a to sa potom už nedá pridať rozumne.",
    summary:
      "Prúd v pergole potrebuje viac vecí, než sa plánuje: osvetlenie v profiloch, motor lamiel, screen rolety, infražiariče, zásuvka pri sedení, čidlá vetra a dažďa. Káble idú vnútrom hliníkových profilov, takže vývody musia byť na správnom mieste už pri výrobe. Prívod od domu sa vedie v chráničke pod dlažbou, zapojenie robí elektrikár s revíziou. Osvetlenie navrhujte do viacerých okruhov s teplou farbou okolo 2700 K — a pripravte o jednu chráničku viac, než si myslíte, že potrebujete.",
    category: "Pergoly",
    contentHtml: clanokElektrikaHtml,
  }),
  enrich({
    slug: "vetranie-zimnej-zahrady-a-kondenzacia-na-skle",
    title: "Vetranie zimnej záhrady a zarosené sklá",
    date: "2026-11-28",
    image: "/images/zimna-zahrada-hamuliakovo.jpeg",
    author: "branislav-kmec",
    excerpt:
      "Keď niekto píše, že má v zimnej záhrade zarosené sklá, takmer nikdy to nie je chyba skla. Je to chyba vetrania.",
    summary:
      "Vlhkosť sa zráža tam, kde je sklo najchladnejšie — preto sa jednosklo rosí oveľa viac než izolačné dvojsklo. Kondenzácia je informácia, nie porucha. Rieši sa krížovým vetraním, strešnou klapkou, pootvorenými lamelami alebo mikroventiláciou posuvov. Pomáha vetrať krátko a dokorán, nezakrývať sklo závesmi, umiestniť zdroj tepla pod zasklenie a nemať v malom priestore desať rastlín. Rosenie z vonkajšej strany skla nie je závada, ale dôkaz funkčnej izolácie.",
    category: "Zimné záhrady",
    contentHtml: clanokVetranieHtml,
  }),
  enrich({
    slug: "vykurovanie-zimnej-zahrady",
    title: "Vykurovanie zimnej záhrady: čo sa reálne používa",
    date: "2026-11-27",
    image: "/images/zimna-zahrada-moderna.jpeg",
    author: "peter-kurilla",
    excerpt:
      "Nie každá zimná záhrada potrebuje radiátor. Zato to, čo si väčšina ľudí kupuje ako riešenie na zimu, býva najdrahšia prevádzka, akú si vedia vybrať.",
    summary:
      "Rozhoduje jedna otázka: chcete v zimnej záhrade bývať, alebo si do nej občas sadnúť. Pri občasnom použití vyhrávajú infražiariče, ktoré hrejú ľudí a nie vzduch. Pri celoročnom bývaní potrebujete izolačné zasklenie, tesné posuvy a stály zdroj tepla — podlahové vykurovanie, tepelné čerpadlo alebo radiátor napojený na dom, umiestnený pod zasklením. Výkon zdroja tepla je pritom druhoradý: o spotrebe rozhoduje sklo a tesnosť. Prípravu vedení sa vyplatí urobiť aj vtedy, keď vykurovanie zatiaľ nechcete.",
    category: "Zimné záhrady",
    contentHtml: clanokVykurovanieHtml,
  }),
  enrich({
    slug: "odvodnenie-pergoly-a-zimnej-zahrady",
    title: "Odvodnenie pergoly a zimnej záhrady: kam ide všetka tá voda",
    date: "2026-11-26",
    image: "/images/hlinikova-pergola4.jpg",
    author: "viktor-farda",
    excerpt:
      "Pergola zväčší plochu, z ktorej vám do záhrady steká voda. Pri bežnej prehánke ide o stovky litrov v priebehu pár minút.",
    summary:
      "Dobre navrhnutá hliníková konštrukcia má odvodnenie integrované: voda ide skrytými žľabmi v ráme a zvodom vnútrom stĺpa. Odtiaľ sa napája do dažďovej kanalizácie, vsaku alebo nádrže na dažďovú vodu — výpust nad terénom tvorí v mraze plochu ľadu. Najčastejšie problémy sú spád terasy k domu, zabudnutý zvod, zanesený vtok, zamrznutá voda v spodnej časti zvodu a neriešené napojenie na strechu domu. Pri zimnej záhrade je súčasťou odvodnenia aj prah posuvných dverí.",
    category: "Pergoly",
    contentHtml: clanokOdvodnenieHtml,
  }),
  enrich({
    slug: "snehove-zatazenie-pergoly",
    title: "Sneh na streche pergoly: číslo, ktoré rozhoduje o cene",
    date: "2026-11-25",
    image: "/images/hlinikova-pergola-trencin.jpeg",
    author: "branislav-kmec",
    excerpt:
      "Keď je jedna ponuka o tretinu nižšia, rozdiel je takmer vždy v jednej z troch vecí. Jednou z nich je dimenzovanie na sneh.",
    summary:
      "Škody nerobí čerstvý sneh, ale mokrý zľadovatený, ktorý na streche leží týždeň. Snehové zaťaženie určuje hrúbku profilov, rozpon medzi stĺpmi a nakoniec aj cenu — rozpon je najdrahšia časť každej pergoly. Dimenzovanie závisí od snehovej oblasti, nadmorskej výšky, typu strechy a toho, či na pergolu padá sneh zo strechy domu. Lamely majú v zime zostať zavreté, aby zaťaženie nieslo celý rám. Poddimenzovanú ponuku poznáte zo štyroch otázok, nie z fotky.",
    category: "Pergoly",
    contentHtml: clanokSnehHtml,
  }),
  enrich({
    slug: "zaklady-a-patky-pod-pergolu",
    title: "Základy a pätky: to, čo nikto nevidí a čo rozhoduje o všetkom",
    date: "2026-11-24",
    image: "/images/zaklady-konstrukcie.jpg",
    author: "denis-nemec",
    excerpt:
      "Väčšina problémov, ktoré sme pri pergolách videli opravovať, nemala príčinu v konštrukcii. Mala ju v podklade.",
    summary:
      "Základ nedrží hmotnosť konštrukcie, ale sneh, vietor smerujúci nahor a mrazové nadvihnutie — preto sa pätky robia do nezamŕzajúcej hĺbky. Pri existujúcej terase rozhoduje, čo je pod dlažbou: nosná betónová platňa unesie kotvenie, dlažba v pieskovom lôžku nie. Pri novej terase sa pätky a chráničky pripravia pred betonážou, čo je najlacnejšia fáza celého projektu. Najčastejšie sa zabúda na spád a odtok vody, zámrznú hĺbku v danej lokalite, kotvenie do nosnej steny namiesto zateplenia a čas na vytvrdnutie betónu.",
    category: "Pergoly",
    contentHtml: clanokZakladyHtml,
  }),
  enrich({
    slug: "zimna-zahrada-a-stavebne-povolenie",
    title: "Zimná záhrada a stavebné povolenie: čo naozaj treba vyriešiť",
    date: "2026-11-23",
    image: "/images/zimna-zahrada-horne-janiky.jpeg",
    author: "peter-kurilla",
    excerpt:
      "Pri väčšine pergol sa stavebný úrad riešiť nemusí. Pri zimnej záhrade takmer vždy musí — a rozhoduje úrad vo vašej obci, nie dodávateľ.",
    summary:
      "Rozdiel nie je v cene ani vo vzhľade, ale v tom, či vznikne nový uzavretý priestor: pergola zvyčajne nezväčšuje zastavanú plochu, zimná záhrada sa posudzuje ako prístavba. Otvorená pergola na vlastnom pozemku v bežných rozmeroch väčšinou nič nevyžaduje. Situáciu komplikuje vzdialenosť od hranice pozemku, pamiatková zóna, bytový dom, zmena vzhľadu fasády a zásah do strechy. Najrýchlejší postup: najskôr hotový návrh s rozmermi, potom telefonát na stavebný úrad, a so susedom hovoriť skôr, než sa začne.",
    category: "Všeobecné",
    contentHtml: clanokPovolenieHtml,
  }),
  enrich({
    slug: "pristresok-na-auto-alebo-garaz",
    title: "Prístrešok na auto, alebo garáž? Čo z toho sa vám vyplatí",
    date: "2026-11-22",
    image: "/images/pristresok-na-auto-hero.jpg",
    author: "viktor-farda",
    excerpt:
      "Garáž rieši zabezpečenie a skladovanie, prístrešok rieši počasie. Čo prístrešok skutočne vyrieši, čo nie, aký veľký ho navrhnúť a na čo sa pri návrhu najčastejšie zabúda.",
    summary:
      "Ak auto nepotrebujete zabezpečiť ani v garáži nič skladovať, robí prístrešok väčšinu úžitku za zlomok nákladov. Spoľahlivo vyrieši sneh, námrazu v mrazivých nociach, UV žiarenie na laku a horúčavu v interiéri; nevyrieši krádež, skladovanie ani dážď vháňaný bokom. Rozmer navrhujte na používanie auta, nie na jeho dĺžku — s rezervou na otvorené dvere a nosič kolies a s výškou vyriešenou vopred. Najčastejšie sa zabúda na odtok vody, nosný podklad pre pätky, dimenzovanie na snehovú oblasť a prípravu vedenia pre osvetlenie či nabíjanie elektromobilu.",
    category: "Pergoly",
    contentHtml: clanokPristresokHtml,
  }),
  enrich({
    slug: "co-ovplyvnuje-cenu-pergoly-a-zimnej-zahrady",
    title: "Čo naozaj ovplyvňuje cenu pergoly a zimnej záhrady",
    date: "2026-11-21",
    image: "/images/co-ovplyvnuje-cenu.jpg",
    author: "peter-kurilla",
    excerpt:
      "Dve pergoly s rovnakou plochou sa môžu v cene líšiť dvojnásobne. Rozdiel nerobí marža, ale rozhodnutia o rozpone, streche a zasklení. Kde sa dá usporiť rozumne — a kde sa to nevypláca.",
    summary:
      "Cenu konštrukcie netvorí meter štvorcový, ale rozhodnutia pri návrhu. Najviac s ňou hýbe zasklenie, potom rozpon (stĺp navyše je oveľa lacnejší než silnejší nosník), typ strechy a zložitosť kotvenia a základov — položka, ktorú ponuky najčastejšie zamlčia. Materiál a farba rozhodujú menej, než sa čaká. Rozumne sa šetrí stĺpom namiesto dlhšieho rozponu, pevnou strechou a odložením doplnkov s pripraveným vedením; nešetrí sa na dimenzovaní na sneh, na vrstvenom skle v streche, na kovaní posuvov a na kotvení. Preto cenu posielame až po zameraní — do 24 hodín.",
    category: "Všeobecné",
    contentHtml: clanokCenaHtml,
  }),
  enrich({
    slug: "ako-si-predstavit-pergolu-pri-svojom-dome",
    title: "Ako si pergolu alebo zimnú záhradu predstaviť pri svojom dome",
    date: "2026-11-20",
    image: "/images/ukazka-po.jpg",
    author: "denis-nemec",
    excerpt:
      "Pergolu sa nedá vrátiť do obchodu — stojí pri dome dvadsať rokov. Tri spôsoby, ako si výsledok predstaviť ešte pred stavbou, a jedna vec, ktorú žiadny z nich nenahradí.",
    summary:
      "Predstavu o budúcej konštrukcii si možno urobiť tromi spôsobmi: z fotiek dokončených realizácií (hneď, ale bez vášho domu), vizualizáciou do fotky vášho domu (do minúty, zadarmo, umožní porovnať farby vedľa seba) alebo projektom od architekta (týždne a stovky eur, zmysel pri novostavbách a atypických zadaniach). Všetky tri riešia len vzhľad. Či konštrukcia na vašom dome vôbec ide, aké rozmery sa zmestia a koľko to bude stáť, určí až zameranie technikom — to nie je alternatíva k vizualizácii, ale ďalšia fáza. Poradie je logické: najskôr predstava, potom technik.",
    category: "Všeobecné",
    contentHtml: clanokVizualizaciaHtml,
  }),
  enrich({
    slug: "tienenie-a-prehrievanie-presklenych-priestorov",
    title: "Prečo sa presklený priestor prehrieva — a čo s tým naozaj funguje",
    date: "2026-11-19",
    image: "/images/stineni-prehrivani.jpg",
    author: "viktor-farda",
    excerpt:
      "Ľudia sa pýtajú, či nebude v zimnej záhrade v zime zima. V skutočnosti potom riešia júl. Prečo vonkajšie tienenie funguje a vnútorné žalúzie nie — a čo sa musí naplánovať vopred.",
    summary:
      "Presklený priestor sa prehrieva kvôli skleníkovému efektu: žiarenie prejde sklom dovnútra, ale teplo už von neodíde. Z toho vyplýva základné pravidlo — slnko treba zastaviť ešte pred sklom. Najúčinnejšie sú vonkajšie screen rolety, pri pergolách lamelová strecha; vnútorné žalúzie odstránia oslnenie, ale nie horúčavu. Reflexné sklo funguje trvale a bez obsluhy, hodí sa však skôr ako doplnok. Polovicu úspechu robí priečne vetranie, ktoré sa musí naplánovať pri návrhu. Najnáročnejšia je západná orientácia — nízke popoludňajšie slnko zastavia jedine svislé screeny.",
    category: "Všeobecné",
    contentHtml: clanokTienenieHtml,
  }),
  enrich({
    slug: "hlinik-alebo-drevo-material-konstrukcie",
    title: "Hliník, alebo drevo? Ako vybrať materiál konštrukcie",
    date: "2026-11-18",
    image: "/images/hlinik-nebo-drevo.jpg",
    author: "branislav-kmec",
    excerpt:
      "Hliník sa nekrúti a nepotrebuje starostlivosť, drevo má teplotu a k niektorým domom jednoducho sedí lepšie. Čím sa oba materiály líšia v praxi — a prečo pri dreve nikdy nepoužívame masívne hranoly.",
    summary:
      "Hliník je tvarovo stály, farebne stály a zvládne väčší rozpon na tenšom profile — preto sa hodí k novostavbám a všade, kde sa počíta s presklením a posuvmi. Drevo má teplotu a štruktúru a k starším či vidieckym domom sedí lepšie, ale vyžaduje obnovu lazúry po pár rokoch. Pri dreve používame výhradne lepené drevo, nie masívne hranoly: masív pracuje, krúti sa a praská. Oba materiály sa dajú kombinovať — najčastejšie drevená nosná konštrukcia s hliníkovým zasklením.",
    category: "Všeobecné",
    contentHtml: clanokMaterialHtml,
  }),
  enrich({
    slug: "ako-prebieha-realizacia-krok-za-krokom",
    title: "Ako prebieha realizácia krok za krokom: od prvého telefonátu po prevzatie",
    date: "2026-11-17",
    image: "/images/realizace-montaz.jpg",
    author: "peter-kurilla",
    excerpt:
      "Najčastejšia otázka po cenovej ponuke nie je o cene, ale o tom, ako to celé prebieha. Sedem krokov od prvého kontaktu po prevzatie, ako dlho trvajú a čo sa najčastejšie predĺži.",
    summary:
      "Realizácia má sedem krokov: prvý kontakt, bezplatné zameranie u vás doma, cenová ponuka do 24 hodín, zmluva so zálohou, výroba na mieru, montáž a prevzatie so zárukou. Zameranie je kľúčové — technik posudzuje stav fasády, spád terasy, odtok vody aj snehovú oblasť a až potom vzniká konkrétne riešenie. Montáž trvá pri pergole obvykle deň, pri zimnej záhrade dva až tri. Najdlhšia a najhoršie odhadnuteľná časť býva rozmýšľanie nad ponukou, preto s ňou počítajte, ak máte pevný termín.",
    category: "Všeobecné",
    contentHtml: clanokRealizaciaHtml,
  }),
  enrich({
    slug: "zimna-zahrada-ktora-sa-naozaj-pouziva",
    title: "Zimná záhrada, do ktorej si denne sadnete",
    date: "2026-11-16",
    image: "/images/zimni-zahrada-rano.jpg",
    excerpt:
      "Ranná káva, jedálenský stôl, pracovňa alebo miesto pre rastliny — zimné záhrady sa nakoniec využívajú inak, než si majitelia plánovali. A tri veci rozhodujú o tom, či do nej budete chodiť denne.",
    summary:
      "Zákazníci si zimnú záhradu zariaďujú kvôli jednej predstave a nakoniec ju používajú úplne inak — a viac. Najčastejšou odpoveďou je ranná káva, pretože za sklom si sadnete aj v januári. Veľa ľudí si tam presunie jedálenský stôl a do pôvodnej jedálne potom takmer nechodí. Ďalej sa objavuje pracovňa, prezimovanie rastlín, miesto pre deti počas dažďa a cvičenie. Zimné záhrady, ktoré sa naozaj používajú, majú tri veci spoločné: jeden jasný účel, pohodlné sedenie a vyriešené tienenie a svetlo.",
    category: "Zimné záhrady",
    contentHtml: clanokVyuzitieHtml,
  }),
  enrich({
    slug: "ake-sklo-do-zimnej-zahrady",
    title: "Aké sklo do zimnej záhrady: dvojsklo, trojsklo a bezpečnostné sklo v praxi",
    date: "2026-11-16",
    image: "/images/sklo-zimni-zahrada.jpg",
    excerpt:
      "Sklo tvorí väčšinu plochy aj väčšinu ceny zimnej záhrady a nedá sa neskôr vymeniť. Ako sa rozhodnúť medzi jednosklom, dvojsklom a trojsklom, prečo do strechy patrí vrstvené sklo a koľko snehu musí konštrukcia uniesť.",
    summary:
      "Zasklenie je pri zimnej záhrade najdôležitejšie a prakticky nevratné rozhodnutie. Jednosklo zastaví dážď a vietor, izolačné dvojsklo (Ug okolo 1,1) je rozumný štandard pre využívanie od jari do jesene aj s prikurovaním, trojsklo (Ug okolo 0,6) dáva zmysel len pri napojení na vykurovanie domu — je ťažšie a konštrukcia naň musí byť dimenzovaná od začiatku. Do strechy patrí vrstvené bezpečnostné sklo, pretože pri rozbití zostanú črepy na fólii. Proti letnému prehrievaniu pomáha reflexné sklo v kombinácii s vonkajším tienením. A hrúbku skla aj profilov určuje snehová oblasť.",
    category: "Zimné záhrady",
    contentHtml: clanokSkloHtml,
  }),
  enrich({
    slug: "terasa-a-zimna-zahrada-na-jesen-a-v-zime",
    title: "Terasa, ktorú používate aj v novembri",
    date: "2026-11-15",
    image: "/images/zimni-zahrada-podzim.jpg",
    author: "branislav-kmec",
    excerpt:
      "V júli sa dá sedieť vonku aj bez konštrukcie. V novembri je rozdiel najväčší — ak máte vyriešený vietor, teplo a svetlo. Čo sa musí naplánovať vopred a čo sa dá doplniť.",
    summary:
      "Zastrešenú terasu robí použiteľnou v chladnej polovici roka päť vecí: zastrešenie s dostatočným presahom, bočná ochrana proti vetru (screen alebo zasklenie), infražiarič, ktorý ohrieva ľudí a nie vzduch, teplé stmievateľné osvetlenie a funkčný odvod vody. Zastrešenie a odtok sa dodatočne nerobia, vykurovanie a svetlo sa doplniť dajú — ak sa na ne pri návrhu pripraví vedenie. Na jeseň stojí hodinu práce vyčistiť žľaby, vyskúšať odtok hadicou, vytiahnuť screeny nahor a umyť sklo. A ak chcete sedieť pod novou konštrukciou v máji, dopyt patrí do novembra, nie do apríla.",
    category: "Všeobecné",
    contentHtml: clanokJesenHtml,
  }),
  enrich({
    slug: "ako-spravne-kotvit-pergolu-do-fasady-domu",
    title: "Ako správne kotviť pergolu do fasády domu",
    date: "2026-03-03",
    image: "/images/ako-spravne-kotvit-pergolu.jpg",
    excerpt: "Pripojenie pergoly k stene domu sa zdá byť jednoduché — ale spravený detail rozhoduje o desaťročiach bezproblémovej prevádzky. Aké sú najčastejšie chyby a ako sa im vyhnúť.",
    category: "Pergoly",
  }),
  enrich({
    slug: "home-office-pod-pergolou-praca-na-cerstvom-vzduchu-bez-kompromisov",
    title: "Home office pod pergolou: práca na čerstvom vzduchu bez kompromisov",
    date: "2026-03-03",
    image: "/images/home-office-pod-pergolou.jpg",
    excerpt: "Stabilná wi-fi, tieň, ochrana pred slnkom aj dažďom — pergola je dnes plnohodnotný outdoor pracovný priestor. Pozrime sa na praktické tipy.",
    category: "Pergoly",
  }),
  enrich({
    slug: "ako-vyuzit-pergolu-naplno-pocas-celeho-roka",
    title: "Ako využiť pergolu naplno počas celého roka",
    date: "2026-03-03",
    image: "/images/ako-vyuzit-pergolu-v2.jpg",
    excerpt: "Bočné screen rolety, infražiariče, LED osvetlenie a textílie — niekoľko doplnkov premení pergolu z letného doplnku na celoročnú obľúbenú zónu.",
    category: "Pergoly",
  }),
  enrich({
    slug: "ako-zladit-pergolu-alebo-zimnu-zahradu",
    title: "Ako zladiť pergolu alebo zimnú záhradu s vašim domom",
    date: "2025-11-06",
    image: "/images/ako-zladit-zimnu-zahradu.jpg",
    excerpt: "Materiál, farba, profilácia — výber detailov rozhoduje o tom, či vyzerá konštrukcia ako prirodzené pokračovanie domu alebo ako prilepený doplnok.",
    category: "Všeobecné",
  }),
  enrich({
    slug: "ako-vyuzit-zimnu-zahradu",
    title: "Ako využiť zimnú záhradu naplno",
    date: "2025-11-06",
    image: "/images/vyuzitie-zimnej-zahrady-v2.jpg",
    excerpt: "Obývačka, jedáleň, zimné herbárium alebo úplne nový obytný priestor — možnosti využitia zimnej záhrady sú širšie ako sa zdá.",
    category: "Zimné záhrady",
  }),
  enrich({
    slug: "udrzba-hlinikovej-pergoly",
    title: "Údržba hliníkovej pergoly",
    date: "2025-11-06",
    image: "/images/udrzba-hlinikovej-pergoly.jpg",
    excerpt: "Hliník je bezúdržbový — ale niekoľko jednoduchých krokov ročne predĺži životnosť a estetiku vašej pergoly o desaťročia.",
    category: "Pergoly",
  }),
  enrich({
    slug: "zimna-zahrada-alebo-pergola-co-je-vhodnejsie",
    updated: "2026-12-08",
    title: "Zimná záhrada alebo pergola? Porovnanie, ktoré vám pomôže rozhodnúť sa",
    seoTitle: "Zimná záhrada alebo pergola? Porovnanie a ako sa rozhodnúť",
    seoDescription:
      "Zimná záhrada či pergola? Porovnanie podľa využitia, ceny, údržby a povolení. Plus tretia cesta: pergola, ktorú neskôr zasklíte.",
    date: "2025-09-28",
    image: "/images/zimna-zahrada-pergola-v2.jpg",
    excerpt: "Obe riešenia rozšíria terasu, ale každé inak. Porovnali sme ich v šiestich bodoch a pridali otázky, ktoré rozhodnutie uľahčia.",
    category: "Všeobecné",
    contentHtml: clanokZimnaVsPergolaHtml,
  }),
  enrich({
    slug: "premena-terasy-na-zimnu-zahradu",
    title: "Premena terasy na zimnú záhradu",
    date: "2025-06-07",
    image: "/images/premena-terasy-v2.jpg",
    excerpt: "Aké možnosti máte pri premene existujúcej terasy na plne uzatvárateľnú zimnú záhradu — od jednoduchého zasklenia po kompletnú konštrukciu.",
    category: "Zimné záhrady",
  }),
  enrich({
    slug: "zimna-zahrada-ako-investicia",
    title: "Zimná záhrada ako investícia",
    date: "2025-06-07",
    image: "/images/zimna-zahrada-investicia.jpg",
    excerpt: "Ako sa zvýši hodnota nehnuteľnosti s pridanou zimnou záhradou? Pohľad na návratnosť investície z viacerých uhlov.",
    category: "Zimné záhrady",
  }),
  enrich({
    slug: "zasklenie-terasy-a-jej-vyhody",
    updated: "2026-12-08",
    title: "Oplatí sa zasklenie terasy? Výhody, nevýhody a na čo si dať pozor",
    seoTitle: "Oplatí sa zasklenie terasy? Výhody, nevýhody a výber systému",
    seoDescription:
      "Kedy sa zasklenie terasy oplatí, aké má nevýhody a ako vybrať medzi rámovým a bezrámovým systémom. Praktický prehľad od Woodsteel.",
    date: "2025-04-14",
    image: "/images/zasklenie-terasy-blog.jpg",
    excerpt: "Zasklená terasa sa dá používať od jari do neskorej jesene, no nie je to obývačka. Prečítajte si, čo od nej čakať a ktorý systém zvoliť.",
    category: "Zasklenia",
    contentHtml: clanokZasklenieVyhodyHtml,
  }),
  enrich({
    slug: "poistenie-zimnej-zahrady",
    title: "Poistenie zimnej záhrady — na čo si dať pozor",
    date: "2025-01-21",
    image: "/images/poistenie.jpg",
    excerpt: "Krupobitie, víchor, vandalizmus — aké riziká pokrýva štandardné poistenie nehnuteľnosti a kedy je potrebné dopoistenie.",
    category: "Zimné záhrady",
  }),
  enrich({
    slug: "ako-si-vybrat-zimnu-zahradu",
    title: "Ako si vybrať zimnú záhradu?",
    date: "2024-11-29",
    image: "/images/zimna-zahrada-blog.jpg",
    excerpt: "Hliník vs. drevo, celoročná vs. sezónna, na mieru vs. typová — sprievodca rozhodovaním podľa vašich potrieb a rozpočtu.",
    category: "Zimné záhrady",
  }),
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString("sk-SK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Odhad času čítania v minútach.
 *
 * `contentLength` nesú staršie články zo seo-exportu; novšie si nesú rovno
 * HTML, takže z neho dĺžku dopočítame. 200 slov za minútu je bežný priemer.
 */
export function readingMinutes(post: BlogPost): number {
  const znaky =
    post.contentLength ??
    (post.contentHtml ? post.contentHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").length : 0);
  if (!znaky) return 3;
  return Math.max(2, Math.round(znaky / 6 / 200));
}

/** Kategórie, ktoré sa reálne vyskytujú — v poradí podľa počtu článkov. */
export function blogKategorie(): { nazev: string; pocet: number }[] {
  const mapa = new Map<string, number>();
  for (const p of blogPosts) mapa.set(p.category, (mapa.get(p.category) ?? 0) + 1);
  return [...mapa.entries()]
    .map(([nazev, pocet]) => ({ nazev, pocet }))
    .sort((a, b) => b.pocet - a.pocet);
}

/** Autor článku — s rozumným východiskovým stavom pre staršie články bez údaja. */
export function autorClanku(post: BlogPost) {
  return autori[post.author ?? "denis-nemec"];
}
