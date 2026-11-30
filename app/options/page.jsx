import V1, { metadata as v1Meta } from "../v1/page";

// The old homepage: concept V1 with the V1–V13 concept switcher. It was at `/` until the brief-applied
// homepage took that route; it lives here so the concept selector still has a front door.
// The concept pages themselves are unchanged at /v1…/v13.
export const metadata = v1Meta;

export default function Options() {
  return <V1 />;
}
