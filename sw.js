// ইন্টারনেট ছাড়া অ্যাপ খোলার জন্য
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open("khata").then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
