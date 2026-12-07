export type RouteKey = "method" | "trainingTypes" | "createSchedule"

export const ROUTE_SLUGS: Record<RouteKey, string> = {
  method: "onze-methode",
  trainingTypes: "trainingsvormen",
  createSchedule: "schema-maken",
}

/** The paths of the content pages, e.g. `{ method: "/onze-methode", … }`. */
export const ROUTES: Record<RouteKey, string> = {
  method: `/${ROUTE_SLUGS.method}`,
  trainingTypes: `/${ROUTE_SLUGS.trainingTypes}`,
  createSchedule: `/${ROUTE_SLUGS.createSchedule}`,
}

/** The page for a slug, or null when no page has that slug. */
export function getRouteKey(slug: string): RouteKey | null {
  const match = (Object.entries(ROUTE_SLUGS) as Array<[RouteKey, string]>).find(
    ([, routeSlug]) => routeSlug === slug,
  )
  return match?.[0] ?? null
}
