'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "1e9e0657a3043f7707cc9ef8e158f2db",
"assets/AssetManifest.json": "5b8069fd0e4c24e618044e0a92815e86",
"assets/assets/About/Fresh%2520green%2520sprig.jpg": "2f512764aebc8136fc335e963da3da46",
"assets/assets/About/garlic.png": "7d3008ddc1226c9658ca329d7787847a",
"assets/assets/About/green.png": "359c8de0fc6fdd1086141908f36a58c8",
"assets/assets/About/high-angle-farmland-view.jpg": "e36800ca1d3008f83487fc8891c88ad1",
"assets/assets/About/Orange.png": "681319cae1dc98233f78602e586f8225",
"assets/assets/About/Plantes.png": "c1feb3aead95ac031d4d4a80958b12c5",
"assets/assets/About/under.png": "cc23c86018d8cf1454fe702a1caa215c",
"assets/assets/About/wheatfield-sunset.jpg": "172ae1a4879ea911c56532cf82eb5d9a",
"assets/assets/contact-us/contact-us-removebg-preview%2520(1).png": "da7e37453dac29577212f88c61efde96",
"assets/assets/contact-us/contact-us.png": "dc0a1ef65382f50776b408fc11441154",
"assets/assets/contact-us/get_in_touch.png": "7d58aaf62546da0b85df838e4d3bf86d",
"assets/assets/image/facebook-logo.png": "247b4952386a9cb7bd657d942c804865",
"assets/assets/image/linkedin.png": "fd0d5546fdbdc85c76c4372a0d51f1bc",
"assets/assets/image/via_logo.jpg": "a113b25a9b626aca9c2d99bcc9a0b7f7",
"assets/assets/image/whatsapp.png": "fc601ba58f923366416bd69b8be6cca4",
"assets/assets/lang/ar.json": "ae6b6ffb9bf03bc42ed862ff22a6a50e",
"assets/assets/lang/en.json": "6b9e9d00bcad2ff52baee450f5fcff21",
"assets/assets/MANUFACTURING/about.png": "ac35f6e5ad141e7b26dbbe5b0d7913c3",
"assets/assets/MANUFACTURING/area.png": "4eab7cf97c51048c913fcf1ea1c9913c",
"assets/assets/MANUFACTURING/Blending-removebg-preview.png": "4ec07481ecc0a700cd7c89909312e6c8",
"assets/assets/MANUFACTURING/clearing-removebg-preview.png": "76692b1a9d0dfee4d324f3ccf8c3b2a8",
"assets/assets/MANUFACTURING/grinding-removebg-preview.png": "6a55f4c46566a67530bdf5f7ff585fb1",
"assets/assets/MANUFACTURING/Lab.png": "46dc22c6015a2c0c9de0d1ba6091a9c4",
"assets/assets/MANUFACTURING/Lap2.png": "907a83c4ed3e8de5edf084606bc85485",
"assets/assets/MANUFACTURING/lap3.png": "d3d5ea9c4991fc7d0a7af230a89d4ac9",
"assets/assets/MANUFACTURING/lap4.png": "6e878dde0495998e7f0976659c09251e",
"assets/assets/MANUFACTURING/lap5.png": "b326d551a4b23b4679c3ef275f62326f",
"assets/assets/MANUFACTURING/lap6.png": "4818c9127b208b9fdc951d12a579fe55",
"assets/assets/MANUFACTURING/lap7.png": "326fb39e0c73959e5d166e08c5d8c81b",
"assets/assets/MANUFACTURING/MANUFACTURING.jpg": "9fd5afc6d8682c90dbc0e18ba650b587",
"assets/assets/MANUFACTURING/Our%2520pro.png": "3e54a8f709035f6926bec24fb6fbd8bd",
"assets/assets/MANUFACTURING/packing-removebg-preview.png": "bf6a5e9d5f1e9a5ca8d9196f763174dc",
"assets/assets/MANUFACTURING/sizing-removebg-preview.png": "be31ffb57f637447bbc3c02ee98063a8",
"assets/assets/MANUFACTURING/sorting-removebg-preview.png": "b94d56c4b0e9490d73a679ea9d9279e9",
"assets/assets/MANUFACTURING/sorting.png": "c79d2cdc208c06de6316acdcd90891ba",
"assets/assets/Notification.mp3": "d41d8cd98f00b204e9800998ecf8427e",
"assets/assets/PRODUCTS/dis.png": "da912609327b4a9fa6c78137dc0ad171",
"assets/assets/PRODUCTS/Our.png": "5bc1e0b352f064f251fae118118487c8",
"assets/assets/PRODUCTS/pro.png": "18260beebe0e0d01a682707f3dabb505",
"assets/FontManifest.json": "9ee548a5be803eea4cd8dc712d80fb39",
"assets/fonts/MaterialIcons-Regular.otf": "f0854bde05b0b1dcf88f6a3741c237a2",
"assets/NOTICES": "32f0ff4d48f41ad2efd565d65b8b32b9",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "89ed8f4e49bcdfc0b5bfc9b24591e347",
"assets/packages/iconly/fonts/IconlyBold.ttf": "6c73fc0a864250644f562a679591e0a4",
"assets/packages/iconly/fonts/IconlyBroken.ttf": "ae60c99d5cf25644beb25a87577bf6ca",
"assets/packages/iconly/fonts/IconlyLight.ttf": "baf08d3e753c86f1bdacb3535d66e2aa",
"assets/shaders/ink_sparkle.frag": "f8b80e740d33eb157090be4e995febdf",
"canvaskit/canvaskit.js": "5caccb235fad20e9b72ea6da5a0094e6",
"canvaskit/canvaskit.wasm": "d9f69e0f428f695dc3d66b3a83a4aa8e",
"canvaskit/chromium/canvaskit.js": "ffb2bb6484d5689d91f393b60664d530",
"canvaskit/chromium/canvaskit.wasm": "393ec8fb05d94036734f8104fa550a67",
"canvaskit/skwasm.js": "95f16c6690f955a45b2317496983dbe9",
"canvaskit/skwasm.wasm": "d1fde2560be92c0b07ad9cf9acb10d05",
"canvaskit/skwasm.worker.js": "51253d3321b11ddb8d73fa8aa87d3b15",
"favicon.jpg": "a113b25a9b626aca9c2d99bcc9a0b7f7",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "6b515e434cea20006b3ef1726d2c8894",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "402aac6832bb5b991020c7991120200b",
"/": "402aac6832bb5b991020c7991120200b",
"main.dart.js": "af5d277a18d042d3d21ee77a1c131e08",
"manifest.json": "285a16b18b8ac8d6251925075f7b0709",
"version.json": "969bae7dd4361b3bac3287542556f8eb"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"assets/AssetManifest.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
