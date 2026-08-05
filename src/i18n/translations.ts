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
  nav: {
    about: "About",
    work: "Work",
    book: "Book",
  },
  header: {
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
    kit: [
      {
        title: "Camera",
        value: "Sony ZV-E10 Mark II",
        note: "Compact APS-C body made for run-and-gun stories.",
      },
      {
        title: "Lens",
        value: "Tamron 17–70mm f/2.8",
        note: "One constant-aperture zoom, wide to portrait, on speed.",
      },
      {
        title: "Stabilizer",
        value: "DJI RS4",
        note: "Gimbal plus a steady tripod base for locked frames.",
      },
      {
        title: "Light",
        value: "Godox SL60IIBi",
        note: "Small bi-color fixture, shaped like daylight.",
      },
      {
        title: "Sound",
        value: "Hollyland Lark M2",
        note: "Tiny wireless mics that keep the voice close.",
      },
    ],
  },
  work: {
    label: "Selected work",
    title: "Selected work",
    sub: "A selection of films shot and edited end to end by one pair of hands. Press play, then come back for more.",
    endNote: "…and that's a wrap.",
    stamp: "SLOW FRAMES · QUIET CUTS · WARM GRADE ·",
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
    email: "hello@sanctuary.film",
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
      sending: "Opening your email app…",
      success: "Thank you. The message is ready in your email app, just press send.",
      errors: {
        name: "Please tell me your name.",
        email: "Please give a valid email address.",
        type: "Choose a project type.",
        date: "That date does not look right.",
        message: "A few words about the project help me reply faster.",
      },
      note: "This opens your email app with everything filled in.",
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
    note: "Placeholder clip. Real footage will replace it.",
  },
};

const pl: typeof en = {
  nav: {
    about: "O mnie",
    work: "Realizacje",
    book: "Rezerwacja",
  },
  header: {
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
    kit: [
      {
        title: "Kamera",
        value: "Sony ZV-E10 Mark II",
        note: "Kompaktowa matryca APS-C stworzona do reportażu.",
      },
      {
        title: "Obiektyw",
        value: "Tamron 17–70 mm f/2.8",
        note: "Jedno zmienne ogniskowanie, od szerokich po portrety.",
      },
      {
        title: "Stabilizator",
        value: "DJI RS4",
        note: "Gimbal oraz statywowa podstawa do sztywnych kadrów.",
      },
      {
        title: "Światło",
        value: "Godox SL60IIBi",
        note: "Małe światło bi-color, ustawiane jak światło dzienne.",
      },
      {
        title: "Dźwięk",
        value: "Hollyland Lark M2",
        note: "Malutkie bezprzewodowe mikrofony, które trzymają głos blisko.",
      },
    ],
  },
  work: {
    label: "Realizacje",
    title: "Wybrane realizacje",
    sub: "Wybór filmów nakręconych i zmontowanych od początku do końca przez jedną parę rąk. Wciśnij play, a potem wróć po więcej.",
    endNote: "…i to by było na tyle.",
    stamp: "SPOKOJNE KADRY · CICHE CIĘCIA · CIEPŁY GRADE ·",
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
    email: "hello@sanctuary.film",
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
      sending: "Otwieram aplikację pocztową…",
      success: "Dziękuję. Wiadomość czeka w Twojej aplikacji pocztowej, wystarczy ją wysłać.",
      errors: {
        name: "Podaj swoje imię.",
        email: "Podaj poprawny adres e-mail.",
        type: "Wybierz rodzaj projektu.",
        date: "Ta data wygląda niepoprawnie.",
        message: "Kilka słów o projekcie pomoże mi szybciej odpowiedzieć.",
      },
      note: "To otworzy Twoją aplikację pocztową z wypełnioną wiadomością.",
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
    note: "Materiał poglądowy. Zastąpi go prawdziwe nagranie.",
  },
};

export const translations: Record<Language, typeof en> = { en, pl };
