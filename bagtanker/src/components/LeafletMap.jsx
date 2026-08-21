import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export function LeafletMap() {
  const mapElement = useRef(null)
  useEffect(() => {
    if (!mapElement.current) return undefined
    const map = L.map(mapElement.current, { scrollWheelZoom: false })
      .setView([57.0274, 9.95], 14)
    const tiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors', maxZoom: 19 })
    tiles.addTo(map)
    L.marker([57.0274, 9.95])
      .addTo(map)
      .bindPopup('<strong>Bagtanker</strong><br>Øster Uttrupvej 1, 9000 Aalborg')
      .openPopup()
    requestAnimationFrame(() => map.invalidateSize())
    return () => map.remove()
  }, [])
  return <div className="leaflet-map" ref={mapElement} aria-label="Kort over Bagtanker i Aalborg" />
}
