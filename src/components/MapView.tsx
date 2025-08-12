import React, { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { MapPin, Navigation, Clock, LocateFixed } from "lucide-react";

const DEFAULT_CENTER: [number, number] = [72.8777, 19.076]; // Mumbai fallback

const DEFAULT_MAPBOX_TOKEN = "pk.eyJ1Ijoic2F0aGlzaDEyIiwiYSI6ImNtZThhZDB2NDBmMTUya3IzcG04dDB0MHMifQ.iN-M8O6fCK9Vm2vBTee5uA";

export const MapView = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [token, setToken] = useState<string>(() =>
    localStorage.getItem("MAPBOX_PUBLIC_TOKEN") || DEFAULT_MAPBOX_TOKEN
  );
  const [pendingToken, setPendingToken] = useState<string>(token);
  const [userPos, setUserPos] = useState<[number, number] | null>(null);
  const [bunkPos, setBunkPos] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (!mapContainer.current || !token) return;

    mapboxgl.accessToken = token;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: DEFAULT_CENTER,
      zoom: 12,
    });

    map.addControl(new mapboxgl.NavigationControl({ visualizePitch: true }), "top-right");

    map.on("load", () => {
      // Get user location if permitted
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const lng = pos.coords.longitude;
            const lat = pos.coords.latitude;
            setUserPos([lng, lat]);
            map.jumpTo({ center: [lng, lat], zoom: 14 });

            // User marker
            new mapboxgl.Marker({ color: "#0ea5e9" }) // accent
              .setLngLat([lng, lat])
              .addTo(map);

            // Example bunk ~1km NE from user
            const bunk: [number, number] = [lng + 0.01, lat + 0.01];
            setBunkPos(bunk);
            new mapboxgl.Marker({ color: "#16a34a" }) // primary
              .setLngLat(bunk)
              .addTo(map);
          },
          () => {
            // Fallback marker at default
            new mapboxgl.Marker({ color: "#0ea5e9" })
              .setLngLat(DEFAULT_CENTER)
              .addTo(map);
            const bunk: [number, number] = [DEFAULT_CENTER[0] + 0.01, DEFAULT_CENTER[1] + 0.01];
            setBunkPos(bunk);
            new mapboxgl.Marker({ color: "#16a34a" }).setLngLat(bunk).addTo(map);
          },
          { enableHighAccuracy: true, timeout: 8000 }
        );
      }
    });

    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [token]);

  const handleSaveToken = () => {
    localStorage.setItem("MAPBOX_PUBLIC_TOKEN", pendingToken.trim());
    setToken(pendingToken.trim());
  };

  const openNavigation = () => {
    const dest = bunkPos || DEFAULT_CENTER;
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${dest[1]},${dest[0]}`,
      "_blank"
    );
  };

  const recenterToUser = () => {
    if (mapRef.current && userPos) {
      mapRef.current.easeTo({ center: userPos, zoom: 15, duration: 800 });
    }
  };

  return (
    <div className="relative w-full h-[100svh] bg-muted">
      {/* Map container */}
      <div ref={mapContainer} className="absolute inset-0" />

      {/* Token overlay (shown only when token missing) */}
      {!token && (
        <Card className="absolute top-4 left-1/2 -translate-x-1/2 z-20 w-[92%] max-w-md bg-card/95 backdrop-blur p-4 shadow-elevated">
          <p className="text-sm text-muted-foreground mb-2">
            Enter your Mapbox public token to enable the interactive map.
          </p>
          <div className="flex gap-2">
            <input
              className="flex-1 px-3 py-2 rounded-md bg-background text-foreground outline-none focus:ring-2 focus:ring-secondary"
              placeholder="pk.eyJ..."
              value={pendingToken}
              onChange={(e) => setPendingToken(e.target.value)}
            />
            <Button onClick={handleSaveToken}>Save</Button>
          </div>
        </Card>
      )}

      {/* Recenter to my location */}
      {userPos && (
        <Button
          onClick={recenterToUser}
          className="absolute top-20 right-4 z-10 bg-background text-foreground shadow-card hover:bg-muted"
          variant="outline"
          size="sm"
        >
          <LocateFixed className="w-4 h-4 mr-2" />
          My location
        </Button>
      )}

      {/* Bottom Sheet */}
      <Card className="absolute bottom-0 left-0 right-0 bg-card shadow-elevated border-none rounded-t-3xl p-6 animate-slide-in z-10">
        <div className="w-12 h-1 bg-muted-foreground/30 rounded-full mx-auto mb-4" />

        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-lg">Indian Oil Station</h3>
            <p className="text-muted-foreground text-sm">
              {userPos && bunkPos
                ? `${(
                    Math.hypot(bunkPos[0] - userPos[0], bunkPos[1] - userPos[1]) *
                    111
                  ).toFixed(1)} km away`
                : "Nearby"}
            </p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="w-3 h-3" />
              <span>8 mins</span>
            </div>
            <p className="text-xs text-primary">Light traffic</p>
          </div>
        </div>

        <Button className="w-full bg-primary hover:bg-primary-glow shadow-glow" onClick={openNavigation}>
          <Navigation className="w-4 h-4 mr-2" />
          Start Navigation
        </Button>
      </Card>

      {/* Decorative user pin when no map yet */}
      {!token && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-muted-foreground">
          <MapPin className="w-16 h-16 mx-auto mb-4 text-primary animate-fade-in" />
          <p className="text-lg font-medium">Interactive Map View</p>
          <p className="text-sm">Add a Mapbox token to view the map</p>
        </div>
      )}
    </div>
  );
};
