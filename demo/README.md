# Design7 UI: run the demo locally

A prebuilt copy of the interactive Design7 UI demo, so you can try the components on your own machine before installing any package. It is the same app as the live demo at <https://d7ui.com/>.

You need [Node.js](https://nodejs.org/) 18 or later. From the repository root:

```sh
cd demo
npx serve -s dist
```

Then open the address it prints (usually <http://localhost:3000>). The `-s` flag makes every path fall back to `index.html`, so links such as `/playground/scheduler` and `/examples/analytics-query` work when you reload.

Without Node, any static file server works for the home page, for example `python3 -m http.server -d dist 8080`, but reloading a deep link needs the single-page-app fallback that `serve -s` provides.

The files in `dist/` are minified build output. The documentation is at <https://docs.d7ui.com/>.

When you are ready, install the packages:

```sh
pnpm add @design7/react @design7/core @design7/themes
```
