// This worker has no channel for page data. Never forward a navigation request:
// its query, referrer, headers and credentials do not belong in a tool download.
const scopeURL = self.registration.scope;
const prefix = "qc-bubble-sheets:" + scopeURL + "|";
const hashes = {"index.html": "4ff79b11b3f99b78a72e1a76e3651bea989a4083752a3dec90a910c6af19698d", "scan.html": "de2bbdb9acbb92402a1fa5356da51ea066152a80d5cddc4befe43a9905a0c9c8"};
const names = Object.keys(hashes);
const currentCache = prefix + "6f0cff3e4f8c36890592c8be570ecb8bbdbae36a40401d3ebe44d231d968aaa9:" + hashes["index.html"] + hashes["scan.html"];

function getPage(name) {
  return fetch(new URL(name, scopeURL), {
    method: "GET",
    cache: "no-store",
    credentials: "omit",
    redirect: "error",
    referrerPolicy: "no-referrer",
    mode: "same-origin",
  });
}

async function verified(name) {
  const response = await getPage(name);
  if (response.status !== 200 || response.redirected) throw Error("Missing page");
  const bytes = await response.clone().arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const hex = Array.from(new Uint8Array(digest), (n) => n.toString(16).padStart(2, "0")).join("");
  if (hex !== hashes[name]) throw Error("Mixed release");
  return response;
}

async function installPair() {
  const pages = await Promise.all(names.map(verified));
  const cache = await caches.open(currentCache);
  try {
    for (const [i, name] of names.entries()) {
      await cache.put(new URL(name, scopeURL), pages[i]);
    }
  } catch (error) {
    await caches.delete(currentCache);
    throw error;
  }
  await self.skipWaiting();
}

async function activatePair() {
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== currentCache) await caches.delete(key);
  }
  await self.clients.claim();
}

self.addEventListener("install", (event) => event.waitUntil(installPair()));
self.addEventListener("activate", (event) => event.waitUntil(activatePair()));
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.mode !== "navigate" || request.method !== "GET") return;
  const url = new URL(request.url);
  url.search = url.hash = "";
  const name =
    url.href === scopeURL
      ? "index.html"
      : names.find((file) => new URL(file, scopeURL).href === url.href);
  if (!name) return;
  event.respondWith(
    caches
      .match(new URL(name, scopeURL), { cacheName: currentCache })
      .catch(() => undefined)
      .then((hit) => hit || getPage(name)),
  );
});
