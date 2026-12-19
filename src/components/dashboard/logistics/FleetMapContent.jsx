'use client'

import {MapContainer, TileLayer, CircleMarker, Popup, ZoomControl,} from "react-leaflet";

const vehicles = [
    {
        id: 1,
        position: [51.9244, 4.4777],
        name: "Truck 14",
        route: "Rotterdam → Leipzig",
        status: "In transit",
        color: "#3B82F6",
    },
    {
        id: 2,
        position: [54.3520, 18.6466],
        name: "Truck 31",
        route: "Gdańsk → Prague",
        status: "Delayed",
        color: "#F59E0B",
    },
    {
        id: 3,
        position: [52.5200, 13.4050],
        name: "Truck 08",
        route: "Berlin → Munich",
        status: "In transit",
        color: "#3B82F6",
    },
    {
        id: 4,
        position: [48.8566, 2.3522],
        name: "Truck 22",
        route: "Paris → Brussels",
        status: "In transit",
        color: "#3B82F6",
    },
    {
        id: 5,
        position: [41.9028, 12.4964],
        name: "Truck 45",
        route: "Rome → Vienna",
        status: "In transit",
        color: "#3B82F6",
    },
    {
        id: 6,
        position: [40.4168, -3.7038],
        name: "Truck 19",
        route: "Madrid → Lyon",
        status: "In transit",
        color: "#3B82F6",
    },
    {
        id: 7,
        position: [50.0755, 14.4378],
        name: "Truck 27",
        route: "Prague → Warsaw",
        status: "In transit",
        color: "#3B82F6",
    },
    {
        id: 8,
        position: [47.3769, 8.5417],
        name: "Truck 36",
        route: "Zurich → Milan",
        status: "In transit",
        color: "#3B82F6",
    },
    {
        id: 9,
        position: [45.4642, 9.1900],
        name: "Truck 52",
        route: "Milan → Budapest",
        status: "Delayed",
        color: "#F59E0B",
    },
];

export default function FleetMapContent() {
    return (
        <MapContainer
            center={[49, 12]}
            zoom={4}
            minZoom={2}
            maxZoom={12}
            scrollWheelZoom
            zoomControl={false}
            style={{
                height: "420px",
                width: "100%",
                borderRadius: "16px",
                zIndex: 0,
            }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <ZoomControl position="bottomright" />

            {vehicles.map((vehicle) => (
                <CircleMarker
                    key={vehicle.id}
                    center={vehicle.position}
                    radius={7}
                    pathOptions={{
                        color: "#FFFFFF",
                        weight: 2,
                        fillColor: vehicle.color,
                        fillOpacity: 1,
                    }}
                >
                    <Popup>
                        <div style={{ minWidth: "170px" }}>
                            <strong>
                                {vehicle.name} · {vehicle.route}
                            </strong>

                            <div
                                style={{
                                    marginTop: "6px",
                                    color: vehicle.color,
                                    fontWeight: 600,
                                }}
                            >
                                {vehicle.status}
                            </div>
                        </div>
                    </Popup>
                </CircleMarker>
            ))}
        </MapContainer>
    )
}
