const CACHE = "gilakira-v11";
/** Replaced at build time with every file in dist, so each calculator chunk is cached on the first visit. */
const PRECACHE = ["./assets/BriefPage-DvHxgE5D.js","./assets/Charts-CJ8a4Oop.js","./assets/DateField-CBk4BO5G.js","./assets/DeskPages-325Th9EL.js","./assets/GlossaryPage-kpSF69g_.js","./assets/HomePage-DW7lruJr.js","./assets/IndustrialPages-DNZNkVBB.js","./assets/InvestPages-T7TovnyF.js","./assets/LawPages-DqwaizeO.js","./assets/LegalPage-DiDKtVKp.js","./assets/LoanPage-ZrFNkOYD.js","./assets/OffersPage-DtM-Ln-w.js","./assets/OtherPage-DmfE7aCO.js","./assets/RatesPage-CylCakEp.js","./assets/RefinancePage-De3DW1p_.js","./assets/RentPage-CQcGpUxB.js","./assets/ReportPage-B8TtQx6K.js","./assets/RpgtPage-C2VOWCE3.js","./assets/Scenarios-CYMswuNz.js","./assets/SellPage-CKvLpr9N.js","./assets/StampPage-DlG_7uv0.js","./assets/TradePages-mFTtOHTU.js","./assets/TransactionSheet-Db0EyBhy.js","./assets/UseIn-Bf791jss.js","./assets/WhatsNewPage-DSAW3XY6.js","./assets/agentCommission-BCPhfN86.js","./assets/amortisation-B_Egrxjs.js","./assets/amountWords-BfThEI-r.js","./assets/area-dzuV9FwP.js","./assets/dates-Cp7ALld_.js","./assets/deal-Cp29aiEp.js","./assets/download-CSy2LSPL.js","./assets/dsr-_AQV8En-.js","./assets/entryCost-DmT8ur_F.js","./assets/exportBrief-DdVlXizN.js","./assets/html2canvas-DKXt2M0w.js","./assets/incidental-Cc56doRc.js","./assets/index-8m9BT8pM.css","./assets/index-CMjtPMSp.js","./assets/index.es-Db2dFjAn.js","./assets/industrial-B4PMoecQ.js","./assets/invest-CM0_EqQY.js","./assets/jsx-runtime-BZi9cxqW.js","./assets/manrope-latin-400-normal-8tf8FM3T.woff","./assets/manrope-latin-400-normal-PaqtzbVb.woff2","./assets/manrope-latin-500-normal-BYYD-dBL.woff2","./assets/manrope-latin-500-normal-DMZssgOp.woff","./assets/manrope-latin-600-normal-4f0koTD-.woff2","./assets/manrope-latin-600-normal-BqgrALkZ.woff","./assets/money-FSezowKT.js","./assets/ms-MwD3Ylqa.js","./assets/msg-DPz44FEO.js","./assets/offers-BtSLHKPk.js","./assets/playfair-display-latin-500-normal-BScSeVwi.woff","./assets/playfair-display-latin-500-normal-DIxvyhka.woff2","./assets/playfair-display-latin-600-normal-CZLGqjJe.woff2","./assets/playfair-display-latin-600-normal-CxxueQ0Z.woff","./assets/preload-helper-DclECHGd.js","./assets/proceeds-Bex9GVFd.js","./assets/purify.es-BQJV6A36.js","./assets/rates-ZBir3dwK.js","./assets/rebate-_fTAHQ87.js","./assets/refinance-IIiVFCXE.js","./assets/rentalIncomeTax-RTOfIdnN.js","./assets/rolldown-runtime-WkwZ5CU-.js","./assets/rpgt-DTcRGhGk.js","./assets/sro-BDFNQ_uM.js","./assets/stampDuty-BIInc6eE.js","./assets/ui-CoYQYV00.js","./assets/valuationFee-CBAca528.js","./assets/zh-Dcgs5UgR.js","./favicon.svg","./icon-192.png","./icon-512.png","./icons.svg","./index.html","./manifest.webmanifest","./robots.txt","./sitemap.xml","./sw.js"];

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
