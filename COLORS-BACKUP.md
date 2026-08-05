# Colors backup — текущая палитра (точка отката)

Дата фиксации: 2026-08-05. Если эксперименты с цветами пойдут не так, вернуть всё одним из способов ниже.

## Как откатиться

1. **Через git (проще всего):**
   ```
   git checkout <commit-чекпоинт> -- src/app/globals.css src/app/layout.tsx
   ```
   (имя чекпоинта: см. `git log --oneline -3`, ищи "Checkpoint: current palette")

2. **Вручную:** заменить значения из раздела «Текущие значения» ниже на место экспериментальных.

## Текущие значения

### Токены (src/app/globals.css, блок `@theme inline`, строки 3–13)

| Токен | Значение | Роль |
|---|---|---|
| `--color-night` | `#17100a` | тёплый кинематографичный фон |
| `--color-ember` | `#251a12` | карточки, секции |
| `--color-cream` | `#efe7d8` | основной текст |
| `--color-mist` | `#a89782` | вторичный текст |
| `--color-sage` | `#a6bb98` | акцент — шалфей |

Точный блок для восстановления:
```css
@theme inline {
  --font-sans: var(--font-golos), system-ui, -apple-system, sans-serif;
  --font-serif: var(--font-bitter), Georgia, "Times New Roman", serif;
  --font-hand: var(--font-caveat), "Comic Sans MS", cursive;

  --color-night: #17100a; /* тёплый кинематографичный фон */
  --color-ember: #251a12; /* карточки, секции */
  --color-cream: #efe7d8; /* основной текст */
  --color-mist: #a89782; /* вторичный текст */
  --color-sage: #a6bb98; /* акцент — шалфей */
}
```

### Производные места (вне токенов)

| Где | Что | Текущее значение |
|---|---|---|
| `src/app/layout.tsx` (~строка 40) | `themeColor` (мета-тег браузера) | `#141110` |
| `src/app/globals.css` `.film-base` (строка 47) | тёплый градиент плёнки | `#3a2714 → #2a1c0f 55% → #332313` |
| `src/app/globals.css` `::selection` (строка 75) | выделение текста | `rgba(166, 187, 152, 0.35)` (sage 35%) |

### Как устроены цвета в UI

Почти весь интерфейс использует токены через Tailwind-классы:
`bg-night`, `bg-ember`, `text-cream`, `text-mist`, `text-sage`, `border-cream/10`, `text-sage/40` и т.д.
Прозрачные варианты (`/85`, `/10`...) и градиенты (`from-night`, `via-night/45`...) считаются автоматически от токенов — отдельно их менять не нужно.

Тёмные тени (rgba(0,0,0,0.5) в date-picker/select-field, 0.6 в work) — нейтральные, к палитре не относятся.

## Быстрый способ понять масштаб эксперимента

1. Правь только 5 hex-значений в `@theme inline` (globals.css) — сайт перекрасится целиком.
2. При желании — `themeColor` в layout.tsx и `::selection`.
3. `.film-base` используется в секции работ (плёночный градиент) — трогать по желанию.
