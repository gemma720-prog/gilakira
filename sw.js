const CACHE = "gilakira-v8";
/** Replaced at build time with every file in dist, so each calculator chunk is cached on the first visit. */
const PRECACHE = ["./assets/BriefPage-BLyp7pbb.js","./assets/DateField-X8aMgRr_.js","./assets/DeskPages-CKCIjwkF.js","./assets/GlossaryPage-DjjeMJPD.js","./assets/HomePage-z77jAhPB.js","./assets/InvestPages-BmB4wgHP.js","./assets/LawPages-78c_G8yw.js","./assets/LegalPage-C4Ume3Rl.js","./assets/LoanPage-CuF4PoBp.js","./assets/OtherPage-dGOIKpJN.js","./assets/RatesPage-BYqt_dEl.js","./assets/RefinancePage-Ej2FNx4J.js","./assets/RentPage-CHWMuCgM.js","./assets/ReportPage-CzM-Qkis.js","./assets/RpgtPage-U4rAjReN.js","./assets/Scenarios-CUSi6XEI.js","./assets/SellPage-CkNhi47U.js","./assets/StampPage-PjPO8Fne.js","./assets/TradePages-Cr-lP6w_.js","./assets/TransactionSheet-ENu79fve.js","./assets/UseIn-C8bmAiKQ.js","./assets/agentCommission-CyymXytU.js","./assets/amountWords-Ba3RUtSM.js","./assets/dates-Cp7ALld_.js","./assets/deal-D4AoYvdl.js","./assets/download-D9vpUzR0.js","./assets/entryCost-BeOhvnMM.js","./assets/exportBrief-CmTuNTWD.js","./assets/html2canvas-C7EkeOvq.js","./assets/incidental-B7X8483a.js","./assets/index-BQq6UOul.css","./assets/index-CYzQe9uQ.js","./assets/index.es-BSyghvjd.js","./assets/invest-I3AtG0zb.js","./assets/manrope-latin-400-normal-8tf8FM3T.woff","./assets/manrope-latin-400-normal-PaqtzbVb.woff2","./assets/manrope-latin-500-normal-BYYD-dBL.woff2","./assets/manrope-latin-500-normal-DMZssgOp.woff","./assets/manrope-latin-600-normal-4f0koTD-.woff2","./assets/manrope-latin-600-normal-BqgrALkZ.woff","./assets/msg-umgbWH4c.js","./assets/noto-sans-sc-chinese-simplified-400-normal-Ba7eOkfT.woff2","./assets/noto-sans-sc-chinese-simplified-400-normal-CN8EQoOj.woff","./assets/noto-sans-sc-chinese-simplified-600-normal-BZjJ-uhR.woff","./assets/noto-sans-sc-chinese-simplified-600-normal-CI4uXaOp.woff2","./assets/playfair-display-latin-500-normal-BScSeVwi.woff","./assets/playfair-display-latin-500-normal-DIxvyhka.woff2","./assets/playfair-display-latin-600-normal-CZLGqjJe.woff2","./assets/playfair-display-latin-600-normal-CxxueQ0Z.woff","./assets/proceeds-B4i6PXRp.js","./assets/purify.es-BQJV6A36.js","./assets/rebate-CGhHBURW.js","./assets/refinance-Hbph2Z7n.js","./assets/rentalIncomeTax-DDW_Oymm.js","./assets/rpgt-Bs58HW9Q.js","./assets/sro-ySTQcCpW.js","./assets/stampDuty-umUVq9dY.js","./assets/ui-CLK5K7Jc.js","./assets/valuationFee-DewpZDd9.js","./favicon.svg","./icon-192.png","./icon-512.png","./icons.svg","./index.html","./manifest.webmanifest","./robots.txt","./sitemap.xml","./sw.js"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(["./", "./index.html", ...PRECACHE.filter((url) => url !== "./index.html" && url !== "./sw.js")])),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => undefined);
        }
        return response;
      })
      .catch(() =>
        caches.match(request).then((cached) => {
          if (cached) return cached;
          if (request.mode === "navigate") return caches.match("./index.html");
          return caches.match("./index.html");
        }),
      ),
  );
});
