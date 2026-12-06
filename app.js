// Lab 7 - Fahad Saeed Alshehri (2338900)

const API_URL = "https://api.unsplash.com/search/photos";
const PER_PAGE = 20;

const form = document.getElementById("search-form");
const queryInput = document.getElementById("query");
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const viewer = document.getElementById("viewer");
const viewerImg = document.getElementById("viewer-img");
const viewerCaption = document.getElementById("viewer-caption");

function buildUrl(query) {
    return `${API_URL}?query=${encodeURIComponent(query)}&per_page=${PER_PAGE}`;
}

// 1) XMLHttpRequest
function searchWithXHR(query) {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", buildUrl(query));
    xhr.setRequestHeader("Authorization", "Client-ID " + UNSPLASH_ACCESS_KEY);
    xhr.responseType = "json";

    xhr.onload = function () {
        if (xhr.status === 200) {
            showPhotos(xhr.response, "XHR");
        } else {
            showError(xhr.status);
        }
    };

    xhr.onerror = function () {
        showError("network");
    };

    xhr.send();
}

// 2) fetch with .then()
function searchWithFetch(query) {
    fetch(buildUrl(query), {
        headers: { Authorization: "Client-ID " + UNSPLASH_ACCESS_KEY }
    })
        .then(response => {
            if (!response.ok) {
                throw response.status;
            }
            return response.json();
        })
        .then(data => showPhotos(data, "fetch"))
        .catch(err => showError(err));
}

// 3) fetch with async/await
async function searchWithAsync(query) {
    try {
        const response = await fetch(buildUrl(query), {
            headers: { Authorization: "Client-ID " + UNSPLASH_ACCESS_KEY }
        });

        if (!response.ok) {
            throw response.status;
        }

        const data = await response.json();
        showPhotos(data, "async/await");
    } catch (err) {
        showError(err);
    }
}

function showPhotos(data, method) {
    results.innerHTML = "";

    if (data.results.length === 0) {
        statusText.textContent = "No photos found. Try another word.";
        return;
    }

    statusText.textContent = `${data.total} photos found, showing ${data.results.length} (loaded with ${method})`;

    data.results.forEach(photo => {
        const card = document.createElement("figure");
        card.className = "card";

        const img = document.createElement("img");
        img.src = photo.urls.small;
        img.alt = photo.alt_description || "Unsplash photo";
        img.loading = "lazy";
        img.dataset.full = photo.urls.regular;

        const caption = document.createElement("figcaption");
        const link = document.createElement("a");
        link.href = photo.user.links.html;
        link.target = "_blank";
        link.textContent = photo.user.name;
        caption.append("by ", link);

        card.append(img, caption);
        results.appendChild(card);
    });
}

function showError(err) {
    results.innerHTML = "";

    if (err === 401) {
        statusText.textContent = "The access key was rejected. Check UNSPLASH_ACCESS_KEY in config.js.";
    } else if (err === 403) {
        statusText.textContent = "Rate limit reached (50 requests per hour on a demo app). Try again later.";
    } else if (typeof err === "number") {
        statusText.textContent = "Request failed with status " + err + ". Try again.";
    } else {
        statusText.textContent = "Couldn't reach Unsplash. Check your connection and try again.";
    }
}

function search() {
    const query = queryInput.value.trim();
    if (query === "") {
        statusText.textContent = "Type something to search for.";
        queryInput.focus();
        return;
    }

    statusText.textContent = "Loading...";
    const method = form.querySelector("input[name=method]:checked").value;

    if (method === "xhr") {
        searchWithXHR(query);
    } else if (method === "fetch") {
        searchWithFetch(query);
    } else {
        searchWithAsync(query);
    }
}

function openViewer(img) {
    viewerImg.src = img.dataset.full;
    viewerImg.alt = img.alt;
    viewerCaption.textContent = img.alt;
    viewer.hidden = false;
}

function closeViewer() {
    viewer.hidden = true;
    viewerImg.src = "";
}

// submit button and Enter key
form.addEventListener("submit", e => {
    e.preventDefault();
    search();
});

// click a photo to open it bigger
results.addEventListener("click", e => {
    if (e.target.tagName === "IMG") {
        openViewer(e.target);
    }
});

// click outside the photo closes the viewer
viewer.addEventListener("click", e => {
    if (e.target !== viewerImg) {
        closeViewer();
    }
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !viewer.hidden) {
        closeViewer();
    }

    // "/" jumps to the search box
    if (e.key === "/" && document.activeElement !== queryInput) {
        e.preventDefault();
        queryInput.focus();
    }
});
