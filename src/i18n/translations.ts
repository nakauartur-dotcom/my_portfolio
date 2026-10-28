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
    title: "Videographer in Gdańsk | Commercial films, Reels & events | ARNAK",
    description:
      "Professional commercial films, Reels and event video coverage. Filming, editing and post-production for companies, brands and individual clients. Gdańsk and the Tricity.",
  },
  nav: {
    about: "About",
    work: "Work",
    book: "Book",
  },
  header: {
    tagline: "Videography by Artur Nakau",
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
      {
        text: "6 years behind the camera taught me one thing — people remember feelings, not transitions.",
      },
    ] as RichText,
    p2: [
      {
        text: "I'm Artur, a videographer based in Gdańsk. From filming to editing and color grading, every project stays with one person from start to finish.",
      },
    ] as RichText,
    p3: [
      {
        text: "I create commercial films with a cinematic approach, focusing on atmosphere, honest moments and timeless visuals.",
      },
    ] as RichText,
    stats: [
      { num: "01", value: "6+ years", label: "in video production" },
      { num: "02", value: "65+ projects", label: "completed" },
      { num: "03", value: "Based in Gdańsk", label: "available across Poland" },
      { num: "04", value: "One person", label: "from concept to delivery" },
    ],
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
        value: "DJI Mic Mini 2S",
        note: "A wireless microphone system with AI noise reduction, 32-bit float recording and built-in storage. Clean, professional sound in any conditions.",
      },
    ],
  },
  work: {
    label: "Selected work",
    title: "Selected work",
    sub: "A selection of films shot and edited end to end by one pair of hands. Press play, then come back for more.",
    stamp: "SLOW FRAMES · QUIET CUTS · WARM GRADE ·",
    reels: "35mm reels",
    items: [
      {
        title: "Beauty of pilates",
        category: "Commercial",
        duration: "0:22",
        video: "/media/IMG_2069.MP4",
        poster: "/media/posters/IMG_2069.jpg",
        span: "wide",
        ratio: "portrait",
      },
      {
        title: "Celebration",
        category: "Event",
        duration: "0:40",
        video: "/media/IMG_1924.MP4",
        poster: "/media/posters/IMG_1924.jpg",
        span: "wide",
        ratio: "portrait",
      },
      {
        title: "The art of night work",
        category: "Commercial",
        duration: "0:24",
        video: "/media/IMG_1208.MP4",
        poster: "/media/posters/IMG_1208.jpg",
        span: "wide",
        ratio: "portrait",
      },
      {
        title: "Black Afgano",
        category: "Commercial",
        duration: "0:08",
        video:
          "/media/IMG_0102.MP4",
        poster: "/media/posters/IMG_0102.jpg",
        span: "wide",
        ratio: "video",
      },
      {
        title: "Always with me",
        category: "Commercial",
        duration: "0:09",
        video:
          "/media/IMG_0107.MP4",
        poster: "/media/posters/IMG_0107.jpg",
        span: "narrow",
        ratio: "portrait",
      },
      {
        title: "For music band",
        category: "Music video",
        duration: "0:15",
        video:
          "/media/IMG_0363.MP4",
        poster: "/media/posters/IMG_0363.jpg",
        span: "narrow",
        ratio: "portrait",
      },
      {
        title: "Marie Ceramics",
        category: "Commercial",
        duration: "0:19",
        video:
          "/media/IMG_0554.MP4",
        poster: "/media/posters/IMG_0554.jpg",
        span: "wide",
        ratio: "video",
      },
      {
        title: "For Cut & Punch",
        category: "Commercial",
        duration: "0:17",
        video:
          "/media/IMG_0925.MP4",
        poster: "/media/posters/IMG_0925.jpg",
        span: "third",
        ratio: "square",
      },
      {
        title: "Elektroniczny Cybuch",
        category: "Commercial",
        duration: "0:24",
        video:
          "/media/IMG_0979.MP4",
        poster: "/media/posters/IMG_0979.jpg",
        span: "twoThird",
        ratio: "video",
      },
      {
        title: "Sushi by Chef Kin",
        category: "Commercial",
        duration: "0:23",
        video: "/media/IMG_1462.MP4",
        poster: "/media/posters/IMG_1462.jpg",
        span: "wide",
        ratio: "video",
      },
      {
        title: "Trust the process",
        category: "Commercial",
        duration: "0:17",
        video: "/media/IMG_1505.MP4",
        poster: "/media/posters/IMG_1505.jpg",
        span: "wide",
        ratio: "portrait",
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
    email: "nakauartur@gmail.com",
    instagram: "@arnak.mov",
    location: "Gdańsk and the Tricity",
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
      types: ["Wedding", "Event", "Commercial", "Reels", "Music video", "Documentary", "Other"],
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
    title: "Wideograf Gdańsk | Filmy reklamowe, Reels i eventy | ARNAK",
    description:
      "Profesjonalne filmy reklamowe, Reels i relacje wideo z eventów. Nagrania, montaż i postprodukcja dla firm, marek i klientów indywidualnych. Gdańsk i Trójmiasto.",
  },
  nav: {
    about: "O mnie",
    work: "Realizacje",
    book: "Rezerwacja",
  },
  header: {
    tagline: "Wideografia Artura Nakau",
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
      {
        text: "6 lat za kamerą nauczyło mnie jednego — ludzie pamiętają uczucia, nie przejścia.",
      },
    ] as RichText,
    p2: [
      {
        text: "Jestem Artur, wideograf z Gdańska. Od nagrania po montaż i korekcję kolorów — każdy projekt prowadzę sam, od początku do końca.",
      },
    ] as RichText,
    p3: [
      {
        text: "Tworzę filmy komercyjne w kinowym stylu, skupiając się na atmosferze, szczerych momentach i ponadczasowym obrazie.",
      },
    ] as RichText,
    stats: [
      { num: "01", value: "6+ lat", label: "w produkcji wideo" },
      { num: "02", value: "65+ projektów", label: "zrealizowanych" },
      { num: "03", value: "Gdańsk", label: "dostępność w całej Polsce" },
      { num: "04", value: "Jedna osoba", label: "od koncepcji do realizacji" },
    ],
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
        value: "DJI Mic Mini 2S",
        note: "Bezprzewodowy system mikrofonowy z redukcją szumów AI, nagrywaniem 32-bit float i wbudowaną pamięcią. Czysty, profesjonalny dźwięk w każdych warunkach.",
      },
    ],
  },
  work: {
    label: "Realizacje",
    title: "Wybrane realizacje",
    sub: "Wybór filmów nakręconych i zmontowanych od początku do końca przez jedną parę rąk. Wciśnij play, a potem wróć po więcej.",
    stamp: "SPOKOJNE KADRY · CICHE CIĘCIA · CIEPŁY GRADE ·",
    reels: "klisze 35mm",
    items: [
      {
        title: "Piękno pilatesu",
        category: "Commercial",
        duration: "0:22",
        video: "/media/IMG_2069.MP4",
        poster: "/media/posters/IMG_2069.jpg",
        span: "wide",
        ratio: "portrait",
      },
      {
        title: "Uroczystość",
        category: "Event",
        duration: "0:40",
        video: "/media/IMG_1924.MP4",
        poster: "/media/posters/IMG_1924.jpg",
        span: "wide",
        ratio: "portrait",
      },
      {
        title: "Sztuka pracy nocnej",
        category: "Commercial",
        duration: "0:24",
        video: "/media/IMG_1208.MP4",
        poster: "/media/posters/IMG_1208.jpg",
        span: "wide",
        ratio: "portrait",
      },
      {
        title: "Black Afgano",
        category: "Commercial",
        duration: "0:08",
        video:
          "/media/IMG_0102.MP4",
        poster: "/media/posters/IMG_0102.jpg",
        span: "wide",
        ratio: "video",
      },
      {
        title: "Zawsze ze mną",
        category: "Commercial",
        duration: "0:09",
        video:
          "/media/IMG_0107.MP4",
        poster: "/media/posters/IMG_0107.jpg",
        span: "narrow",
        ratio: "portrait",
      },
      {
        title: "Dla zespołu muzycznego",
        category: "Music video",
        duration: "0:15",
        video:
          "/media/IMG_0363.MP4",
        poster: "/media/posters/IMG_0363.jpg",
        span: "narrow",
        ratio: "portrait",
      },
      {
        title: "Marie Ceramics",
        category: "Commercial",
        duration: "0:19",
        video:
          "/media/IMG_0554.MP4",
        poster: "/media/posters/IMG_0554.jpg",
        span: "wide",
        ratio: "video",
      },
      {
        title: "Dla Cut & Punch",
        category: "Commercial",
        duration: "0:17",
        video:
          "/media/IMG_0925.MP4",
        poster: "/media/posters/IMG_0925.jpg",
        span: "third",
        ratio: "square",
      },
      {
        title: "Elektroniczny Cybuch",
        category: "Commercial",
        duration: "0:24",
        video:
          "/media/IMG_0979.MP4",
        poster: "/media/posters/IMG_0979.jpg",
        span: "twoThird",
        ratio: "video",
      },
      {
        title: "Sushi by Chef Kin",
        category: "Commercial",
        duration: "0:23",
        video: "/media/IMG_1462.MP4",
        poster: "/media/posters/IMG_1462.jpg",
        span: "wide",
        ratio: "video",
      },
      {
        title: "Zaufaj procesowi",
        category: "Commercial",
        duration: "0:17",
        video: "/media/IMG_1505.MP4",
        poster: "/media/posters/IMG_1505.jpg",
        span: "wide",
        ratio: "portrait",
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
    email: "nakauartur@gmail.com",
    instagram: "@arnak.mov",
    location: "Gdańsk i Trójmiasto",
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
      types: ["Ślub", "Event", "Reklama", "Reels", "Teledysk", "Dokument", "Inne"],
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
