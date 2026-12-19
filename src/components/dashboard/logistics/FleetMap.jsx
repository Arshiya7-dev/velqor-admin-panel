'use client'

import dynamic from "next/dynamic";

const FleetMapContent = dynamic(() => import("./FleetMapContent"), {
    ssr: false,
    loading: () => (
        <div
            style={{
                height: "420px",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--mui-palette-text-secondary)",
                background: "var(--mui-palette-background-default)",
                border: "1px solid var(--mui-palette-divider)",
                borderRadius: "16px",
            }}
        >
            Loading fleet map...
        </div>
    )
})

export default function FleetMap() {
    return <FleetMapContent />;
}
