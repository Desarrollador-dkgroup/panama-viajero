export type Location = { latitude: number; longitude: number };

export type Place = {
  id: string;
  name: string;
  detail: string;
  href: string;
  location: Location | null;
};

export function toLocation(latitude: number | null, longitude: number | null): Location | null {
  return latitude === null || longitude === null ? null : { latitude, longitude };
}
