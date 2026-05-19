import React, { useMemo } from "react";
import { StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

export type MapMarker = {
  lat: number;
  lon: number;
  title?: string;
  color?: string;
};

type Props = {
  apiKey: string;
  center: {
    lat: number;
    lon: number;
  };
  zoom?: number;
  markers?: MapMarker[];
  onMapPress?: (coords: { lat: number; lon: number }) => void;
  style?: any;
};

export default function YandexMap({
  apiKey,
  center,
  zoom = 12,
  markers = [],
  onMapPress,
  style,
}: Props) {
  const html = useMemo(() => {
    const markersJson = JSON.stringify(markers);

    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />

  <script src="https://api-maps.yandex.ru/2.1/?apikey=${apiKey}&lang=ru_RU"></script>

  <style>
    html, body, #map {
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      overflow: hidden;
    }
  </style>
</head>

<body>
  <div id="map"></div>

  <script>
    function sendMessage(data) {
      window.ReactNativeWebView.postMessage(JSON.stringify(data));
    }

    ymaps.ready(function () {
      try {
        var map = new ymaps.Map("map", {
          center: [${center.lat}, ${center.lon}],
          zoom: ${zoom},
          controls: ["zoomControl"]
        });

        var markers = ${markersJson};

        markers.forEach(function(marker) {
          var placemark = new ymaps.Placemark(
            [marker.lat, marker.lon],
            {
              balloonContent: marker.title || "Точка"
            },
            {
              preset: "islands#redIcon"
            }
          );

          map.geoObjects.add(placemark);
        });

        map.events.add("click", function (e) {
          var coords = e.get("coords");

          sendMessage({
            type: "press",
            lat: coords[0],
            lon: coords[1]
          });
        });

        sendMessage({
          type: "loaded"
        });
      } catch (e) {
        sendMessage({
          type: "error",
          message: e.message
        });
      }
    });
  </script>
</body>
</html>
`;
  }, [apiKey, center.lat, center.lon, zoom, markers]);

  const handleMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);

      if (data.type === "press") {
        onMapPress?.({
          lat: data.lat,
          lon: data.lon,
        });
      }

      if (data.type === "error") {
        console.log("[YandexMap error]", data.message);
      }

      if (data.type === "loaded") {
        console.log("[YandexMap] loaded");
      }
    } catch (error) {
      console.log("[YandexMap parse error]", error);
    }
  };

  return (
    <WebView
      originWhitelist={["*"]}
      source={{ html }}
      javaScriptEnabled={true}
      domStorageEnabled={true}
      mixedContentMode="always"
      allowFileAccess={true}
      allowUniversalAccessFromFileURLs={true}
      onMessage={handleMessage}
      style={[styles.webview, style]}
    />
  );
}

const styles = StyleSheet.create({
  webview: {
    flex: 1,
    backgroundColor: "#fff",
  },
});