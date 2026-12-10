const CACHE = "gilakira-v8";
/** Replaced at build time with every file in dist, so each calculator chunk is cached on the first visit. */
const PRECACHE = ["./assets/BriefPage-Dba2aHj0.js","./assets/DateField-DT3U-Iz1.js","./assets/DeskPages-DeN-IuA8.js","./assets/GlossaryPage-BITn8Y6K.js","./assets/HomePage-BtRQKxoV.js","./assets/IndustrialPages-AlRR3rHk.js","./assets/InvestPages-CQwevtJZ.js","./assets/LawPages-BarBI7Wc.js","./assets/LegalPage-CaZWlUJl.js","./assets/LoanPage-fSPSRevx.js","./assets/OtherPage-q0Nv-U7t.js","./assets/RatesPage-DifGskKV.js","./assets/RefinancePage-D891nTvx.js","./assets/RentPage-PLPGNRPR.js","./assets/ReportPage-DsDWpnC3.js","./assets/RpgtPage-IRRxql7K.js","./assets/Scenarios-RDnZh9Dk.js","./assets/SellPage-Ck6Es43N.js","./assets/StampPage-BM6YASLN.js","./assets/TradePages-D4InO-d-.js","./assets/TransactionSheet-bIryzoyh.js","./assets/UseIn-tiRADfw5.js","./assets/agentCommission-yie3CCIJ.js","./assets/amortisation-B_Egrxjs.js","./assets/amountWords-VsIe-Zzv.js","./assets/area-C0QKqPhe.js","./assets/dates-Cp7ALld_.js","./assets/deal-h8gnpGk4.js","./assets/download-CnVTnQGx.js","./assets/dsr-Dlaonwn8.js","./assets/entryCost-H4ghJZie.js","./assets/exportBrief-S6sB2j2p.js","./assets/html2canvas-vDw17Dye.js","./assets/incidental-Cn2bW_s3.js","./assets/index-Cg_ooXMN.css","./assets/index-lRVQCZeH.js","./assets/index.es-DqfXGD0P.js","./assets/industrial-BS_v9ztr.js","./assets/invest-6bnTnrFc.js","./assets/manrope-latin-400-normal-8tf8FM3T.woff","./assets/manrope-latin-400-normal-PaqtzbVb.woff2","./assets/manrope-latin-500-normal-BYYD-dBL.woff2","./assets/manrope-latin-500-normal-DMZssgOp.woff","./assets/manrope-latin-600-normal-4f0koTD-.woff2","./assets/manrope-latin-600-normal-BqgrALkZ.woff","./assets/money-FSezowKT.js","./assets/msg-DPz44FEO.js","./assets/noto-sans-sc-chinese-simplified-400-normal-Ba7eOkfT.woff2","./assets/noto-sans-sc-chinese-simplified-400-normal-CN8EQoOj.woff","./assets/noto-sans-sc-chinese-simplified-600-normal-BZjJ-uhR.woff","./assets/noto-sans-sc-chinese-simplified-600-normal-CI4uXaOp.woff2","./assets/playfair-display-latin-500-normal-BScSeVwi.woff","./assets/playfair-display-latin-500-normal-DIxvyhka.woff2","./assets/playfair-display-latin-600-normal-CZLGqjJe.woff2","./assets/playfair-display-latin-600-normal-CxxueQ0Z.woff","./assets/proceeds-Bex9GVFd.js","./assets/purify.es-BQJV6A36.js","./assets/rebate-Bz1dG4TU.js","./assets/refinance-DhS0S3b9.js","./assets/rentalIncomeTax-DB59ND_r.js","./assets/rpgt-BVqyIzSl.js","./assets/sro-CMC5Bf9n.js","./assets/stampDuty-C9UBnPYx.js","./assets/ui-BRLRt3Jw.js","./assets/valuationFee-HicVcPQj.js","./favicon.svg","./icon-192.png","./icon-512.png","./icons.svg","./index.html","./manifest.webmanifest","./robots.txt","./sitemap.xml","./sw.js"];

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
