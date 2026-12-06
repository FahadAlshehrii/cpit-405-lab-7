# CPIT-405 Lab 7

Fahad Saeed Alshehri - 2338900

Photo search using the Unsplash API (`GET /search/photos`). The same request is written three ways in `app.js`:

1. `searchWithXHR`: XMLHttpRequest
2. `searchWithFetch`: fetch with `.then()`
3. `searchWithAsync`: fetch with async/await

Pick the method with the radio buttons before searching. The status line shows which one loaded the results.

Events: submit/Enter to search, click a photo to open it, Esc or click outside to close, and `/` to jump to the search box.

## Setup
Put your Unsplash Access Key in `config.js`.
