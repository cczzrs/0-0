export function requestGeo(request: Request) {
  const edge = (request as Request & { cf?: { city?: string; region?: string; country?: string } }).cf;
  const country = edge?.country ?? request.headers.get("cf-ipcountry");
  const regionNames = new Intl.DisplayNames(["zh-CN"], { type: "region", fallback: "none" });
  const countryName = country && /^[A-Z]{2}$/.test(country) ? regionNames.of(country) : undefined;
  const locality = [...new Set([edge?.city, edge?.region].filter(Boolean))].join(" · ");
  return [locality, countryName].filter(Boolean).join(" · ").slice(0, 80);
}
