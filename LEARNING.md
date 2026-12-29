# Building Jasonance, one step at a time

You write the code. Ask Claude for a hint, an explanation or a review at any point.

## Roadmap

| # | You build | You learn |
|---|---|---|
| 1 | Song search | Components, forms, fetching data, TypeScript types |
| 2 | Song page with similar songs | Dynamic routes, links, a second API |
| 3 | A playlist kept in the browser | React state, events, local storage |
| 4 | Loading, error and empty states | Handling slow or broken services |
| 5 | Your own song database | SQL, Supabase, typo-tolerant search |
| 6 | Sound matching and the slider | Python, vectors, scoring, unit tests |
| 7 | Accounts and sharing | Login, access rules |
| 8 | Launch | Rate limits, deployment |

Steps 1 to 4 make a working app with no database.

## Exercise 1: song search

**Goal:** type a song, press Enter, and see matching titles and artists.

All your code goes in `app/page.tsx`. This page runs on the server, so it can fetch data directly.

1. **Add a form** below the tagline, with a text input named `q` and a button. A plain HTML form with no `action` reloads the page and puts the input in the address: `/?q=karma+police`.
2. **Read `q`.** Next.js passes the page a `searchParams` prop. It is a Promise, so make `Home` an `async` function and `await` it.
3. **Look at the data first.** Open this in your browser:
   `https://labs.api.listenbrainz.org/recording-search/json?query=karma%20police`
4. **Describe one result** with a TypeScript `type`. You need only `recording_name`, `recording_mbid`, `artist_credit_name` and `release_name`.
5. **Fetch the results** when `q` is not empty. Use `encodeURIComponent(q)` so spaces and symbols are safe in the address.
6. **Show a list** using `.map()`. Each item needs a unique `key`. Which field would suit?

**Done when:**
- searching "karma police" shows Radiohead's song
- the page still works with nothing typed
- a nonsense search shows a friendly message

**Think about:** what happens if the search service is down? You will handle that in step 4.

## Glossary

- **MBID:** the unique ID MusicBrainz gives each recording. You will use it to ask for similar songs.
- **Component:** a function that returns what to show on screen.
- **API:** an address your code calls to get data instead of a page.
