// Paslaugų puslapių turinys (tekstai – iš dabartinės vartumita.lt).
// Kiekvienas įrašas = vienas puslapis /<slug>, rodomas per pages/[slug].vue.

import type { IconName } from './icons'

export interface ServiceSection {
  id: string
  title: string
  paragraphs: string[]
  images: string[]
}

export interface ServicePage {
  slug: string
  /** Trumpas pavadinimas meniu */
  navTitle: string
  /** Puslapio H1 */
  title: string
  seo: { title: string; description: string }
  /** Įvadas po antrašte */
  paragraphs: string[]
  /** Papildomi paveiksliukai šalia teksto */
  images: string[]
  /** Pvz. vartų puslapyje – ką apima paslauga */
  highlights?: { icon: IconName; title: string }[]
  /** Pvz. vartų puslapyje – atskiros dalys su savo tekstu ir nuotraukomis */
  sections?: ServiceSection[]
}

export const services: ServicePage[] = [
  {
    slug: 'vartai',
    navTitle: 'Vartai',
    title: 'Vartų gamyba ir montavimas',
    seo: {
      title: 'Vartų gamyba ir montavimas | Vartumita, UAB',
      description:
        'Vartų gamyba ir montavimas | Garažo vartai | Kiemo vartai | Pramoniniai vartai | Greitaeigiai vartai | Vartų, automatikų montavimas bei remontas',
    },
    paragraphs: [],
    images: [],
    highlights: [
      { icon: 'garazo-vartai', title: 'Garažo vartai' },
      { icon: 'kiemo-vartai', title: 'Kiemo vartai' },
      { icon: 'pramoniniai-vartai', title: 'Pramoniniai vartai' },
      { icon: 'greitaeigiai-vartai', title: 'Greitaeigiai vartai' },
      { icon: 'automatika', title: 'Vartų automatikų montavimas' },
      { icon: 'remontas', title: 'Vartų, automatikų remontas' },
    ],
    sections: [
      {
        id: 'kiemo-vartai',
        title: 'Kiemo vartai, jų automatikos remontas',
        paragraphs: [
          'Kiemo vartai atlieka ne tik praktinę, bet ir estetinę funkciją. Tai svarbus elementas, papildantis aplinką ir pastato fasadą. Padėsime pasirinkti tinkamiausią vartų dizainą ir techninius sprendimus, kad jie ne tik dailiai atrodytų, bet ir būtų tvirti, ilgaamžiai bei saugūs. Dirbame su visų gamintojų produkcija, todėl klientams galime pasiūlyti itin platų pasirinkimą. Dizaino įvairovė leidžia mūsų klientams lengvai rasti norimus vartus naujiems objektams ar priderinti juos prie jau įrengtos tvoros, vartelių.',
          'Siūlome galimybę rinktis varstomus arba stumdomus kiemo vartus iš metalo, skardos lankstinių, medžio. Vartų tipas glaudžiai susijęs su jų funkcionalumu, todėl patarsime, koks sprendimas bus optimalus, įvertinsime vartų dydį, aplinką ir naudojimo poreikius.',
          'Kiemo vartai gali būti derinami su automatika – tai papildomas patogumas ir funkcionalumas, naudingas tiek namų aplinkai, tiek įvairios paskirties komerciniuose objektuose. Įvertinsime vartų naudojimo aplinkybes ir patarsime, kokią automatiką rinktis. Siekiant ilgaamžio ir patikimo sprendimo svarbu įvertinti vartų funkcijas, klimato sąlygas.',
        ],
        images: ['kiemo-vartai-ir-varteliai-39', 'domofonai-ir-el-spynos-2'],
      },
      {
        id: 'garazo-vartai',
        title: 'Garažo vartai, jų automatikos remontas',
        paragraphs: [
          'Garažo vartai atlieka itin svarbią apsauginę funkciją ir yra vienu iš pastato konstrukcinių elementų. Tokie vartai montuojami tiek privačiuose namuose ar daugiabučiuose, tiek komercinės paskirties pastatuose, o universalus dydžių pasirinkimas leidžia juos pritaikyti įvairiuose objektuose.',
          'Vienas svarbiausių garažo vartų patogumų yra automatika. Mūsų specialistai įvertins tokius veiksnius kaip vartų funkcionalumas, saugumo reikalavimai ir reikalingi priedai. Tinkamai parinkta automatika – tai sprendimas, kuris užtikrins patogų vartų naudojimą ir ilgaamžiškumą.',
          'Bendradarbiaujame su įvairiais gamintojais, todėl galite rinktis iš plataus vartų asortimento. Tai galimybė pasirinkti poreikius atitinkantį funkcionalumą ir prie pastato fasado derančius dizaino sprendimus. Garažo vartai su automatika yra nepakeičiamas sprendimas įrengiant individualius namus, kotedžus, o jų funkcionalumas leidžia efektyviai organizuoti tokius darbus kaip automobilių priežiūra ar sandėliavimas komerciniuose pastatuose.',
          'Patikėkite garažo vartų įrengimą ir priežiūrą mūsų specialistams ir galėsite mėgautis jų teikiamais privalumais bei dailia išvaizda.',
        ],
        images: ['garazo-vartu-pvz-3', 'garazo-vartu-pvz-7'],
      },
    ],
  },
  {
    slug: 'tvoros',
    navTitle: 'Tvoros',
    title: 'Tvorų gamyba ir montavimas',
    seo: {
      title: 'Tvorų gamyba ir montavimas Kaune | Vartumita, UAB',
      description:
        'Tvorų gamybos ir montavimo paslaugos | Vartų ir įėjimo vartelių montavimas | Domofonų ir elektronspynių montavimas | Garantinis ir pogarantinis taisymas',
    },
    paragraphs: [
      'Tvora reikalinga kiekvienam objektui: individualiems namams ir daugiabučiams, įvairios paskirties komerciniams pastatams, sklypams. Tvora užtikrina saugumą ir privatumą, be to, graži tvora papildo pastato eksterjerą ir aplinką.',
      'Gaminame ir montuojame įvairių tipų ir konstrukcijos tvoras, projektuojame papildomus sprendimus, tokius kaip vartai ar varteliai. Priklausomai nuo poreikių, galima rinktis įvairių išmatavimų tvorą. Betonuojame pamatus, įrengiame tvoros stulpus. Siūlome patikimus ir ilgaamžius sprendimus, kurie puikiai užtikrina saugumą ir atlieka estetinę funkciją, yra pritaikyti mūsų krašto klimato sąlygoms.',
      'Gamybai naudojame laiko patikrintus sprendimus ir aukštos kokybės medžiagas, todėl tvoros yra patikimos, saugios ir ilgaamžės. Tai investicija, kuri tarnaus daugybę metų ir kaskart džiugins puikia išvaizda. Mūsų specialistai padės pasirinkti tinkamiausią tvorą pagal poreikius, pastato tipą ir individualius pageidavimus tvoros dizainui, pasirūpins gamyba ir kokybišku montavimu. Projektuodami tvoras prioritetą teikiame saugumui, patikimumui ir aukštai kokybei, todėl mūsų tvoros tarnaus ne vieną dešimtmetį.',
    ],
    images: ['tvoros-pvz-16', 'tvoros-pvz-19'],
  },
  {
    slug: 'krovimo-sistemos',
    navTitle: 'Krovimo sistemos',
    title: 'Krovimo sistemų gamyba ir montavimas',
    seo: {
      title: 'Krovimo sistemų gamyba ir montavimas | Vartumita, UAB',
      description:
        'Pramoninių krovimo sistemų gamybos ir montavimo paslaugos | Pramoninių krovimo sistemų automatikos įdiegimas | Atliekame profilaktinę patikrą ir remontą',
    },
    paragraphs: [
      'Gerai veikianti ir funkcionali krovimo sistema yra nepakeičiama pagalba sandėliuose, parduotuvėse ir kitose komercinės paskirties patalpose, kur vyksta prekių judėjimas. Automatika padeda sutaupyti laiką, sumažinti darbo jėgos sąnaudas ir užtikrina saugų krovinio iškrovimą bei pakrovimą.',
      'Projektuojame ir įrengiame krovimo sistemas, skirtas pakrovimo ir iškrovimo darbams. Padėsime įvertinti poreikius ir pasirinkti tinkamiausią sprendimą, kuris užtikrins greitą ir efektyvų darbą. Krovimo sistemos gali būti montuojamos kartu su pramoniniais vartais, rampomis ir kita papildoma įranga. Dirbame su patikimų gamintojų įranga, kuri užtikrina patikimumą ir ilgaamžiškumą bei suteikia galimybę mūsų klientams rasti optimaliausią sprendimą. Teikiame krovimo sistemų priežiūros paslaugas, atliekame automatikos remontą. Visos paslaugos iš vienų rankų užtikrina nenutrūkstamą darbą ir sutrumpina prastovų dėl gedimų laikotarpį. Rinkitės kokybiškus ir patikimus sprendimus, kurie užtikrins jūsų veiklos efektyvumą.',
    ],
    images: ['greitaeigiai-pramoniniai-vartai'],
  },
  {
    slug: 'kelio-uztvarai',
    navTitle: 'Kelio užtvarai',
    title: 'Kelio užtvarų gamyba ir montavimas',
    seo: {
      title: 'Kelio užtvarų gamyba ir montavimas Kaune | Vartumita, UAB',
      description:
        'Kokybiškai ir nebrangiai montuojame kelio užtvarus, šlagbaumus bei jų automatiką | Atliekame profilaktinę patikrą ir remontą',
    },
    paragraphs: [
      'Kelio užtvarai yra naudojami privačiose ir komercinės paskirties stovėjimo aikštelėse. Tai praktiškas ir funkcionalus sprendimas, kuris riboja transporto priemonių patekimą į teritoriją ir dalinai atlieka vartų funkciją. Šlagbaumai neriboja erdvės, todėl puikiai atrodo ir gali būti įrengiami ne tik didelėse komercinėse teritorijose, bet ir mažuose kiemuose ar privačiose stovėjimo aikštelėse. Šlagbaumai gali skirtis įvairiais parametrais: montavimo aukščiu, ilgiu, valdymo principu.',
      'Dažniausiai tokie kelio užtvarai yra montuojami su automatika, kuri gali turėti įvairių funkcijų: galima suteikti galimybę patekti į teritoriją ribotam kiekiui transporto priemonių, užtvaras gali būti pakeliamas automatiškai arba naudojant identifikacines priemones – magnetinę kortelę, pultelį ar telefoninį skambutį.',
      'Mūsų specialistai padės įvertinti poreikius ir pasirinkti tinkamiausią sprendimą lauko teritorijos apsaugai. Kelio užtvarai gali būti derinami su įvairaus stiliaus tvoromis, o pagal poreikius parinkta automatika tarnaus ilgai ir tiksliai.',
    ],
    images: ['kelio-uztvarai-pvz'],
  },
  {
    slug: 'domofonai-ir-elektronines-spynos',
    navTitle: 'Domofonai ir elektroninės spynos',
    title: 'Domofonų, elektroninių spynų montavimas ir remontas',
    seo: {
      title: 'Domofonų, elektroninių spynų montavimas ir remontas Kaune | Vartumita, UAB',
      description:
        'Domofonų bei elektroninių spynų montavimo paslaugos | Atliekame jų profilaktinę patikrą ir remontą',
    },
    paragraphs: [
      'Domofonai ir el. spynos – tai ne tik patogus funkcionalumas, bet ir saugumo garantija. Jie puikiai atlieka savo funkciją daugiabučiuose ir privačiuose namuose, komercinės paskirties pastatuose. Bendradarbiaujame su patikimais pažangių užrakto sistemų gamintojais, todėl savo klientams suteikiame galimybę rinktis platų funkcionalumą: vaizdo ir garso sistemas, nuotolinį valdymą ir kt. Atsižvelgdami į kliento poreikius, padedame pasirinkti tinkamiausią sprendimą ir atliekame montavimo bei priežiūros darbus.',
      'Visas paslaugas gausite iš vienų rankų, todėl nereikės sukti galvos dėl užrakto sistemos veikimo ar garantinio aptarnavimo. Domofonai ir el. spynos gali būti derinami su įvairia apsaugos įranga, taip išplečiant jų funkcionalumą. Įėjimo / išėjimo kontrolė padeda apsaugoti patalpas nuo nepageidaujamų svečių, riboti lankytojų srautus. Tokios sistemos yra patogios, nes suteikia galimybę užraktą valdyti nuotoliniu būdu – tai svarbus privalumas, užtikrinantis patogumą tiek namuose, tiek komercinės paskirties patalpose.',
    ],
    images: ['domofonai-ir-el-spynos-2'],
  },
  {
    slug: 'iejimo-varteliai',
    navTitle: 'Įėjimo varteliai',
    title: 'Įėjimo vartelių montavimas ir priežiūra',
    seo: {
      title: 'Įėjimo vartelių gamyba ir montavimas Kaune | Vartumita, UAB',
      description:
        'Įėjimo vartelių montavimas, remontas, priežiūra | Vartelių gamybai parenkamos medžiagos derinamos prie teritoriją juosiančios tvoros tipo',
    },
    paragraphs: [
      'Gaminame ir montuojame įėjimo vartelius. Vartelių gamybai parenkamos medžiagos derinamos prie teritoriją juosiančios tvoros tipo. Taip pat galime įmontuoti ir elektroninę spyną arba domofoną.',
    ],
    images: ['vartai-tvoros-kelio-uztvarai-12', 'varteliai-pvz-3'],
  },
]

export const findService = (slug: string) => services.find((s) => s.slug === slug)
