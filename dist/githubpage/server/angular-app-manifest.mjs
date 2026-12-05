
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  baseHref: "/nondairyqween/",
  criticalCssPlans: [[1,"/styles-5INURTSO.css",0,[],[],[]]],
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/nondairyqween"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    "index.csr.html": {size: 449, hash: "44ecc95b2f8cf55d", text: () => import("./assets-chunks/index.csr.html.mjs").then(m => m.default)},
    "index.server.html": {size: 962, hash: "19a3e59396128762", text: () => import("./assets-chunks/index.server.html.mjs").then(m => m.default)},
    "index.html": {size: 22053, hash: "858197235f635e62", text: () => import("./assets-chunks/index.html.mjs").then(m => m.default)}
  },
};
