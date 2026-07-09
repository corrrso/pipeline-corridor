"use client";

import { useRef, useCallback, useState } from "react";
import MapGL, {
  Source,
  Layer,
  NavigationControl,
  MapRef,
} from "react-map-gl/maplibre";
import type { GeoJSON } from "geojson";

const BASEMAP =
  "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

const INITIAL_VIEW = {
  longitude: -2.45,
  latitude: 53.22,
  zoom: typeof window !== "undefined" && window.innerWidth < 768 ? 7.5 : 9,
};

export default function Map() {
  const mapRef = useRef<MapRef>(null);
  const [corridor, setCorridor] = useState<GeoJSON | null>(null);

  const onMapLoad = useCallback(async () => {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/data/corridor.geojson`,
    );
    const data = await response.json();
    setCorridor(data);
  }, []);

  return (
    <div className="relative w-full h-full">
      <MapGL
        ref={mapRef}
        initialViewState={INITIAL_VIEW}
        style={{ width: "100%", height: "100%" }}
        mapStyle={BASEMAP}
        onLoad={onMapLoad}
      >
        <NavigationControl position="top-right" />

        {corridor && (
          <Source id="corridor" type="geojson" data={corridor}>
            <Layer
              id="corridor-fill"
              type="fill"
              paint={{ "fill-color": "#FDC700", "fill-opacity": 0.4 }}
            />
            <Layer
              id="corridor-line"
              type="line"
              paint={{
                "line-color": "#FDC700",
                "line-opacity": 0.8,
                "line-width": 2,
              }}
            />
          </Source>
        )}
      </MapGL>
    </div>
  );
}
