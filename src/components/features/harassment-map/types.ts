import type { HarassmentCell, Locale } from "@/types";

export interface LatLng {
  lat: number;
  lng: number;
}

export interface MapPlace extends LatLng {
  id: string;
}

export interface AmaneMapProps {
  locale: Locale;
  /** Harassment cells, clustered by band. */
  cells?: HarassmentCell[];
  selectedCellId?: string | null;
  onPressCell?: (cell: HarassmentCell) => void;
  /** Plain dots (support services). */
  places?: MapPlace[];
  selectedPlaceId?: string | null;
  onPressPlace?: (id: string) => void;
  /** The report wizard's pin. */
  pin?: LatLng | null;
  onPressMap?: (lat: number, lng: number) => void;
  userLocation?: LatLng | null;
  /** False for previews: no gestures, announced as one image. */
  interactive?: boolean;
  onLoadError?: () => void;
  accessibilityLabel?: string;
}

export interface AmaneMapHandle {
  flyTo: (lat: number, lng: number, zoom?: number) => void;
  resetView: () => void;
}
