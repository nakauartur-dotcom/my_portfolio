# Book with Me — отправка заявки на почту: план реализации

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Отправлять заявку из формы «Book with Me» на почту владельца через SMTP, с фолбэком на mailto.

**Architecture:** API-роут `POST /api/book` (route handler) отправляет письмо через Nodemailer/SMTP mail.ru. Получатель — `MAIL_TO` из env, Reply-To — почта клиента из формы. Форма сначала вызывает API; при любой ошибке — существующий mailto-фолбэк. Контактная почта на сайте меняется на `antonsokol1542@mail.ru`.

**Tech Stack:** Next.js 16 (App Router, route handlers), Nodemailer, React 19, TypeScript, Tailwind v4. В проекте НЕТ тестового фреймворка — верификация выполняется через curl, Playwright (Python, в `C:\Users\73B5~1\AppData\Local\Temp\opencode\`), `next build` и `eslint`.

## Global Constraints

- Спека: `docs/superpowers/specs/2026-08-05-book-email-design.md`.
- Получатель для теста: `antonsokol1542@mail.ru`. Почта меняется только в env `MAIL_TO`, клиентские почты всегда приходят из формы.
- SMTP: `smtp.mail.ru`, порт `465`, `secure: true`.
- `.env.local` НЕ коммитится; `SMTP_PASS` в репозитории не появляется.
- Валидация API: name непустой, email валидный, type непустой, message ≥ 10 символов.
- Форма не «ломается» без кредов: API без конфига отвечает 503 → фолбэк mailto.
- Стиль кода проекта: двойные кавычки, `;` в конце, функциональные компоненты.

---

### Task 1: Зависимость Nodemailer, env-файлы, защита .gitignore

**Files:**
- Modify: `package.json` (через npm)
- Create: `.env.example`
- Create: `.env.local` (в git не попадёт)
- Modify: `.gitignore`

**Interfaces:**
- Produces: env-переменные `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_TO`, которые читает `src/app/api/book/route.ts` (Task 2).

- [ ] **Step 1: Установить nodemailer**

Run (в `D:\Artur portfolio`):
```bash
npm install nodemailer
npm install -D @types/nodemailer
```
Expected: пакеты добавлены в `package.json` и `package-lock.json`.

- [ ] **Step 2: Добавить .env в .gitignore**

Дописать в конец `.gitignore`:
```
.env
.env*.local
```
При этом `.env.example` коммитится (проверить в Step 5).

- [ ] **Step 3: Создать `.env.example`** (шаблон, коммитится)

```
# SMTP почты владельца (mail.ru)
SMTP_HOST=smtp.mail.ru
SMTP_PORT=465
SMTP_USER=you@mail.ru
# Пароль для внешних приложений (Настройки -> Безопасность -> Пароли для внешних приложений)
SMTP_PASS=
# Кому приходят заявки
MAIL_TO=you@mail.ru
```

- [ ] **Step 4: Создать `.env.local`** (не коммитится)

```
SMTP_HOST=smtp.mail.ru
SMTP_PORT=465
SMTP_USER=antonsokol1542@mail.ru
SMTP_PASS=
MAIL_TO=antonsokol1542@mail.ru
```
`SMTP_PASS` оставить пустым — пользователь заполнит позже; API без него вернёт 503.

- [ ] **Step 5: Проверить, что .env.local игнорируется**

Run:
```bash
git status --short
git check-ignore .env.local
```
Expected: `.env.local` НЕ в списке изменений; `git check-ignore` выводит путь `.env.local`.

- [ ] **Step 6: Commit**

```bash
git add .gitignore .env.example package.json package-lock.json
git commit -m "feat: nodemailer + smtp env scaffolding"
```

---

### Task 2: API-роут POST /api/book

**Files:**
- Create: `src/app/api/book/route.ts`

**Interfaces:**
- Consumes: env `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_TO` (Task 1).
- Produces: `POST /api/book` — принимает `{ name: string; email: string; type: string; date: string; message: string }`, возвращает 200 `{ ok: true }` | 400 `{ error: "invalid payload" }` | 503 `{ error: "smtp not configured" }` | 500 `{ error: "send failed" }`. Вызывается из `book.tsx` (Task 3).

- [ ] **Step 1: Написать route handler**

Создать `src/app/api/book/route.ts`:
```ts
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function isValid(
  body: unknown
): body is { name: string; email: string; type: string; date: string; message: string } {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.name === "string" &&
    b.name.trim().length > 0 &&
    typeof b.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) &&
    typeof b.type === "string" &&
    b.type.trim().length > 0 &&
    typeof b.message === "string" &&
    b.message.trim().length >= 10
  );
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!isValid(body)) {
    return NextResponse.json({ error: "invalid payload" }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "465");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.MAIL_TO;

  if (!host || !user || !pass || !to) {
    return NextResponse.json({ error: "smtp not configured" }, { status: 503 });
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: user,
      to,
      replyTo: body.email,
      subject: `Booking request · ${body.type}${body.date ? ` · ${body.date}` : ""}`,
      text: [
        `Name: ${body.name}`,
        `Email: ${body.email}`,
        `Date: ${body.date || "n/a"}`,
        "",
        body.message,
      ].join("\n"),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Booking email failed:", err);
    return NextResponse.json({ error: "send failed" }, { status: 500 });
  }
}
```

- [ ] **Step 2: Линт и сборка**

Run:
```bash
npm run lint
npx next build
```
Expected: чисто, без ошибок.

- [ ] **Step 3: Перезапустить сервер на 3005**

Run:
```bash
Get-NetTCPConnection -LocalPort 3005 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }
Start-Sleep 1
Start-Process -FilePath "npm.cmd" -ArgumentList @("run","start","--","-p","3005") -WorkingDirectory "D:\Artur portfolio"
Start-Sleep 6
Invoke-WebRequest -Uri "http://localhost:3005" -UseBasicParsing -TimeoutSec 10
```
Expected: HTTP 200.

- [ ] **Step 4: Проверить валидацию (400)**

Run:
```bash
curl.exe -s -o NUL -w "%{http_code}" -X POST http://localhost:3005/api/book -H "Content-Type: application/json" -d "{\"name\":\"\",\"email\":\"bad\",\"type\":\"\",\"date\":\"\",\"message\":\"x\"}"
```
Expected: `400`.

- [ ] **Step 5: Проверить 503 без SMTP_PASS**

Run:
```bash
curl.exe -s -X POST http://localhost:3005/api/book -H "Content-Type: application/json" -d "{\"name\":\"Anna\",\"email\":\"anna@example.com\",\"type\":\"Wedding\",\"date\":\"\",\"message\":\"We would like to book you for our wedding in September.\"}"
```
Expected: HTTP 503, тело `{"error":"smtp not configured"}`.

- [ ] **Step 6: Проверить отправку при заполненном SMTP_PASS (когда пользователь впишет пароль)**

Заполнить `SMTP_PASS` в `.env.local`, перезапустить сервер (Step 3), затем:
```bash
curl.exe -s -X POST http://localhost:3005/api/book -H "Content-Type: application/json" -d "{\"name\":\"Anna\",\"email\":\"anna@example.com\",\"type\":\"Wedding\",\"date\":\"2026-09-12\",\"message\":\"We would like to book you for our wedding in September.\"}"
```
Expected: HTTP 200 `{"ok":true}` и письмо на `antonsokol1542@mail.ru` (тема `Booking request · Wedding · 2026-09-12`, Reply-To `anna@example.com`). Если письмо не пришло — смотреть `server.log`/stdout сервера на `console.error`.

- [ ] **Step 7: Commit**

```bash
git add src/app/api/book/route.ts
git commit -m "feat: booking email API route via SMTP"
```

---

### Task 3: Форма — вызов API с фолбэком на mailto

**Files:**
- Modify: `src/components/book.tsx:42-57` (onSubmit), строка 60 (mailto в контактах — меняется в Task 4, не трогать здесь)
- Modify: `src/i18n/translations.ts:224-225` (EN sending/success), `:454-455` (PL sending/success)

**Interfaces:**
- Consumes: `POST /api/book` (Task 2), `t.book.form.sending/success`, `t.book.email`.
- Produces: статусы формы `idle | sending | done` (уже существуют); сообщение успеха `role="status"` (уже рендерится в book.tsx:229-233).

- [ ] **Step 1: Переписать onSubmit на async fetch + фолбэк**

Заменить в `src/components/book.tsx` тело `onSubmit` (строки 42-57) на:
```ts
const onSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const errs = validate(form.name, form.email, form.type, form.date, form.message);
  setErrors(errs);
  if (Object.keys(errs).length > 0 || status === "sending") return;

  setStatus("sending");
  try {
    const res = await fetch("/api/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) throw new Error(`send failed: ${res.status}`);
    setStatus("done");
    return;
  } catch {
    const subject = encodeURIComponent(
      `Booking request · ${form.type}${form.date ? ` · ${form.date}` : ""}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nDate: ${form.date || "n/a"}\n\n${form.message}`
    );
    window.location.href = `mailto:${t.book.email}?subject=${subject}&body=${body}`;
    setTimeout(() => setStatus("done"), 600);
  }
};
```

- [ ] **Step 2: Обновить тексты статусов (EN)**

В `src/i18n/translations.ts` строки 224-225 заменить:
```ts
sending: "Sending your request…",
success: "Thank you. Your request has been sent.",
```

- [ ] **Step 3: Обновить тексты статусов (PL)**

Строки 454-455 заменить:
```ts
sending: "Wysyłanie zgłoszenia…",
success: "Dziękuję. Twoje zgłoszenie zostało wysłane.",
```

- [ ] **Step 4: Линт и сборка**

Run:
```bash
npm run lint
npx next build
```
Expected: чисто.

- [ ] **Step 5: Перезапустить сервер и проверить форму (Playwright)**

Перезапуск — как в Task 2 Step 3. Создать `form_check.py`:
```python
from playwright.sync_api import sync_playwright
import json

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 390, "height": 844})
    api_status = []
    page.on("response", lambda r: api_status.append(r.status) if "/api/book" in r.url else None)
    page.goto("http://localhost:3005")
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(1000)
    page.fill("#name", "Anna")
    page.fill("#email", "anna@example.com")
    page.fill("#message", "We would like to book you for our wedding in September.")
    page.click("#type")
    page.click("#book button[role=option] >> text=Wedding")
    page.click("#book button[type=submit]")
    page.wait_for_timeout(1500)
    result = page.evaluate("""() => ({
        done: !!document.querySelector('#book [role=status]'),
        text: document.querySelector('#book [role=status]')?.textContent?.trim() ?? null,
    })""")
    print(json.dumps({"apiStatus": api_status, **result}))
    browser.close()
```
Run: `python form_check.py`
Expected: `apiStatus: [503]` (пока SMTP_PASS пуст) и `done: true` с текстом «Thank you. Your request has been sent.» (фолбэк сработал, форма не сломалась). Когда SMTP_PASS заполнен: `apiStatus: [200]` и то же сообщение.

- [ ] **Step 6: Commit**

```bash
git add src/components/book.tsx src/i18n/translations.ts
git commit -m "feat: booking form sends via API with mailto fallback"
```

---

### Task 4: Контактная почта на сайте → antonsokol1542@mail.ru

**Files:**
- Modify: `src/i18n/translations.ts:188` (EN email), `:418` (PL email)

- [ ] **Step 1: Заменить email в EN**

Строка 188: `email: "hello@sanctuary.film"` → `email: "antonsokol1542@mail.ru"`.

- [ ] **Step 2: Заменить email в PL**

Строка 418: `email: "hello@sanctuary.film"` → `email: "antonsokol1542@mail.ru"`.

- [ ] **Step 3: Линт, сборка, перезапуск сервера** (как в Task 2 Steps 2-3)

- [ ] **Step 4: Проверить отображение на сайте**

Создать `email_check.py`:
```python
from playwright.sync_api import sync_playwright
import json

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    page.goto("http://localhost:3005")
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(800)
    emails = page.evaluate("""() =>
        [...document.querySelectorAll('#book a[href^=mailto], #book span, footer a[href^=mailto]')]
            .filter(el => el.textContent.includes('@'))
            .map(el => ({text: el.textContent.trim(), href: el.getAttribute('href')}))
    """)
    print(json.dumps(emails, indent=1))
    browser.close()
```
Run: `python email_check.py`
Expected: все видимые почты — `antonsokol1542@mail.ru`, `mailto:` ссылки ведут туда же. Нигде не осталось `hello@sanctuary.film` (проверить и `footer`).

- [ ] **Step 5: Commit**

```bash
git add src/i18n/translations.ts
git commit -m "feat: update contact email to owner's address"
```

---

## Self-Review (проверено автором плана)

- Спека покрыта: API-роут ✓ (Task 2), Reply-To ✓ (Task 2 Step 1), фолбэк mailto ✓ (Task 3 Step 1), контактная почта ✓ (Task 4), env и защита от коммита ✓ (Task 1), успешный статус формы ✓ (Task 3).
- Плейсхолдеров нет: все шаги с конкретным кодом и командами.
- Типы согласованы: `isValid`-гард в Task 2 и структура `form` в Task 3 совпадают (`{name, email, type, date, message}`); env-имена едины по всем задачам.
