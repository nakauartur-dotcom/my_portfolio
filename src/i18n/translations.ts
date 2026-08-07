export type Language = "en" | "pl";

export type RichText = {
  text: string;
  italic?: boolean;
  highlight?: boolean;
}[];

export type WorkItemData = {
  title: string;
  category: string;
  duration: string;
  video: string;
  poster: string;
  span: "wide" | "narrow" | "third" | "twoThird";
  ratio: "video" | "portrait" | "square";
};

const en = {
  seo: {
    title: "Videographer in Gdańsk | Wedding & event films — Sanctuary by Artur",
    description:
      "Videographer based in Gdańsk, Poland. Wedding films, event videos and corporate films — directing, filming and editing stories for those who want to keep the feeling. See selected work and book a session.",
  },
  nav: {
    about: "About",
    work: "Work",
    book: "Book",
  },
  header: {
    tagline: "videography by Artur",
    cta: "Book a session",
  },
  hero: {
    title: {
      line1: "Frames worth",
      line2: "returning to.",
    },
    sub: "A sanctuary for your memories. Films, directs and edits stories for those who want to keep the feeling.",
    ctaPrimary: "Book a session",
    ctaSecondary: "Watch showreel",
    note: "keep this feeling",
  },
  about: {
    label: "About",
    title: [
      { text: "A quiet place for" },
      { text: "moving pictures", italic: true },
      { text: "." },
    ] as RichText,
    p1: [
      { text: "I'm Artur. I film, direct and edit " },
      { text: "entire projects myself", italic: true, highlight: true },
      {
        text: ". One person from the first shot to the final grade, so the story keeps ",
      },
      { text: "one voice", italic: true },
      { text: " from start to finish." },
    ] as RichText,
    p2: [
      {
        text: "Modern equipment, steady hands and a calm approach on set. You get quiet direction, clear communication and footage that feels like ",
      },
      { text: "a memory, not a recording", italic: true, highlight: true },
      { text: "." },
    ] as RichText,
    p3: [
      {
        text: "Based in ",
      },
      { text: "Gdańsk", italic: true, highlight: true },
      {
        text: ", I keep the kit light so it never gets between me and the moment. Weddings, small films, music videos, quiet corners of the city — I show up alone, set up in minutes and ",
      },
      { text: "let the day play out", italic: true },
      {
        text: " instead of staging it. What I bring home is the golden-hour light, honest sound and cuts that follow the feeling, not the clock.",
      },
    ] as RichText,
    kit: [
      {
        title: "Camera",
        value: "Sony ZV-E10 Mark II",
        note: "26 MP APS-C body, 4K/60 with 10-bit colour and S-Log3 — small enough to forget it's there, capable enough for a cinema look.",
      },
      {
        title: "Lens",
        value: "Tamron 17–70mm f/2.8",
        note: "One constant-aperture zoom that covers wide to portrait. f/2.8 in every focal length means the light stays on your side from morning to dusk.",
      },
      {
        title: "Stabilizer",
        value: "DJI RS4",
        note: "A gimbal with a 3 kg payload that carries the whole rig, plus a steady tripod base for locked frames and slow, deliberate moves.",
      },
      {
        title: "Light",
        value: "Godox SL60IIBi",
        note: "A 60 W bi-color fixture, adjustable from warm tungsten to daylight. Used gently — to shape, not to flatten.",
      },
      {
        title: "Sound",
        value: "Hollyland Lark M2",
        note: "Tiny wireless microphones with a 300 m range and 48 kHz/24-bit audio. The voice stays close even when the camera stays far.",
      },
    ],
  },
  work: {
    label: "Selected work",
    title: "Selected work",
    sub: "A selection of films shot and edited end to end by one pair of hands. Press play, then come back for more.",
    endNote: "…and that's a wrap.",
    stamp: "SLOW FRAMES · QUIET CUTS · WARM GRADE ·",
    reels: "35mm reels",
    items: [
      {
        title: "Quiet bakery",
        category: "Short film",
        duration: "0:24",
        video: "/media/IMG_1208.MP4",
        poster: "/media/posters/IMG_1208.jpg",
        span: "wide",
        ratio: "portrait",
      },
      {
        title: "Fields of silence",
        category: "Documentary",
        duration: "0:08",
        video:
          "/media/IMG_0102.MP4",
        poster: "/media/posters/IMG_0102.jpg",
        span: "wide",
        ratio: "video",
      },
      {
        title: "Golden hour, kept",
        category: "Wedding film",
        duration: "0:09",
        video:
          "/media/IMG_0107.MP4",
        poster: "/media/posters/IMG_0107.jpg",
        span: "narrow",
        ratio: "portrait",
      },
      {
        title: "The last train",
        category: "Music video",
        duration: "0:15",
        video:
          "/media/IMG_0363.MP4",
        poster: "/media/posters/IMG_0363.jpg",
        span: "narrow",
        ratio: "portrait",
      },
      {
        title: "Salt air",
        category: "Commercial",
        duration: "0:19",
        video:
          "/media/IMG_0554.MP4",
        poster: "/media/posters/IMG_0554.jpg",
        span: "wide",
        ratio: "video",
      },
      {
        title: "Forest, still",
        category: "Event film",
        duration: "0:17",
        video:
          "/media/IMG_0925.MP4",
        poster: "/media/posters/IMG_0925.jpg",
        span: "third",
        ratio: "square",
      },
      {
        title: "City after rain",
        category: "Real estate",
        duration: "0:24",
        video:
          "/media/IMG_0979.MP4",
        poster: "/media/posters/IMG_0979.jpg",
        span: "twoThird",
        ratio: "video",
      },
    ] satisfies WorkItemData[],
  },
  book: {
    label: "Contact",
    title: [
      { text: "Book" },
      { text: "with me", italic: true },
    ] as RichText,
    sub: "Every story deserves a quiet corner. Tell me about the day you want to keep, and I will reply within 24 hours with availability and a clear quote.",
    contactLabel: "Direct line",
    email: "bookmesanctuary@zohomail.eu",
    instagram: "@san_ctuaryy",
    location: "Gdańsk",
    response: "Replies within 24 hours",
    form: {
      name: "Name",
      email: "Email",
      type: "Type of project",
      date: "Date (optional)",
      message: "Tell me about the project",
      namePlaceholder: "Type here, e.g. Anna Kowalska",
      emailPlaceholder: "Type here, e.g. anna@example.com",
      messagePlaceholder: "Type here, e.g. a garden wedding near Gdańsk in July",
      types: ["Wedding", "Event", "Commercial", "Music video", "Documentary", "Other"],
      calendar: {
        months: [
          "January",
          "February",
          "March",
          "April",
          "May",
          "June",
          "July",
          "August",
          "September",
          "October",
          "November",
          "December",
        ],
        weekdays: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
        prev: "Previous month",
        next: "Next month",
        today: "Today",
        clear: "Clear date",
      },
      submit: "Send request",
      sending: "Sending your request…",
      success: "Thank you. Your request has been sent.",
      errors: {
        name: "Please tell me your name.",
        email: "Please give a valid email address.",
        type: "Choose a project type.",
        date: "That date does not look right.",
        message: "A few words about the project help me reply faster.",
      },
    },
  },
  footer: {
    rights: "All rights reserved.",
    back: "Back to top",
    signature: "shot in Gdańsk",
  },
  lightbox: {
    next: "Next project",
    prev: "Previous project",
    close: "Close",
  },
};

const pl: typeof en = {
  seo: {
    title: "Wideograf Gdańsk | Filmy ślubne, wydarzenia i korporacyjne — Sanctuary",
    description:
      "Wideograf w Gdańsku i Trójmieście. Filmowanie ślubów, wydarzeń i filmów korporacyjnych — reżyseria, zdjęcia i montaż dla tych, którzy chcą zatrzymać uczucie. Zobacz realizacje i zarezerwuj termin.",
  },
  nav: {
    about: "O mnie",
    work: "Realizacje",
    book: "Rezerwacja",
  },
  header: {
    tagline: "wideografia Artura",
    cta: "Zarezerwuj sesję",
  },
  hero: {
    title: {
      line1: "Kadry, do których",
      line2: "się wraca.",
    },
    sub: "Sanktuarium Twoich wspomnień. Tworzy, reżyseruje i montuje historie dla ludzi, którzy chcą zatrzymać to uczucie.",
    ctaPrimary: "Zarezerwuj sesję",
    ctaSecondary: "Zobacz showreel",
    note: "zachowaj to uczucie",
  },
  about: {
    label: "O mnie",
    title: [
      { text: "Ciche miejsce dla" },
      { text: "ruchomych obrazów", italic: true },
      { text: "." },
    ] as RichText,
    p1: [
      { text: "Jestem Artur. Sam filmuję, reżyseruję i montuję " },
      { text: "całe projekty", italic: true, highlight: true },
      {
        text: ". Jedna osoba od pierwszego ujęcia po końcową korektę, więc historia ma ",
      },
      { text: "jeden głos", italic: true },
      { text: " od początku do końca." },
    ] as RichText,
    p2: [
      {
        text: "Nowoczesny sprzęt, pewna ręka i spokojne prowadzenie na planie. Dostajesz ciszę w reżyserii, jasną komunikację i materiał, który czuje się jak ",
      },
      { text: "wspomnienie, nie nagranie", italic: true, highlight: true },
      { text: "." },
    ] as RichText,
    p3: [
      {
        text: "Na co dzień w ",
      },
      { text: "Gdańsku", italic: true, highlight: true },
      {
        text: ", z lekkim zestawem, który nigdy nie staje między mną a chwilą. Śluby, krótkie filmy, teledyski, ciche zakątki miasta — przyjeżdżam sam, rozstawiam się w kilka minut i ",
      },
      { text: "pozwalam dniu płynąć", italic: true },
      {
        text: " zamiast go reżyserować. Wracam z golden-hour światłem, uczciwym dźwiękiem i cięciami, które idą za emocją, nie za zegarem.",
      },
    ] as RichText,
    kit: [
      {
        title: "Kamera",
        value: "Sony ZV-E10 Mark II",
        note: "Matryca APS-C 26 MP, 4K/60 z kolorem 10-bit i S-Log3 — na tyle mała, że zapomina się o jej obecności, na tyle mocna, by dać filmowy look.",
      },
      {
        title: "Obiektyw",
        value: "Tamron 17–70 mm f/2.8",
        note: "Jedno zmienne ogniskowanie o stałej przysłonie — od szerokich kadrów po portrety. f/2.8 na każdej ogniskowej trzyma światło po Twojej stronie od rana do zmierzchu.",
      },
      {
        title: "Stabilizator",
        value: "DJI RS4",
        note: "Gimbal o udźwigu 3 kg, który niesie cały zestaw, plus stabilna podstawa statywowa do sztywnych kadrów i powolnych, przemyślanych ruchów.",
      },
      {
        title: "Światło",
        value: "Godox SL60IIBi",
        note: "60-watowe światło bi-color, płynnie od ciepłej żarówki po światło dzienne. Używane delikatnie — po to, by modelować, a nie spłaszczać.",
      },
      {
        title: "Dźwięk",
        value: "Hollyland Lark M2",
        note: "Malutkie bezprzewodowe mikrofony o zasięgu 300 m i audio 48 kHz/24-bit. Głos zostaje blisko, nawet gdy kamera stoi daleko.",
      },
    ],
  },
  work: {
    label: "Realizacje",
    title: "Wybrane realizacje",
    sub: "Wybór filmów nakręconych i zmontowanych od początku do końca przez jedną parę rąk. Wciśnij play, a potem wróć po więcej.",
    endNote: "…i to by było na tyle.",
    stamp: "SPOKOJNE KADRY · CICHE CIĘCIA · CIEPŁY GRADE ·",
    reels: "klisze 35mm",
    items: [
      {
        title: "Cicha piekarnia",
        category: "Film krótkometrażowy",
        duration: "0:24",
        video: "/media/IMG_1208.MP4",
        poster: "/media/posters/IMG_1208.jpg",
        span: "wide",
        ratio: "portrait",
      },
      {
        title: "Pola ciszy",
        category: "Dokument",
        duration: "0:08",
        video:
          "/media/IMG_0102.MP4",
        poster: "/media/posters/IMG_0102.jpg",
        span: "wide",
        ratio: "video",
      },
      {
        title: "Złota godzina, zatrzymana",
        category: "Film ślubny",
        duration: "0:09",
        video:
          "/media/IMG_0107.MP4",
        poster: "/media/posters/IMG_0107.jpg",
        span: "narrow",
        ratio: "portrait",
      },
      {
        title: "Ostatni pociąg",
        category: "Teledysk",
        duration: "0:15",
        video:
          "/media/IMG_0363.MP4",
        poster: "/media/posters/IMG_0363.jpg",
        span: "narrow",
        ratio: "portrait",
      },
      {
        title: "Morskie powietrze",
        category: "Reklama",
        duration: "0:19",
        video:
          "/media/IMG_0554.MP4",
        poster: "/media/posters/IMG_0554.jpg",
        span: "wide",
        ratio: "video",
      },
      {
        title: "Las, w bezruchu",
        category: "Film eventowy",
        duration: "0:17",
        video:
          "/media/IMG_0925.MP4",
        poster: "/media/posters/IMG_0925.jpg",
        span: "third",
        ratio: "square",
      },
      {
        title: "Miasto po deszczu",
        category: "Nieruchomości",
        duration: "0:24",
        video:
          "/media/IMG_0979.MP4",
        poster: "/media/posters/IMG_0979.jpg",
        span: "twoThird",
        ratio: "video",
      },
    ] satisfies WorkItemData[],
  },
  book: {
    label: "Kontakt",
    title: [
      { text: "Zarezerwuj" },
      { text: "sesję", italic: true },
    ] as RichText,
    sub: "Każda historia zasługuje na cichy kąt. Opowiedz mi o dniu, który chcesz zatrzymać, a odpowiem w ciągu 24 godzin z terminem i jasną wyceną.",
    contactLabel: "Bezpośredni kontakt",
    email: "bookmesanctuary@zohomail.eu",
    instagram: "@san_ctuaryy",
    location: "Gdańsk",
    response: "Odpowiadam w ciągu 24 godzin",
    form: {
      name: "Imię i nazwisko",
      email: "E-mail",
      type: "Rodzaj projektu",
      date: "Data (opcjonalnie)",
      message: "Opowiedz o projekcie",
      namePlaceholder: "Wpisz tutaj, np. Anna Kowalska",
      emailPlaceholder: "Wpisz tutaj, np. anna@example.com",
      messagePlaceholder: "Wpisz tutaj, np. ślub w ogrodzie pod Gdańskiem w lipcu",
      types: ["Ślub", "Event", "Reklama", "Teledysk", "Dokument", "Inne"],
      calendar: {
        months: [
          "Styczeń",
          "Luty",
          "Marzec",
          "Kwiecień",
          "Maj",
          "Czerwiec",
          "Lipiec",
          "Sierpień",
          "Wrzesień",
          "Październik",
          "Listopad",
          "Grudzień",
        ],
        weekdays: ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"],
        prev: "Poprzedni miesiąc",
        next: "Następny miesiąc",
        today: "Dziś",
        clear: "Wyczyść datę",
      },
      submit: "Wyślij zapytanie",
      sending: "Wysyłanie zgłoszenia…",
      success: "Dziękuję. Twoje zgłoszenie zostało wysłane.",
      errors: {
        name: "Podaj swoje imię.",
        email: "Podaj poprawny adres e-mail.",
        type: "Wybierz rodzaj projektu.",
        date: "Ta data wygląda niepoprawnie.",
        message: "Kilka słów o projekcie pomoże mi szybciej odpowiedzieć.",
      },
    },
  },
  footer: {
    rights: "Wszystkie prawa zastrzeżone.",
    back: "Na górę",
    signature: "nagrane w Gdańsku",
  },
  lightbox: {
    next: "Następny projekt",
    prev: "Poprzedni projekt",
    close: "Zamknij",
  },
};

export const translations: Record<Language, typeof en> = { en, pl };
