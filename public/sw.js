/*
 * Service Worker - 缓存 Live2D 资源 + 站点静态资源
 *
 * 工作原理：
 * 1. 首次访问时 precache 所有关键资源（HTML、CSS、JS、字体、Live2D 文件）
 * 2. 后续访问时直接从缓存加载，秒开
 * 3. 资源更新时自动刷新缓存（stale-while-revalidate 策略）
 * 4. 自动跳过不支持的请求（POST、WebSocket、Range 等）
 *
 * 缓存策略：
 * - live2d 相关：Cache First（一旦缓存，永远用缓存，除非手动清）
 * - 其他静态资源：Stale While Revalidate（先返回缓存，后台更新）
 * - HTML 页面：Network First（需要最新内容）
 */

const CACHE_VERSION = "v1";
const LIVE2D_CACHE = `live2d-${CACHE_VERSION}`;
const STATIC_CACHE = `static-${CACHE_VERSION}`;

// Live2D 资源路径前缀
const LIVE2D_PREFIX = "/live2d/";

// 需要 precache 的关键资源（首次安装时就下载好）
const PRECACHE_URLS = [
  "/live2d/js/live2d.js",
  "/live2d/model/tianyi/model.json",
  "/live2d/model/tianyi/model.moc",
  "/live2d/model/tianyi/textures/1.png",
];

// 安装：precache Live2D 核心资源
self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(LIVE2D_CACHE).then((cache) => {
      // precache 但不阻塞，单个失败不影响整体
      return Promise.all(
        PRECACHE_URLS.map((url) =>
          cache.add(url).catch(() => {
            /* 忽略单个资源失败 */
          })
        )
      );
    })
  );
});

// 激活：清理旧版本缓存
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter(
            (k) => !k.includes(LIVE2D_CACHE) && !k.includes(STATIC_CACHE)
          )
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// 判断是否是需要跳过的请求
function shouldSkip(request) {
  // 只处理 GET
  if (request.method !== "GET") return true;
  // 只处理同源
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return true;
  // 跳过 Range 请求
  if (request.headers.has("Range")) return true;
  return false;
}

// 判断是否是 Live2D 资源
function isLive2DResource(url) {
  return url.pathname.startsWith(LIVE2D_PREFIX);
}

// 判断是否是 HTML 页面（走 Network First）
function isHTML(url) {
  return (
    url.pathname === "/" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html")
  );
}

// fetch 拦截
self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (shouldSkip(request)) return;

  const url = new URL(request.url);

  // ===== Live2D 资源：Cache First =====
  if (isLive2DResource(url)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) {
          // 有缓存 → 直接返回，后台更新
          fetch(request)
            .then((response) => {
              if (response && response.ok) {
                caches.open(LIVE2D_CACHE).then((cache) => {
                  cache.put(request, response.clone());
                });
              }
            })
            .catch(() => {
              /* 忽略网络错误 */
            });
          return cached;
        }

        // 无缓存 → 网络请求
        return fetch(request)
          .then((response) => {
            if (response && response.ok) {
              caches.open(LIVE2D_CACHE).then((cache) => {
                cache.put(request, response.clone());
              });
            }
            return response;
          })
          .catch(() => cached); // 网络失败时返回缓存（如果有的话）
      })
    );
    return;
  }

  // ===== HTML 页面：Network First =====
  if (isHTML(url)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            caches.open(STATIC_CACHE).then((cache) => {
              cache.put(request, response.clone());
            });
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // ===== 其他静态资源：Stale While Revalidate =====
  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            caches.open(STATIC_CACHE).then((cache) => {
              cache.put(request, response.clone());
            });
          }
          return response;
        })
        .catch(() => cached);

      return cached || fetchPromise;
    })
  );
});

// 监听来自页面的消息
self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") {
    self.skipWaiting();
  }
  // 手动刷新 Live2D 缓存
  if (event.data === "REFRESH_LIVE2D_CACHE") {
    event.waitUntil(
      caches.delete(LIVE2D_CACHE).then(() => {
        return caches.open(LIVE2D_CACHE).then((cache) =>
          Promise.all(
            PRECACHE_URLS.map((url) =>
              cache.add(url).catch(() => {})
            )
          )
        );
      })
    );
  }
});
