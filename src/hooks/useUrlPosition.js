import { useSearchParams } from "react-router-dom";

// This hook get the lat & lng query string value in the URL Tab and return them.

export function useUrlPosition() {
  const [searchParams] = useSearchParams();
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");

  return [lat, lng];
}
