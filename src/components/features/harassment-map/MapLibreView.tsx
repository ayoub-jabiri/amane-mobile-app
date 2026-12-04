import {
  Camera,
  GeoJSONSource,
  Layer,
  Map,
  Marker,
  type CameraRef,
  type GeoJSONSourceRef,
} from "@maplibre/maplibre-react-native";
import { useImperativeHandle, useRef, useState, type Ref } from "react";
import { StyleSheet, View } from "react-native";
import { MAP_CLUSTER_MAX_ZOOM, MAP_CLUSTER_RADIUS, MAP_MAX_ZOOM, MAP_MIN_ZOOM } from "@/lib/constants";
import { MOROCCO_BBOX, MOROCCO_MAX_BOUNDS } from "@/lib/geo/morocco";
import { bandColors, bandRank, colors } from "@/theme";
import type { AmaneMapHandle, AmaneMapProps } from "./types";
import { mapStyleFor } from "./mapStyle";

/** First label layer of the bundled style: our layers go below it, so city names are never covered. */
const LABELS_BEFORE = "label_other";

const rankColor = (input: unknown) => [
  "match",
  input,
  1,
  bandColors["1-2"],
  2,
  bandColors["3-5"],
  3,
  bandColors["6-10"],
  bandColors["11+"],
];
const rankRadius = (input: unknown) => ["match", input, 1, 12, 2, 15, 3, 20, 26];
const rankLabel = (input: unknown) => ["match", input, 1, "1-2", 2, "3-5", 3, "6-10", "11+"];
const rankText = (input: unknown) => ["match", input, 4, colors.white, colors.ink];

/* The style-spec expression types are too strict for these generic builders; the shapes match the spec. */
type Expr = any;

const cellsLayers = (selectedCellId: string | null | undefined) => {
  const clusterRank: Expr = ["get", "maxRank"];
  const pointRank: Expr = ["get", "bandRank"];
  const selected: Expr = ["==", ["get", "cellId"], selectedCellId ?? ""];
  return {
    clusterCircle: {
      "circle-color": rankColor(clusterRank),
      "circle-radius": ["+", rankRadius(clusterRank), 6],
      "circle-opacity": 0.9,
      "circle-stroke-color": colors.white,
      "circle-stroke-width": 3,
    } as Expr,
    clusterLabel: {
      "text-field": rankLabel(clusterRank),
      "text-font": ["Noto Sans Bold"],
      "text-size": 13,
      "text-allow-overlap": true,
      "text-ignore-placement": true,
    } as Expr,
    clusterLabelPaint: { "text-color": rankText(clusterRank) } as Expr,
    pointCircle: {
      "circle-color": rankColor(pointRank),
      "circle-radius": rankRadius(pointRank),
      "circle-opacity": 0.9,
      "circle-stroke-color": ["case", selected, colors.navy, colors.white],
      "circle-stroke-width": ["case", selected, 4, 2],
    } as Expr,
    pointLabel: {
      "text-field": rankLabel(pointRank),
      "text-font": ["Noto Sans Bold"],
      "text-size": 11,
      "text-allow-overlap": true,
      "text-ignore-placement": true,
    } as Expr,
    pointLabelPaint: { "text-color": rankText(pointRank) } as Expr,
  };
};

export function MapLibreView({
  locale,
  cells,
  selectedCellId,
  onPressCell,
  places,
  selectedPlaceId,
  onPressPlace,
  pin,
  onPressMap,
  userLocation,
  interactive = true,
  onLoadError,
  accessibilityLabel,
  ref,
}: AmaneMapProps & { ref?: Ref<AmaneMapHandle> }) {
  const camera = useRef<CameraRef>(null);
  const cellSource = useRef<GeoJSONSourceRef>(null);
  // Opens on an existing pin (e.g. "Report here"), otherwise on the whole country.
  const [initialViewState] = useState(() =>
    pin
      ? { center: [pin.lng, pin.lat] as [number, number], zoom: 14 }
      : { bounds: MOROCCO_BBOX, padding: { top: 16, right: 16, bottom: 16, left: 16 } },
  );

  useImperativeHandle(ref, () => ({
    flyTo: (lat, lng, zoom = 12) => camera.current?.flyTo({ center: [lng, lat], zoom, duration: 900 }),
    resetView: () => camera.current?.fitBounds(MOROCCO_BBOX, { padding: { top: 24, right: 24, bottom: 24, left: 24 }, duration: 700 }),
  }));

  const cellData: GeoJSON.FeatureCollection = {
    type: "FeatureCollection",
    features: (cells ?? []).map((cell) => ({
      type: "Feature",
      id: cell.cellId,
      geometry: { type: "Point", coordinates: [cell.centerLng, cell.centerLat] },
      properties: { cellId: cell.cellId, bandRank: bandRank[cell.band] },
    })),
  };

  const placeData: GeoJSON.FeatureCollection = {
    type: "FeatureCollection",
    features: (places ?? []).map((place) => ({
      type: "Feature",
      id: place.id,
      geometry: { type: "Point", coordinates: [place.lng, place.lat] },
      properties: { placeId: place.id, selected: place.id === selectedPlaceId },
    })),
  };

  const layers = cellsLayers(selectedCellId);

  return (
    <View style={styles.fill} accessible={!interactive} accessibilityLabel={accessibilityLabel}>
      <Map
        style={styles.fill}
        mapStyle={mapStyleFor(locale)}
        attribution
        attributionPosition={{ bottom: 8, right: 8 }}
        logo={false}
        compass={false}
        touchRotate={false}
        touchPitch={false}
        dragPan={interactive}
        touchZoom={interactive}
        doubleTapZoom={interactive}
        onDidFailLoadingMap={onLoadError}
        onPress={(event) => {
          if (!onPressMap) return;
          const [lng, lat] = event.nativeEvent.lngLat;
          onPressMap(lat, lng);
        }}
      >
        <Camera
          ref={camera}
          initialViewState={initialViewState}
          minZoom={MAP_MIN_ZOOM}
          maxZoom={MAP_MAX_ZOOM}
          maxBounds={MOROCCO_MAX_BOUNDS}
        />

        {cells ? (
          <GeoJSONSource
            id="amane-cells"
            ref={cellSource}
            data={cellData}
            cluster
            clusterRadius={MAP_CLUSTER_RADIUS}
            clusterMaxZoom={MAP_CLUSTER_MAX_ZOOM}
            clusterProperties={{ maxRank: ["max", ["get", "bandRank"]] }}
            onPress={async (event) => {
              const feature = event.nativeEvent.features[0];
              if (!feature) return;
              event.stopPropagation();
              const props = feature.properties ?? {};
              if (props.cluster && feature.geometry.type === "Point") {
                const [lng, lat] = feature.geometry.coordinates;
                const zoom = await cellSource.current?.getClusterExpansionZoom(Number(props.cluster_id));
                camera.current?.flyTo({ center: [lng, lat], zoom: Math.min((zoom ?? 10) + 0.5, MAP_MAX_ZOOM), duration: 700 });
                return;
              }
              const cell = cells.find((item) => item.cellId === props.cellId);
              if (cell) onPressCell?.(cell);
            }}
          >
            <Layer id="amane-clusters" type="circle" beforeId={LABELS_BEFORE} filter={["has", "point_count"]} paint={layers.clusterCircle} />
            <Layer
              id="amane-cluster-labels"
              type="symbol"
              beforeId={LABELS_BEFORE}
              filter={["has", "point_count"]}
              layout={layers.clusterLabel}
              paint={layers.clusterLabelPaint}
            />
            <Layer id="amane-cells" type="circle" beforeId={LABELS_BEFORE} filter={["!", ["has", "point_count"]]} paint={layers.pointCircle} />
            <Layer
              id="amane-cell-labels"
              type="symbol"
              beforeId={LABELS_BEFORE}
              filter={["!", ["has", "point_count"]]}
              layout={layers.pointLabel}
              paint={layers.pointLabelPaint}
            />
          </GeoJSONSource>
        ) : null}

        {places ? (
          <GeoJSONSource
            id="amane-places"
            data={placeData}
            onPress={(event) => {
              const feature = event.nativeEvent.features[0];
              if (!feature) return;
              event.stopPropagation();
              onPressPlace?.(String(feature.properties?.placeId));
            }}
          >
            <Layer
              id="amane-place-dots"
              type="circle"
              beforeId={LABELS_BEFORE}
              paint={{
                "circle-color": ["case", ["get", "selected"], colors.orange, colors.navy],
                "circle-radius": ["case", ["get", "selected"], 11, 8],
                "circle-stroke-color": colors.white,
                "circle-stroke-width": 2,
              }}
            />
          </GeoJSONSource>
        ) : null}

        {pin ? (
          <Marker lngLat={[pin.lng, pin.lat]} anchor="bottom">
            <View style={styles.pin} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
              <View style={styles.pinHead} />
              <View style={styles.pinTail} />
            </View>
          </Marker>
        ) : null}

        {userLocation ? (
          <Marker lngLat={[userLocation.lng, userLocation.lat]} anchor="center">
            <View style={styles.user} />
          </Marker>
        ) : null}
      </Map>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  pin: { alignItems: "center" },
  pinHead: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.orange,
    borderWidth: 4,
    borderColor: colors.white,
  },
  pinTail: { width: 4, height: 12, backgroundColor: colors.navyDark, borderRadius: 2, marginTop: -2 },
  user: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#1A73E8",
    borderWidth: 3,
    borderColor: colors.white,
  },
});
