import { useMemo, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import { URV_BLOCO1, DEFAULT_ZOOM } from '../config/coords'

function MapURV() {
  const [tileError, setTileError] = useState<boolean>(false)

  // Ícone do marcador como DivIcon para evitar dependência de imagens locais
  const unirvIcon = useMemo(
    () =>
      L.divIcon({
        className: 'unirv-marker',
        html: '<div class="marker-dot" title="UniRV – Bloco 1"></div>',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12],
      }),
    []
  )

  return (
    <div className="map-wrapper">
      {tileError && (
        <div className="map-error" role="alert">
          Falha ao carregar os tiles do mapa. Verifique sua conexão e tente novamente.
        </div>
      )}
      <MapContainer
        center={[URV_BLOCO1.lat, URV_BLOCO1.lng]}
        zoom={DEFAULT_ZOOM}
        scrollWheelZoom
        className="map-container"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
          eventHandlers={{
            tileerror: () => setTileError(true),
          }}
        />

        <Marker position={[URV_BLOCO1.lat, URV_BLOCO1.lng]} icon={unirvIcon}>
          <Popup>
            UniRV – Bloco 1<br />
            Fazenda Fontes do Saber, Rio Verde - GO
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}

export default MapURV