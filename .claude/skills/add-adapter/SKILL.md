---
name: add-adapter
description: Connect Dünya Rehberi to a new external service or storage (an API, a new data file, browser storage). Use whenever code needs fetch or localStorage – it goes behind a port in site/assets/js/ports.js with an adapter in site/assets/js/adapters/ and tests with a fake fetch.
---

# Add a port and adapter

1. **Port first.** In `site/assets/js/ports.js` add a JSDoc `@typedef` for the capability the UI needs,
   shaped for the UI, not for the API (e.g. `getCurrent(city, countryCode) → { temperature,
   code } | null`). Return `null` for "not found"; throw for failures.
2. **Keyless only.** Never add an API that needs a key or secret (ADR 0004). If the service
   needs one, stop and write an ADR with the `write-adr` skill instead.
3. **Adapter.** Create `site/assets/js/adapters/<service>.js` exporting `create<Thing>Service({ fetchImpl } =
   {})`. Use `fetchJson` from `adapters/http.js` (timeout, `HttpError`); build URLs with
   `URLSearchParams`; translate the API's shape into the port's shape inside the adapter;
   handle the API's quirks there (e.g. World Bank errors with HTTP 200).
4. **Tests.** `tests/unit/adapters/<service>.test.js` with `fakeFetch` from
   `tests/unit/adapters/fake-fetch.js`. Cover: success mapping, request URL/params, not-found → null,
   HTTP error, malformed or partial payload. Never hit the real network in tests.
5. **Security.** Add the API host to the Content Security Policy `connect-src` (and `img-src`
   for image hosts) in **every** HTML page, and to the third-party list in README.
6. **Wire it** only in `site/assets/js/pages/*.js` (composition roots) and pass it to views as an argument.
7. `npm run check`, then commit with `commit-change`.
