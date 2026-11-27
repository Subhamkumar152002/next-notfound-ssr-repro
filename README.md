# notFound() from a page is not rendered on the server

Minimal reproduction for Next.js 16.4.5: a `notFound()` thrown by a page is answered with status 404 and an empty
`<html id="__next_error__">` document. The nearest `not-found.js` is not in the server HTML; the client draws it later.
An unmatched route renders `not-found.js` on the server as expected.

```sh
npm install
npm run build
npm start
curl -s localhost:3000/nope        # 404, <h1>ROOT-NOTFOUND</h1> in the body
curl -s localhost:3000/plain/bad   # 404, <html id="__next_error__">, no <h1> in the body
```
