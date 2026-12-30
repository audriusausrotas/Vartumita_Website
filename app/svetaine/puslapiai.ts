// Svetainės puslapiai ir jų pradinis turinys. Klientui pakeitus puslapį Platformoje, rodomas jo variantas, o šis – kol nekeistas.
// keys – iš kurių senųjų laukų paimti reikšmes, pakeistas dar iki blokų.
import { galleryImages } from '../data/gallery'
import { ownImageSrc } from '../utils/ownImageSrc'
import type { PageDef, RichNode, SiteImage } from './tipai'

const own = (name: string): SiteImage => ({ src: ownImageSrc(name) })
const p = (...paragraphs: string[]): RichNode[] => paragraphs.map((text) => ({ kind: 'p', lines: [[{ text }]] }))

export const pages: PageDef[] = [
  {
    id: 'pradinis',
    path: '/',
    title: 'Pradinis',
    seo: {
      title: 'Tvoros, vartai ir jų automatikos montavimas | Vartumita, UAB',
      description: 'Vartų ir jų automatikos gamybos ir montavimo paslaugos | Garažo vartai | Kiemo vartai | Pramoniniai vartai | Greitaeigiai vartai | Įėjimo varteliai',
    },
    keys: { title: 'home.seo.title', description: 'home.seo.description' },
    blocks: [
      {
        id: 'virsus',
        type: 'virsus',
        data: {
          title: 'Vartų ir jų automatikos gamybos ir montavimo paslaugos',
          image: [own('vartai-tvoros-kelio-uztvarai-7')],
          button: 'Susisiekite',
          link: '/kontaktai',
        },
        keys: { title: 'home.hero.title', image: 'images.home.hero', button: 'home.hero.button' },
      },
      {
        id: 'apie',
        type: 'tekstas',
        data: {
          eyebrow: 'Apie mus',
          title: 'Vartų, tvorų gamyba ir priežiūra',
          text: p('UAB „Vartumita“ specializuojasi kiemo ir garažo vartų, tvorų, kelio užtvarų srityje. Projektuojame, įrengiame ir teikiame visapusę priežiūrą bei remonto paslaugas. Taip pat įrengiame krovimo sistemas, domofonus bei el. spynas. Mūsų paslaugos skirtos individualiems klientams ir įmonėms. Projektuojame kiemo vartus bei tvoras privatiems ir komerciniams objektams. Mūsų produktai ir darbų sauga atitinka visus Europos Sąjungos keliamus reikalavimus. Siūlome patikimus ir ilgaamžius sprendimus, kuriais galima pasitikėti. Paslaugas teikiame visoje Lietuvoje, tapsime patikimu partneriu įgyvendinant tiek mažus, tiek ir didelius projektus.', 'Dirbame su visų gamintojų produkcija, todėl mūsų klientai turi laisvę rinktis norimus produktus.', 'Siūlome lanksčius ir nestandartinius sprendimus tiek verslo, tiek individualiems klientams. Mūsų specialistai visada patars ir suteiks išsamią konsultaciją, todėl pasirinksite tinkamiausią sprendimą. Susikurkite savo vartų ar tvoros viziją, o mes pasirūpinsime jos įgyvendinimu nuo projektavimo ir įrengimo iki garantinės priežiūros.'),
          button: 'Paslaugos',
          link: '/paslaugos',
        },
        keys: { eyebrow: 'home.about.eyebrow', title: 'home.about.title', text: 'home.about.paragraphs', button: 'home.about.button' },
      },
      {
        id: 'vartai',
        type: 'korteles',
        data: {
          eyebrow: 'Vartai',
          title: 'Vartų gamybos ir montavimo paslaugos',
          text: p('Teikiame kokybiškas vartų gamybos ir montavimo paslaugas. Dirbame su visais Lietuvoje veikiančiais vartų gamintojais.'),
          button: 'Plačiau',
          contactLine: true,
          perRow: '3',
          items: [
            { title: 'Garažo vartai', icon: 'garazo-vartai', link: '/vartai#garazo-vartai' },
            { title: 'Kiemo vartai', icon: 'kiemo-vartai', link: '/vartai#kiemo-vartai' },
            { title: 'Pramoniniai vartai', icon: 'pramoniniai-vartai', link: '/vartai' },
            { title: 'Greitaeigiai vartai', icon: 'greitaeigiai-vartai', link: '/vartai' },
            { title: 'Krovimo sistemos', icon: 'krovimo-sistemos', link: '/krovimo-sistemos' },
            { title: 'Įėjimo varteliai', icon: 'iejimo-varteliai', link: '/iejimo-varteliai' },
          ],
        },
        keys: {
          eyebrow: 'home.gates.eyebrow',
          title: 'home.gates.title',
          text: 'home.gates.text',
          button: 'common.more',
          'items.0.title': 'home.gateCards.garazo-vartai',
          'items.1.title': 'home.gateCards.kiemo-vartai',
          'items.2.title': 'home.gateCards.pramoniniai-vartai',
          'items.3.title': 'home.gateCards.greitaeigiai-vartai',
          'items.4.title': 'home.gateCards.krovimo-sistemos',
          'items.5.title': 'home.gateCards.iejimo-varteliai',
        },
      },
      {
        id: 'paslaugos',
        type: 'korteles',
        data: {
          eyebrow: 'Paslaugos',
          title: 'Vartų ir automatikų įdiegimo ir priežiūros paslaugos',
          button: 'Plačiau',
          perRow: '4',
          background: 'mist',
          items: [
            {
              title: 'Vartų automatikos įdiegimas',
              icon: 'automatika',
              text: 'Kokybiškai ir greitai montuojame vartų automatiką.',
              link: '/vartai',
            },
            {
              title: 'Krovimo sistemų montavimas',
              icon: 'krovimo-sistemos',
              text: 'Teikiame pramoninių krovimo sistemų montavimo paslaugas.',
              link: '/krovimo-sistemos',
            },
            {
              title: 'Kelio užtvarų montavimas',
              icon: 'kelio-uztvarai',
              text: 'Greitai ir nebrangiai montuojame kelio užtvarus ir šlagbaumus.',
              link: '/kelio-uztvarai',
            },
            {
              title: 'Domofonai ir elektroninės spynos',
              icon: 'domofonai',
              text: 'Telefonspynių bei elektronspynių montavimas ir priežiūra.',
              link: '/domofonai-ir-elektronines-spynos',
            },
          ],
        },
        keys: {
          eyebrow: 'home.services.eyebrow',
          title: 'home.services.title',
          button: 'common.more',
          'items.0.title': 'home.serviceCards.automatika.title',
          'items.0.text': 'home.serviceCards.automatika.text',
          'items.1.title': 'home.serviceCards.krovimo-sistemos.title',
          'items.1.text': 'home.serviceCards.krovimo-sistemos.text',
          'items.2.title': 'home.serviceCards.kelio-uztvarai.title',
          'items.2.text': 'home.serviceCards.kelio-uztvarai.text',
          'items.3.title': 'home.serviceCards.domofonai.title',
          'items.3.text': 'home.serviceCards.domofonai.text',
        },
      },
      {
        id: 'tvoros',
        type: 'virsus',
        data: {
          title: 'Tvorų gamyba ir montavimas',
          image: [own('vartai-tvoros-kelio-uztvarai-1')],
          button: 'Plačiau',
          link: '/tvoros',
        },
        keys: { title: 'home.fences.title', image: 'images.home.fences', button: 'home.fences.button' },
      },
      { id: 'susisiekti', type: 'susisiekti', data: {} },
    ],
  },
  {
    id: 'paslaugos',
    path: '/paslaugos',
    title: 'Paslaugos',
    seo: {
      title: 'Tvorų, vartų ir jų priedų montavimo, remonto paslaugos Kaune | Vartumita, UAB',
      description: 'Vartų, tvorų gamyba ir montavimas | Vartų automatikų montavimas | Vartų automatikų remontas | Įėjimo vartelių montavimas | Kelio užtvarų montavimas',
    },
    keys: { title: 'services.seo.title', description: 'services.seo.description' },
    blocks: [
      {
        id: 'virsus',
        type: 'virsus',
        data: { title: 'Tvorų, vartų ir jų priedų montavimo, remonto paslaugos' },
        keys: { title: 'services.title' },
      },
      {
        id: 'korteles',
        type: 'korteles',
        data: {
          button: 'Daugiau',
          perRow: '4',
          background: 'mist',
          items: [
            { title: 'Vartų gamyba ir montavimas', icon: 'kiemo-vartai', link: '/vartai' },
            { title: 'Vartų automatikų montavimas', icon: 'automatika', link: '/vartai' },
            { title: 'Vartų, automatikų remontas', icon: 'remontas', link: '/vartai' },
            { title: 'Įėjimo vartelių montavimas', icon: 'iejimo-varteliai', link: '/iejimo-varteliai' },
            { title: 'Tvorų montavimas', icon: 'tvoros', link: '/tvoros' },
            { title: 'Krovimo sistemų montavimas', icon: 'krovimo-sistemos', link: '/krovimo-sistemos' },
            { title: 'Kelio užtvarų montavimas', icon: 'kelio-uztvarai', link: '/kelio-uztvarai' },
            { title: 'Domofonai ir elektroninės spynos', icon: 'domofonai', link: '/domofonai-ir-elektronines-spynos' },
          ],
        },
        keys: {
          button: 'common.details',
          'items.0.title': 'services.cards.vartu-gamyba',
          'items.1.title': 'services.cards.automatika',
          'items.2.title': 'services.cards.remontas',
          'items.3.title': 'services.cards.iejimo-varteliai',
          'items.4.title': 'services.cards.tvoros',
          'items.5.title': 'services.cards.krovimo-sistemos',
          'items.6.title': 'services.cards.kelio-uztvarai',
          'items.7.title': 'services.cards.domofonai',
        },
      },
      { id: 'susisiekti', type: 'susisiekti', data: {} },
    ],
  },
  {
    id: 'vartai',
    path: '/vartai',
    title: 'Vartai',
    seo: {
      title: 'Vartų gamyba ir montavimas | Vartumita, UAB',
      description: 'Vartų gamyba ir montavimas | Garažo vartai | Kiemo vartai | Pramoniniai vartai | Greitaeigiai vartai | Vartų, automatikų montavimas bei remontas',
    },
    keys: { title: 'service.vartai.seo.title', description: 'service.vartai.seo.description' },
    blocks: [
      { id: 'virsus', type: 'virsus', data: { title: 'Vartų gamyba ir montavimas' }, keys: { title: 'service.vartai.title' } },
      {
        id: 'ikonos',
        type: 'privalumai',
        data: {
          items: [
            { title: 'Garažo vartai', icon: 'garazo-vartai' },
            { title: 'Kiemo vartai', icon: 'kiemo-vartai' },
            { title: 'Pramoniniai vartai', icon: 'pramoniniai-vartai' },
            { title: 'Greitaeigiai vartai', icon: 'greitaeigiai-vartai' },
            { title: 'Vartų automatikų montavimas', icon: 'automatika' },
            { title: 'Vartų, automatikų remontas', icon: 'remontas' },
          ],
        },
        keys: {
          'items.0.title': 'service.vartai.highlights.garazo-vartai',
          'items.1.title': 'service.vartai.highlights.kiemo-vartai',
          'items.2.title': 'service.vartai.highlights.pramoniniai-vartai',
          'items.3.title': 'service.vartai.highlights.greitaeigiai-vartai',
          'items.4.title': 'service.vartai.highlights.automatika',
          'items.5.title': 'service.vartai.highlights.remontas',
        },
      },
      {
        id: 'kiemo-vartai',
        type: 'tekstas-foto',
        data: {
          title: 'Kiemo vartai, jų automatikos remontas',
          text: p('Kiemo vartai atlieka ne tik praktinę, bet ir estetinę funkciją. Tai svarbus elementas, papildantis aplinką ir pastato fasadą. Padėsime pasirinkti tinkamiausią vartų dizainą ir techninius sprendimus, kad jie ne tik dailiai atrodytų, bet ir būtų tvirti, ilgaamžiai bei saugūs. Dirbame su visų gamintojų produkcija, todėl klientams galime pasiūlyti itin platų pasirinkimą. Dizaino įvairovė leidžia mūsų klientams lengvai rasti norimus vartus naujiems objektams ar priderinti juos prie jau įrengtos tvoros, vartelių.', 'Siūlome galimybę rinktis varstomus arba stumdomus kiemo vartus iš metalo, skardos lankstinių, medžio. Vartų tipas glaudžiai susijęs su jų funkcionalumu, todėl patarsime, koks sprendimas bus optimalus, įvertinsime vartų dydį, aplinką ir naudojimo poreikius.', 'Kiemo vartai gali būti derinami su automatika – tai papildomas patogumas ir funkcionalumas, naudingas tiek namų aplinkai, tiek įvairios paskirties komerciniuose objektuose. Įvertinsime vartų naudojimo aplinkybes ir patarsime, kokią automatiką rinktis. Siekiant ilgaamžio ir patikimo sprendimo svarbu įvertinti vartų funkcijas, klimato sąlygas.'),
          images: [own('kiemo-vartai-ir-varteliai-39'), own('domofonai-ir-el-spynos-2')],
          button: 'Užsakyti',
          link: '#susisiekti',
          anchor: 'kiemo-vartai',
        },
        keys: {
          title: 'service.vartai.sections.kiemo-vartai.title',
          text: 'service.vartai.sections.kiemo-vartai.paragraphs',
          images: 'images.service.vartai.kiemo-vartai',
          button: 'service.vartai.orderButton',
        },
      },
      {
        id: 'garazo-vartai',
        type: 'tekstas-foto',
        data: {
          title: 'Garažo vartai, jų automatikos remontas',
          text: p('Garažo vartai atlieka itin svarbią apsauginę funkciją ir yra vienu iš pastato konstrukcinių elementų. Tokie vartai montuojami tiek privačiuose namuose ar daugiabučiuose, tiek komercinės paskirties pastatuose, o universalus dydžių pasirinkimas leidžia juos pritaikyti įvairiuose objektuose.', 'Vienas svarbiausių garažo vartų patogumų yra automatika. Mūsų specialistai įvertins tokius veiksnius kaip vartų funkcionalumas, saugumo reikalavimai ir reikalingi priedai. Tinkamai parinkta automatika – tai sprendimas, kuris užtikrins patogų vartų naudojimą ir ilgaamžiškumą.', 'Bendradarbiaujame su įvairiais gamintojais, todėl galite rinktis iš plataus vartų asortimento. Tai galimybė pasirinkti poreikius atitinkantį funkcionalumą ir prie pastato fasado derančius dizaino sprendimus. Garažo vartai su automatika yra nepakeičiamas sprendimas įrengiant individualius namus, kotedžus, o jų funkcionalumas leidžia efektyviai organizuoti tokius darbus kaip automobilių priežiūra ar sandėliavimas komerciniuose pastatuose.', 'Patikėkite garažo vartų įrengimą ir priežiūrą mūsų specialistams ir galėsite mėgautis jų teikiamais privalumais bei dailia išvaizda.'),
          images: [own('garazo-vartu-pvz-3'), own('garazo-vartu-pvz-7')],
          button: 'Užsakyti',
          side: 'left',
          background: 'mist',
          link: '#susisiekti',
          anchor: 'garazo-vartai',
        },
        keys: {
          title: 'service.vartai.sections.garazo-vartai.title',
          text: 'service.vartai.sections.garazo-vartai.paragraphs',
          images: 'images.service.vartai.garazo-vartai',
          button: 'service.vartai.orderButton',
        },
      },
      { id: 'susisiekti', type: 'susisiekti', data: {} },
    ],
  },
  {
    id: 'tvoros',
    path: '/tvoros',
    title: 'Tvoros',
    seo: {
      title: 'Tvorų gamyba ir montavimas Kaune | Vartumita, UAB',
      description: 'Tvorų gamybos ir montavimo paslaugos | Vartų ir įėjimo vartelių montavimas | Domofonų ir elektronspynių montavimas | Garantinis ir pogarantinis taisymas',
    },
    keys: { title: 'service.tvoros.seo.title', description: 'service.tvoros.seo.description' },
    blocks: [
      { id: 'virsus', type: 'virsus', data: { title: 'Tvorų gamyba ir montavimas' }, keys: { title: 'service.tvoros.title' } },
      {
        id: 'tekstas',
        type: 'tekstas-foto',
        data: {
          text: p('Tvora reikalinga kiekvienam objektui: individualiems namams ir daugiabučiams, įvairios paskirties komerciniams pastatams, sklypams. Tvora užtikrina saugumą ir privatumą, be to, graži tvora papildo pastato eksterjerą ir aplinką.', 'Gaminame ir montuojame įvairių tipų ir konstrukcijos tvoras, projektuojame papildomus sprendimus, tokius kaip vartai ar varteliai. Priklausomai nuo poreikių, galima rinktis įvairių išmatavimų tvorą. Betonuojame pamatus, įrengiame tvoros stulpus. Siūlome patikimus ir ilgaamžius sprendimus, kurie puikiai užtikrina saugumą ir atlieka estetinę funkciją, yra pritaikyti mūsų krašto klimato sąlygoms.', 'Gamybai naudojame laiko patikrintus sprendimus ir aukštos kokybės medžiagas, todėl tvoros yra patikimos, saugios ir ilgaamžės. Tai investicija, kuri tarnaus daugybę metų ir kaskart džiugins puikia išvaizda. Mūsų specialistai padės pasirinkti tinkamiausią tvorą pagal poreikius, pastato tipą ir individualius pageidavimus tvoros dizainui, pasirūpins gamyba ir kokybišku montavimu. Projektuodami tvoras prioritetą teikiame saugumui, patikimumui ir aukštai kokybei, todėl mūsų tvoros tarnaus ne vieną dešimtmetį.'),
          images: [own('tvoros-pvz-16'), own('tvoros-pvz-19')],
          contactLine: true,
        },
        keys: { text: 'service.tvoros.paragraphs', images: 'images.service.tvoros.intro' },
      },
      { id: 'susisiekti', type: 'susisiekti', data: {} },
    ],
  },
  {
    id: 'krovimo-sistemos',
    path: '/krovimo-sistemos',
    title: 'Krovimo sistemos',
    seo: {
      title: 'Krovimo sistemų gamyba ir montavimas | Vartumita, UAB',
      description: 'Pramoninių krovimo sistemų gamybos ir montavimo paslaugos | Pramoninių krovimo sistemų automatikos įdiegimas | Atliekame profilaktinę patikrą ir remontą',
    },
    keys: { title: 'service.krovimo-sistemos.seo.title', description: 'service.krovimo-sistemos.seo.description' },
    blocks: [
      {
        id: 'virsus',
        type: 'virsus',
        data: { title: 'Krovimo sistemų gamyba ir montavimas' },
        keys: { title: 'service.krovimo-sistemos.title' },
      },
      {
        id: 'tekstas',
        type: 'tekstas-foto',
        data: {
          text: p('Gerai veikianti ir funkcionali krovimo sistema yra nepakeičiama pagalba sandėliuose, parduotuvėse ir kitose komercinės paskirties patalpose, kur vyksta prekių judėjimas. Automatika padeda sutaupyti laiką, sumažinti darbo jėgos sąnaudas ir užtikrina saugų krovinio iškrovimą bei pakrovimą.', 'Projektuojame ir įrengiame krovimo sistemas, skirtas pakrovimo ir iškrovimo darbams. Padėsime įvertinti poreikius ir pasirinkti tinkamiausią sprendimą, kuris užtikrins greitą ir efektyvų darbą. Krovimo sistemos gali būti montuojamos kartu su pramoniniais vartais, rampomis ir kita papildoma įranga. Dirbame su patikimų gamintojų įranga, kuri užtikrina patikimumą ir ilgaamžiškumą bei suteikia galimybę mūsų klientams rasti optimaliausią sprendimą. Teikiame krovimo sistemų priežiūros paslaugas, atliekame automatikos remontą. Visos paslaugos iš vienų rankų užtikrina nenutrūkstamą darbą ir sutrumpina prastovų dėl gedimų laikotarpį. Rinkitės kokybiškus ir patikimus sprendimus, kurie užtikrins jūsų veiklos efektyvumą.'),
          images: [own('greitaeigiai-pramoniniai-vartai')],
          contactLine: true,
        },
        keys: { text: 'service.krovimo-sistemos.paragraphs', images: 'images.service.krovimo-sistemos.intro' },
      },
      { id: 'susisiekti', type: 'susisiekti', data: {} },
    ],
  },
  {
    id: 'kelio-uztvarai',
    path: '/kelio-uztvarai',
    title: 'Kelio užtvarai',
    seo: {
      title: 'Kelio užtvarų gamyba ir montavimas Kaune | Vartumita, UAB',
      description: 'Kokybiškai ir nebrangiai montuojame kelio užtvarus, šlagbaumus bei jų automatiką | Atliekame profilaktinę patikrą ir remontą',
    },
    keys: { title: 'service.kelio-uztvarai.seo.title', description: 'service.kelio-uztvarai.seo.description' },
    blocks: [
      {
        id: 'virsus',
        type: 'virsus',
        data: { title: 'Kelio užtvarų gamyba ir montavimas' },
        keys: { title: 'service.kelio-uztvarai.title' },
      },
      {
        id: 'tekstas',
        type: 'tekstas-foto',
        data: {
          text: p('Kelio užtvarai yra naudojami privačiose ir komercinės paskirties stovėjimo aikštelėse. Tai praktiškas ir funkcionalus sprendimas, kuris riboja transporto priemonių patekimą į teritoriją ir dalinai atlieka vartų funkciją. Šlagbaumai neriboja erdvės, todėl puikiai atrodo ir gali būti įrengiami ne tik didelėse komercinėse teritorijose, bet ir mažuose kiemuose ar privačiose stovėjimo aikštelėse. Šlagbaumai gali skirtis įvairiais parametrais: montavimo aukščiu, ilgiu, valdymo principu.', 'Dažniausiai tokie kelio užtvarai yra montuojami su automatika, kuri gali turėti įvairių funkcijų: galima suteikti galimybę patekti į teritoriją ribotam kiekiui transporto priemonių, užtvaras gali būti pakeliamas automatiškai arba naudojant identifikacines priemones – magnetinę kortelę, pultelį ar telefoninį skambutį.', 'Mūsų specialistai padės įvertinti poreikius ir pasirinkti tinkamiausią sprendimą lauko teritorijos apsaugai. Kelio užtvarai gali būti derinami su įvairaus stiliaus tvoromis, o pagal poreikius parinkta automatika tarnaus ilgai ir tiksliai.'),
          images: [own('kelio-uztvarai-pvz')],
          contactLine: true,
        },
        keys: { text: 'service.kelio-uztvarai.paragraphs', images: 'images.service.kelio-uztvarai.intro' },
      },
      { id: 'susisiekti', type: 'susisiekti', data: {} },
    ],
  },
  {
    id: 'domofonai-ir-elektronines-spynos',
    path: '/domofonai-ir-elektronines-spynos',
    title: 'Domofonai ir el. spynos',
    seo: {
      title: 'Domofonų, elektroninių spynų montavimas ir remontas Kaune | Vartumita, UAB',
      description: 'Domofonų bei elektroninių spynų montavimo paslaugos | Atliekame jų profilaktinę patikrą ir remontą',
    },
    keys: {
      title: 'service.domofonai-ir-elektronines-spynos.seo.title',
      description: 'service.domofonai-ir-elektronines-spynos.seo.description',
    },
    blocks: [
      {
        id: 'virsus',
        type: 'virsus',
        data: { title: 'Domofonų, elektroninių spynų montavimas ir remontas' },
        keys: { title: 'service.domofonai-ir-elektronines-spynos.title' },
      },
      {
        id: 'tekstas',
        type: 'tekstas-foto',
        data: {
          text: p('Domofonai ir el. spynos – tai ne tik patogus funkcionalumas, bet ir saugumo garantija. Jie puikiai atlieka savo funkciją daugiabučiuose ir privačiuose namuose, komercinės paskirties pastatuose. Bendradarbiaujame su patikimais pažangių užrakto sistemų gamintojais, todėl savo klientams suteikiame galimybę rinktis platų funkcionalumą: vaizdo ir garso sistemas, nuotolinį valdymą ir kt. Atsižvelgdami į kliento poreikius, padedame pasirinkti tinkamiausią sprendimą ir atliekame montavimo bei priežiūros darbus.', 'Visas paslaugas gausite iš vienų rankų, todėl nereikės sukti galvos dėl užrakto sistemos veikimo ar garantinio aptarnavimo. Domofonai ir el. spynos gali būti derinami su įvairia apsaugos įranga, taip išplečiant jų funkcionalumą. Įėjimo / išėjimo kontrolė padeda apsaugoti patalpas nuo nepageidaujamų svečių, riboti lankytojų srautus. Tokios sistemos yra patogios, nes suteikia galimybę užraktą valdyti nuotoliniu būdu – tai svarbus privalumas, užtikrinantis patogumą tiek namuose, tiek komercinės paskirties patalpose.'),
          images: [own('domofonai-ir-el-spynos-2')],
          contactLine: true,
        },
        keys: {
          text: 'service.domofonai-ir-elektronines-spynos.paragraphs',
          images: 'images.service.domofonai-ir-elektronines-spynos.intro',
        },
      },
      { id: 'susisiekti', type: 'susisiekti', data: {} },
    ],
  },
  {
    id: 'iejimo-varteliai',
    path: '/iejimo-varteliai',
    title: 'Įėjimo varteliai',
    seo: {
      title: 'Įėjimo vartelių gamyba ir montavimas Kaune | Vartumita, UAB',
      description: 'Įėjimo vartelių montavimas, remontas, priežiūra | Vartelių gamybai parenkamos medžiagos derinamos prie teritoriją juosiančios tvoros tipo',
    },
    keys: { title: 'service.iejimo-varteliai.seo.title', description: 'service.iejimo-varteliai.seo.description' },
    blocks: [
      {
        id: 'virsus',
        type: 'virsus',
        data: { title: 'Įėjimo vartelių montavimas ir priežiūra' },
        keys: { title: 'service.iejimo-varteliai.title' },
      },
      {
        id: 'tekstas',
        type: 'tekstas-foto',
        data: {
          text: p('Gaminame ir montuojame įėjimo vartelius. Vartelių gamybai parenkamos medžiagos derinamos prie teritoriją juosiančios tvoros tipo. Taip pat galime įmontuoti ir elektroninę spyną arba domofoną.'),
          images: [own('vartai-tvoros-kelio-uztvarai-12'), own('varteliai-pvz-3')],
          contactLine: true,
        },
        keys: { text: 'service.iejimo-varteliai.paragraphs', images: 'images.service.iejimo-varteliai.intro' },
      },
      { id: 'susisiekti', type: 'susisiekti', data: {} },
    ],
  },
  {
    id: 'galerija',
    path: '/galerija',
    title: 'Galerija',
    seo: {
      title: 'Kiemo, garažo vartai, automatika | Vartumita, UAB',
      description: 'Mūsų atliktų darbų galerija | Garažo vartai | Kiemo vartai ir varteliai | Pramoniniai vartai | Tvoros | Kelio užtvarai',
    },
    keys: { title: 'gallery.seo.title', description: 'gallery.seo.description' },
    blocks: [
      { id: 'virsus', type: 'virsus', data: { title: 'Kiemo, garažo vartai, automatika' }, keys: { title: 'gallery.title' } },
      {
        id: 'galerija',
        type: 'galerija',
        data: {
          text: p('Montuojame vartus, tvoras ir teikiame garantinį ir pogarantinį kiemo, garažo vartų, pakeliamųjų užtvarų ir jiems skirtų automatikos sistemų remontą. Taip pat siūlome reguliarios profilaktinės priežiūros paslaugas.'),
          contactLine: true,
          images: galleryImages,
        },
        keys: { text: 'gallery.text', images: 'images.gallery' },
      },
      { id: 'susisiekti', type: 'susisiekti', data: {} },
    ],
  },
  {
    id: 'kontaktai',
    path: '/kontaktai',
    title: 'Kontaktai',
    seo: {
      title: 'Kontaktai | Vartumita, UAB',
      description: 'Vadovas: Aleksandras Bražickas | El. paštas: info@vartumita.lt | Telefonas: +370 602 42644 | Adresas: Baltų pr. 139-35 (Šilainiai), 48201 Kaunas',
    },
    keys: { title: 'contacts.seo.title', description: 'contacts.seo.description' },
    blocks: [
      { id: 'virsus', type: 'virsus', data: { title: 'Vartumita, UAB' }, keys: { title: 'company.name' } },
      {
        id: 'kontaktai',
        type: 'kontaktai',
        data: { phoneLabel: 'Telefonas', emailLabel: 'El. paštas', addressLabel: 'Adresas', hours: '', hoursLabel: 'Darbo laikas' },
        keys: {
          phoneLabel: 'contacts.phoneLabel',
          emailLabel: 'contacts.emailLabel',
          addressLabel: 'contacts.addressLabel',
          hours: 'contacts.hours',
          hoursLabel: 'contacts.hoursLabel',
        },
      },
      { id: 'zemelapis', type: 'zemelapis', data: {} },
    ],
  },
]
