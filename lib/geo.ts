export function requestGeo(request: Request) {
  const edge = (request as Request & { cf?: { city?: string; country?: string } }).cf;
  const country = edge?.country ?? request.headers.get("cf-ipcountry");
  const regionNames = new Intl.DisplayNames(["zh-CN"], { type: "region", fallback: "none" });
  const countryName = country && /^[A-Z]{2}$/.test(country) ? regionNames.of(country) : undefined;
  return [countryName, edge?.city?.trim()].filter(Boolean).join(" · ").slice(0, 80);
}
