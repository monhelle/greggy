export type MicroStep = {
  id: string;
  title: string;
  details: string;
  checkpoint: string;
  why?: string;
  example?: string;
};

export type StoryModule = {
  id: string;
  title: string;
  summary: string;
  moduleGuide: string;
  sourceAnchor: string;
  steps: MicroStep[];
};

export const storyModules: StoryModule[] = [
  {
    id: "module-0",
    title: "Start: Velg hvor agentene dine skal leve",
    summary:
      "Historien starter med én avgjørelse: lokal agent på egen maskin eller cloud-agent som kjører hele tiden.",
    moduleGuide:
      "Mål i denne delen: velg driftsmodell først, dokumenter valget, og opprett grunnmappene som resten av systemet bygger på.",
    sourceAnchor: "First, pick where your agents live",
    steps: [
      {
        id: "m0-s1",
        title: "Definer målet for oppsettet ditt",
        details:
          "Skriv én setning om hva agenten din skal hjelpe deg med de neste 30 dagene.",
        checkpoint: "Målet er skrevet i en notatfil.",
      },
      {
        id: "m0-s2",
        title: "Velg driftsmodell",
        details:
          "Velg mellom lokal agent (kjører på din PC) og cloud-agent (kjører når laptop er lukket).",
        checkpoint: "Valget er markert som 'lokal' eller 'cloud'.",
        why: "Ja, du bør velge dette tidlig. Valget påvirker hvordan du jobber daglig, hvordan du lagrer minne, og hvor lett det er å automatisere senere.",
        example:
          "Tommelfingerregel:\n- Velg cloud hvis du vil ha noe som jobber mens maskinen er lukket.\n- Velg lokal hvis du vil ha maks kontroll i egne filer/Git.\n- Er du usikker: start cloud, men behold alle filer lokalt også.",
      },
      {
        id: "m0-s3",
        title: "Dokumenter hvorfor du valgte modellen",
        details:
          "Skriv 3 punkter om hvorfor modellen passer deg akkurat nå.",
        checkpoint: "3 begrunnelser er lagret.",
        why: "Når du dokumenterer valget, blir det lettere å vite om du skal bytte senere. Du sammenligner fremtidige resultater mot disse tre grunnene.",
        example:
          "Eksempel på 3 punkter:\n1) Jeg trenger at agenten kan jobbe når laptop er lukket.\n2) Jeg vil bruke minst mulig tid på lokal setup i starten.\n3) Jeg trenger enkel deling av arbeid med teamet.",
      },
      {
        id: "m0-s4",
        title: "Lag mappe-struktur for kunnskap",
        details:
          "Opprett mapper for memory, skills, evals og briefs før du gjør noe annet.",
        checkpoint: "Mappene finnes i prosjektet ditt.",
        why: "Dette er grunnlaget for all læring. Uten faste mapper blir kunnskap liggende i chat-historikk i stedet for i filer du kan gjenbruke.",
        example:
          "Forslag til oppsett:\nbrain/\n  AGENTS.md\n  me.md\n  voice.md\n  facts.md\nskills/\nevals/\nbriefs/\nlogs/\n\nStart enkelt. Du kan legge til flere mapper senere.",
      },
      {
        id: "m0-s5",
        title: "Lag en regel om enkelhet",
        details:
          "Skriv en regel: 'Vi holder systemet enkelt og itererer i små steg.'",
        checkpoint: "Regelen ligger i toppfilen for prosjektet.",
      },
      {
        id: "m0-s6",
        title: "Bekreft at du kan bytte verktøy senere",
        details:
          "Noter at minner, skills og evals skal holdes som vanlige filer slik at du kan migrere senere.",
        checkpoint: "Portabilitetsnotat er lagret.",
      },
      {
        id: "m0-s7",
        title: "Bestem hva som er 'god nok' start",
        details:
          "Sett en enkel terskel for oppstart: ett minnesystem + én skill + én test.",
        checkpoint: "Startkriteriet er skrevet ned.",
      },
      {
        id: "m0-s8",
        title: "Lås første sprint",
        details:
          "Bestem at neste steg er å lære god brief-struktur før du bygger mer.",
        checkpoint: "Neste fokus er eksplisitt satt til briefing.",
      },
    ],
  },
  {
    id: "module-1",
    title: "Del 1: Brief agenten som en nyansatt",
    summary:
      "Kjernen i historien: bedre output kommer av bedre brief, ikke nødvendigvis bedre modell.",
    moduleGuide:
      "Mål i denne delen: lage en fast brief-mal som gjør at agenten forstår mål, kontekst og kvalitetskrav hver gang.",
    sourceAnchor: "1. Brief it like a new hire",
    steps: [
      {
        id: "m1-s1",
        title: "Skriv en standard brief-mal",
        details:
          "Lag mal med feltene Goal, Context, Done looks like, Avoid og Check your work.",
        checkpoint: "Malen er lagret og gjenbrukbar.",
      },
      {
        id: "m1-s2",
        title: "Fyll ut Goal-feltet presist",
        details:
          "Skriv hva du vil ha og hvorfor det betyr noe akkurat nå.",
        checkpoint: "Goal-feltet inneholder både hva og hvorfor.",
      },
      {
        id: "m1-s3",
        title: "Fyll ut Context med lesestoff",
        details:
          "Legg inn hvilke filer, personer, prosjekter eller tidligere leveranser agenten må lese først.",
        checkpoint: "Context-feltet peker til konkrete kilder.",
      },
      {
        id: "m1-s4",
        title: "Definer Done looks like målbart",
        details:
          "Beskriv format, lengde, struktur og minimumskrav i output.",
        checkpoint: "Done-kriterier kan sjekkes objektivt.",
      },
      {
        id: "m1-s5",
        title: "Beskriv Avoid med tidligere feil",
        details:
          "Skriv hva som har feilet tidligere så agenten ikke gjentar samme forslag.",
        checkpoint: "Avoid-feltet har minst 2 konkrete anti-mønstre.",
      },
      {
        id: "m1-s6",
        title: "Legg inn egen-kontroll før levering",
        details:
          "I Check your work-feltet beskriver du hvordan agenten skal teste sitt eget resultat.",
        checkpoint: "Testkrav før levering er inkludert i briefen.",
      },
      {
        id: "m1-s7",
        title: "Tving fram avklaringsspørsmål",
        details:
          "Legg til instruks: 'Still spørsmål før du starter dersom noe er uklart.'",
        checkpoint: "Agenten har eksplisitt lov til å stoppe og spørre.",
      },
      {
        id: "m1-s8",
        title: "Be om uenighet med planen din",
        details:
          "Be agenten si hva den ville gjort annerledes om prosjektet var dens eget.",
        checkpoint: "Du har minst ett alternativt forslag fra agenten.",
      },
    ],
  },
  {
    id: "module-2",
    title: "Del 2: Gi agenten et minne-system",
    summary:
      "Historien viser at minne er en enkel mappe med tekstfiler som oppdateres kontinuerlig.",
    moduleGuide:
      "Mål i denne delen: bygge en liten minnebase i tekstfiler så du slipper å forklare samme ting på nytt i hver sesjon.",
    sourceAnchor: "2. Give it a memory",
    steps: [
      {
        id: "m2-s1",
        title: "Opprett brain/AGENTS.md",
        details:
          "Lag regel-fil som sier hvilke minnefiler agenten alltid må lese først.",
        checkpoint: "AGENTS.md finnes og har klare prioriteringsregler.",
      },
      {
        id: "m2-s2",
        title: "Opprett me.md",
        details:
          "Skriv hvem du er, hvordan du tar beslutninger, og hva du bryr deg om.",
        checkpoint: "me.md har minst 5 konkrete punkter.",
      },
      {
        id: "m2-s3",
        title: "Opprett voice.md",
        details:
          "Beskriv skrivestil, tone, eksempler på hva du liker og ikke liker.",
        checkpoint: "voice.md inneholder både positive og negative eksempler.",
      },
      {
        id: "m2-s4",
        title: "Opprett facts.md",
        details:
          "Samle fakta agenten aldri skal gjette på: navn, KPI-er, produktfakta, definisjoner.",
        checkpoint: "facts.md har datomerkede fakta.",
      },
      {
        id: "m2-s5",
        title: "Legg inn konflikt-regel",
        details:
          "Skriv at agenten må stoppe og spørre hvis to minnefiler motsier hverandre.",
        checkpoint: "Konflikthåndtering er eksplisitt definert.",
      },
      {
        id: "m2-s6",
        title: "Kjør første minne-intervju",
        details:
          "Be agenten intervjue deg spørsmål-for-spørsmål for å forbedre me.md og voice.md.",
        checkpoint: "Intervjuet har gitt nye punkter i minnefiler.",
      },
      {
        id: "m2-s7",
        title: "Innfør slutt-rutine etter hver oppgave",
        details:
          "Legg til prompt: 'Før du avslutter, oppdater minnet med det du lærte i dag.'",
        checkpoint: "Slutt-rutinen er dokumentert som standard.",
      },
      {
        id: "m2-s8",
        title: "Lag handoff.md-mal",
        details:
          "For lange oppgaver skal agenten lage håndover med beslutninger, status og neste steg.",
        checkpoint: "Handoff-mal er klar til bruk.",
      },
    ],
  },
  {
    id: "module-3",
    title: "Del 3: Skriv dine egne skills",
    summary:
      "Fra historien: en skill er en kort, tydelig oppskrift for ett konkret jobbmønster.",
    moduleGuide:
      "Mål i denne delen: gjøre gjentakende oppgaver om til små, stabile oppskrifter (skills) som agenten kan kjøre likt hver gang.",
    sourceAnchor: "3. Write your own skills",
    steps: [
      {
        id: "m3-s1",
        title: "Velg én repetitiv oppgave",
        details:
          "Velg den ukentlige oppgaven du liker minst, og gjør den til første skill.",
        checkpoint: "Oppgaven er valgt med tydelig scope.",
      },
      {
        id: "m3-s2",
        title: "Kjør oppgaven manuelt én gang",
        details:
          "Utfør oppgaven sammen med agenten og noter korrigeringene du gjør underveis.",
        checkpoint: "Manuell kjøring er dokumentert.",
      },
      {
        id: "m3-s3",
        title: "Generer første SKILL.md-utkast",
        details:
          "Be agenten lage skill med: når den brukes, steg i rekkefølge, og kvalitetskontroller.",
        checkpoint: "SKILL.md v1 er opprettet.",
      },
      {
        id: "m3-s4",
        title: "Forbedre skill-beskrivelsen",
        details:
          "Skriv tydelig beskrivelse slik at agenten velger skillen kun i riktig kontekst.",
        checkpoint: "Description-feltet er konkret og avgrenset.",
      },
      {
        id: "m3-s5",
        title: "Splitt brede skills",
        details:
          "Hvis skillen løser flere jobber, del den i flere små skills med én jobb hver.",
        checkpoint: "Skill-scope er redusert til én tydelig jobb.",
      },
      {
        id: "m3-s6",
        title: "Legg inn hvorfor-regler",
        details:
          "Skriv kort hvorfor hvert steg finnes, slik at agenten unngår mekanisk feilbruk.",
        checkpoint: "Minst 3 steg har begrunnelse.",
      },
      {
        id: "m3-s7",
        title: "Test i ny sesjon uten gammel kontekst",
        details:
          "Start ny sesjon og bruk skillen. Se om resultatet fortsatt treffer uten ekstra forklaring.",
        checkpoint: "Skilletest i ren sesjon er gjennomført.",
      },
      {
        id: "m3-s8",
        title: "Logg forbedringsrunde",
        details:
          "Etter test: oppdater skillen med feil du fant, og merk filen med dato.",
        checkpoint: "SKILL.md har versjonsoppdatering med dato.",
      },
    ],
  },
  {
    id: "module-4",
    title: "Del 4: Test systemet med evals",
    summary:
      "Historien gjør evals praktisk: bygg tester med ekte caser og målbare pass/fail-regler.",
    moduleGuide:
      "Mål i denne delen: måle kvalitet over tid med ekte caser, slik at forbedringer styres av data og ikke magefølelse.",
    sourceAnchor: "4. Test it with evals",
    steps: [
      {
        id: "m4-s1",
        title: "Velg én skill som skal evalueres",
        details:
          "Start smalt: velg én skill med tydelig output du kan vurdere.",
        checkpoint: "Én target-skill er valgt.",
      },
      {
        id: "m4-s2",
        title: "Samle minst 20 reelle caser",
        details:
          "Bruk tidligere arbeid fra ekte oppgaver, inkludert vanskelige cases.",
        checkpoint: "Case-mappe med ca. 20 saker finnes.",
      },
      {
        id: "m4-s3",
        title: "Strukturer hvert case likt",
        details:
          "For hvert case: input, ønsket kvalitetsnivå, og eventuell historisk feil.",
        checkpoint: "Case-struktur er konsekvent på tvers av mappen.",
      },
      {
        id: "m4-s4",
        title: "Lag graderingsprompt",
        details:
          "Skriv dommerprompt med klare kriterier og bruk pass/fail i stedet for 1-5 score.",
        checkpoint: "Graderingsprompt er lagret i egen fil.",
      },
      {
        id: "m4-s5",
        title: "Kalibrer dommeren mot egne vurderinger",
        details:
          "Sammenlign 10 manuelle vurderinger mot dommermodellens vurderinger.",
        checkpoint: "Kalibrering av dommer er dokumentert.",
      },
      {
        id: "m4-s6",
        title: "Kjør baseline",
        details:
          "Kjør skillen på alle caser, mål pass-rate, tid og kostnad.",
        checkpoint: "Baseline-målinger er lagret.",
      },
      {
        id: "m4-s7",
        title: "Iterer én endring av gangen",
        details:
          "Endre én ting i skillen per runde og mål effekt mot baseline.",
        checkpoint: "Minst én forbedringsrunde er gjennomført.",
      },
      {
        id: "m4-s8",
        title: "Sett opp holdout-kontroll",
        details:
          "Reservér et sett caser du ikke tuner på, og bruk dem periodisk for å avdekke overtilpasning.",
        checkpoint: "Holdout-sett er definert og i bruk.",
      },
    ],
  },
  {
    id: "module-5",
    title: "Del 5: Bygg smak (taste) og handlekraft (agency)",
    summary:
      "Historien peker på to menneskelige fortrinn: tydelig smak og evnen til å drive arbeid fremover.",
    moduleGuide:
      "Mål i denne delen: gjøre kvalitetspreferansene dine konkrete, så både du og agenten vurderer arbeid etter samme standard.",
    sourceAnchor: "5. Work on your taste and your agency",
    steps: [
      {
        id: "m5-s1",
        title: "Opprett taste.md",
        details:
          "Skriv eksempler på arbeid du elsker og arbeid du avviser, med korte begrunnelser.",
        checkpoint: "taste.md inneholder begge sider med begrunnelser.",
      },
      {
        id: "m5-s2",
        title: "Logg avvisninger løpende",
        details:
          "Hver gang du sier nei til output, legg til én konkret årsak i taste.md.",
        checkpoint: "Minst 3 avvisningsregler er logget.",
      },
      {
        id: "m5-s3",
        title: "Bruk sammenligningsmetoden",
        details:
          "Be om 5 varianter av samme levering og velg best + begrunn valget.",
        checkpoint: "Sammenligningsrunde er dokumentert.",
      },
      {
        id: "m5-s4",
        title: "Bygg inspirasjonsmappe",
        details:
          "Samle skjermbilder/eksempler du skulle ønske du hadde laget selv.",
        checkpoint: "Inspirasjonsmappe er opprettet med kommentarer.",
      },
      {
        id: "m5-s5",
        title: "La agenten utlede reglene dine",
        details:
          "Be agenten lese taste.md og oppsummere hvilke mønstre den ser i valgene dine.",
        checkpoint: "Regeloppsummering fra agenten er lagret.",
      },
      {
        id: "m5-s6",
        title: "Aktiver redaktør-agent",
        details:
          "Definer en egen reviewer som gir verdict: ship, fix eller start over.",
        checkpoint: "Reviewer-rolle er definert og testet én gang.",
      },
      {
        id: "m5-s7",
        title: "Lag backlog over ideer",
        details:
          "Hold en løpende liste over ting du vil at agentene skal bygge videre på.",
        checkpoint: "Backlog-fil er aktiv med minst 5 punkter.",
      },
      {
        id: "m5-s8",
        title: "Innfør 'første nei er ikke siste svar'",
        details:
          "Når agenten sier noe ikke går, krev 3 alternative veier før saken lukkes.",
        checkpoint: "Alternativ-rutine er skrevet inn som regel.",
      },
    ],
  },
  {
    id: "module-6",
    title: "Del 6: Kjør flere agenter parallelt",
    summary:
      "Neste nivå i historien: flere agenter i parallelle løp med manager- og reviewerflyt.",
    moduleGuide:
      "Mål i denne delen: organisere flere samtidige agentløp uten kaos, med tydelige roller, arbeidsflater og review-rytme.",
    sourceAnchor: "6. Run more than one agent",
    steps: [
      {
        id: "m6-s1",
        title: "Velg 3 uavhengige oppgaver",
        details:
          "Velg oppgaver som ikke blokkerer hverandre og har tydelig ferdigkriterium.",
        checkpoint: "Tre parallelle briefs er skrevet.",
      },
      {
        id: "m6-s2",
        title: "Lag eget arbeidsområde per oppgave",
        details:
          "Sett opp separate arbeidsflater (f.eks. worktrees/mapper) for isolerte endringer.",
        checkpoint: "Hver oppgave har separat arbeidsflate.",
      },
      {
        id: "m6-s3",
        title: "Tildel roller",
        details:
          "Definer hvem som gjør arbeid, hvem som reviewer, og hvem som oppsummerer.",
        checkpoint: "Rollefordeling er dokumentert.",
      },
      {
        id: "m6-s4",
        title: "Sett streng leveransekontrakt",
        details:
          "Krev at hver agent leverer status, testresultat og eksplisitt risiko.",
        checkpoint: "Leveransekontrakt er med i alle briefs.",
      },
      {
        id: "m6-s5",
        title: "Innfør batch-review",
        details:
          "Bestem faste tidspunkter du gjennomgår resultater i stedet for å bli avbrutt kontinuerlig.",
        checkpoint: "Batch-vinduer er satt i kalender eller notat.",
      },
      {
        id: "m6-s6",
        title: "Lag backlog av ferdige briefs",
        details:
          "Hold en mappe med klare briefs så nye agenter kan starte uten venting.",
        checkpoint: "Brief-backlog er opprettet.",
      },
      {
        id: "m6-s7",
        title: "Velg modell per jobbtype",
        details:
          "Bruk sterk modell til plan/review og rimeligere modeller til rutinearbeid.",
        checkpoint: "Modellstrategi per jobb er skrevet.",
      },
      {
        id: "m6-s8",
        title: "Mål flaskehalser",
        details:
          "Noter om flaskehalsen er kvalitet, review-kapasitet eller brukskvoter.",
        checkpoint: "Flaskehalsanalyse er logget.",
      },
    ],
  },
  {
    id: "module-7",
    title: "Del 7: Koble verktøy og sett rutiner på schedule",
    summary:
      "Siste hoveddel i historien: gjør agentene autonome med trygge verktøykoblinger og tidsstyrte rutiner.",
    moduleGuide:
      "Mål i denne delen: automatisere trygt ved å koble verktøy gradvis, starte med lav risiko, og bruke godkjenningsmodus før full autopilot.",
    sourceAnchor: "7. Connect your tools and put it on a schedule",
    steps: [
      {
        id: "m7-s1",
        title: "Koble første verktøy med read-only tilgang",
        details:
          "Start med e-post eller kalender i lesemodus for lav risiko.",
        checkpoint: "Minst ett verktøy er koblet i read-only.",
      },
      {
        id: "m7-s2",
        title: "Velg én rutine som kan automatiseres",
        details:
          "Eksempel: morgenbrief med e-postprioriteringer og dagsplan.",
        checkpoint: "Første automatiserte rutine er definert.",
      },
      {
        id: "m7-s3",
        title: "Skriv rutinen som skill først",
        details:
          "Kjør rutinen manuelt én gang, lag skill av prosessen, og test kvalitet.",
        checkpoint: "Routineskill er testet manuelt.",
      },
      {
        id: "m7-s4",
        title: "Legg rutinen på tidspunkt",
        details:
          "Planlegg når rutinen skal kjøre og hvilket format leveransen skal ha.",
        checkpoint: "Schedule med klokkeslett er opprettet.",
      },
      {
        id: "m7-s5",
        title: "Lag nattlig forbedrings-loop",
        details:
          "Sett opp en nightly review som lister korreksjoner, gjentatte feil og forslag til forbedring.",
        checkpoint: "Nightly loop er aktivert.",
      },
      {
        id: "m7-s6",
        title: "Innfør godkjenningsmodus for nye rutiner",
        details:
          "Kjør nye rutiner i draft/approve-modus før de får full automasjon.",
        checkpoint: "Approval-gate er på plass.",
      },
      {
        id: "m7-s7",
        title: "Sikre hemmeligheter",
        details:
          "Flytt passord/kortdata til sikker vault. Ikke lagre hemmeligheter i fritekstfiler.",
        checkpoint: "Sikkerhetsregel er bekreftet og implementert.",
      },
      {
        id: "m7-s8",
        title: "Evaluer gevinsten ukentlig",
        details:
          "Mål spart tid, færre feil og bedre kvalitet fra schedule-rutinene.",
        checkpoint: "Ukesrapport for automatisering er dokumentert.",
      },
    ],
  },
  {
    id: "module-8",
    title: "Snarvei: Be agenten bygge hele systemet med deg",
    summary:
      "Historien har en kortversjon: bruk en stegvis meta-prompt som etablerer systemet sammen med deg.",
    moduleGuide:
      "Mål i denne delen: bruke én styrende prompt som setter opp hele systemet stegvis, med bevisste valg og tydelig logg.",
    sourceAnchor: "The shortcut: have your agent set this up",
    steps: [
      {
        id: "m8-s1",
        title: "Lag én master-prompt",
        details:
          "Skriv prompten som ber agenten sette opp systemet stegvis og vente på svar etter hvert steg.",
        checkpoint: "Master-prompt er lagret.",
      },
      {
        id: "m8-s2",
        title: "Lim inn guide-kontekst",
        details:
          "Gi agenten nok bakgrunn slik at den forstår hvorfor hvert steg finnes.",
        checkpoint: "Kontekstblokk er inkludert i prompten.",
      },
      {
        id: "m8-s3",
        title: "Krev ett steg av gangen",
        details:
          "Sørg for at agenten ikke hopper fremover, men venter på bekreftelse mellom delene.",
        checkpoint: "Stegvis gating er formulert i prompten.",
      },
      {
        id: "m8-s4",
        title: "Logg beslutninger underveis",
        details:
          "Etter hvert steg: skriv hva dere valgte og hvorfor.",
        checkpoint: "Beslutningslogg har minst 3 poster.",
      },
      {
        id: "m8-s5",
        title: "Bekreft at output havner i filer",
        details:
          "Kontroller at minne, skills og evals faktisk lagres i filer, ikke bare i chatten.",
        checkpoint: "Filbasert output er bekreftet.",
      },
      {
        id: "m8-s6",
        title: "Oppsummer dagens setup",
        details:
          "Be agenten levere en tydelig status: hva er ferdig, hva gjenstår, hva er neste steg.",
        checkpoint: "Statusoppsummering er levert og lagret.",
      },
      {
        id: "m8-s7",
        title: "Kjør en mini-pilot",
        details:
          "Test systemet på én ekte oppgave fra start til slutt.",
        checkpoint: "Mini-pilot er gjennomført.",
      },
      {
        id: "m8-s8",
        title: "Ta beslutning om skalering",
        details:
          "Bestem om systemet skal rulles ut bredere nå, eller forbedres én runde til først.",
        checkpoint: "Skaleringsbeslutning er tatt.",
      },
    ],
  },
  {
    id: "module-9",
    title: "Før du går: Drift, vedlikehold og neste nivå",
    summary:
      "Avslutningen i historien: systemet vinner over tid når filer holdes levende, tydelige og portable.",
    moduleGuide:
      "Mål i denne delen: etablere vedlikeholdsrutiner slik at systemet holder seg nyttig når verktøy, modeller og prioriteringer endres.",
    sourceAnchor: "Before you go",
    steps: [
      {
        id: "m9-s1",
        title: "Skriv hva som ga mest effekt",
        details:
          "Lag en kort refleksjon over hvilke deler av systemet som ga størst verdi først.",
        checkpoint: "Effektlogg er skrevet.",
      },
      {
        id: "m9-s2",
        title: "Prioriter minne først",
        details:
          "Hvis du må velge én ting å vedlikeholde hver uke, velg minnemappen.",
        checkpoint: "Minne er markert som høyeste vedlikeholdsprioritet.",
      },
      {
        id: "m9-s3",
        title: "Innfør ukentlig opprydding",
        details:
          "Sett av fast tid til å fjerne utdaterte regler og avklare konflikter mellom filer.",
        checkpoint: "Ukentlig oppryddingsrutine er planlagt.",
      },
      {
        id: "m9-s4",
        title: "Hold filer korte og skarpe",
        details:
          "Bryt opp lange filer slik at agenten raskt finner riktig signal.",
        checkpoint: "Minst én fil er forenklet i denne runden.",
      },
      {
        id: "m9-s5",
        title: "Mål repetisjonstap",
        details:
          "Logg hvor ofte du må forklare samme ting på nytt. Målet er at tallet går ned.",
        checkpoint: "Repetisjonsmåling er startet.",
      },
      {
        id: "m9-s6",
        title: "Lag migreringsberedskap",
        details:
          "Sikre at systemet er lett å flytte til nye modeller/verktøy uten å miste struktur.",
        checkpoint: "Migreringssjekk er utført.",
      },
      {
        id: "m9-s7",
        title: "Sett neste forbedringsmål",
        details:
          "Velg én konkret forbedring for neste uke: kvalitet, fart, kostnad eller autonomi.",
        checkpoint: "Neste ukes forbedringsmål er definert.",
      },
      {
        id: "m9-s8",
        title: "Lukk løypen med en handlingsforpliktelse",
        details:
          "Skriv én setning om hva du starter med i dag for å holde momentum.",
        checkpoint: "Forpliktelse er skrevet og fullført.",
      },
    ],
  },
];
