# colossus-toolchest

Client-side React app in plain JavaScript, built with Vite and tested with
Vitest and React Testing Library.

- `npm run dev`: dev server
- `npm test -- --run`: run tests once (`npm test` watches)
- `npm run lint`: lint src/
- `npm run build`: build into docs/, which GitHub Pages serves
- `npm run checkin -- "message"`: build and commit everything

Finish every change by running the tests, then `npm run checkin` with a message
describing the change. Don't push, and don't run `npm run revert` (it deletes
the last checkin); the owner does both.

## Layout

- `src/App.jsx`: root component
- `src/index.css`: global styles
- `src/*.test.jsx`: tests, next to the code they cover
- `public/`: static files, copied as-is into docs/
- `docs/`: build output, wiped by every build; never edit by hand

The site is served from a subpath, so don't hardcode URLs like `/logo.svg`.
Import images from src/, or prefix public/ files with
`import.meta.env.BASE_URL`.
