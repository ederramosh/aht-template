"use client";

import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const TELUS = {
    purple: "#4B286D",
    green: "#B2B9BF",
    accessibleGreen: "#2B8000",
    thunder: "#2C2E30",
    charcoal: "#54595F",
    cloud: "#B2B9BF",
    mystic: "#E3E6E8",
    white: "#FFFFFF",
};

const TARGET = 430;

const months = [
    { label: "May", value: 421 },
    { label: "April", value: 429 },
    { label: "March", value: 449 },
];

// Cuanto más cerca del target, mejor. Invertimos: 100% = en target o mejor.
const toPercent = (val: any) =>
    Math.min(100, Math.round((TARGET / val) * 100));

const series = months.map((m) => toPercent(m.value));
const labels = months.map((m) => `${m.label} — ${m.value} `);

export default function AHTRadialBar() {
    const options: ApexOptions = {
        chart: {
            type: "radialBar",
            background: "transparent",
            toolbar: { show: false },
        },
        // 1. PADDING NEGATIVO PARA ELIMINAR EL ESPACIO VACÍO
        grid: {
            padding: {
                top: 0,
                bottom: 25, // ← Esto recorta el lienzo. Ajusta este número (ej. -100 a -150) según se vea en tu pantalla.
                left: 0,
                right: 0
            }
        },
        plotOptions: {
            radialBar: {
                offsetY: 20, // ← Te ayuda a bajar un poco el gráfico para centrarlo mejor
                startAngle: -90,
                endAngle: 90, // ← Arco perfecto de 180° (de izquierda a derecha)
                hollow: {
                    margin: 0,
                    size: "20%",
                    background: "transparent",
                },
                track: {
                    background: "#E3E6E8",
                    strokeWidth: "97%",
                    margin: 6,
                    opacity: 0.4,
                },
                dataLabels: {
                    name: {
                        fontSize: "13px",
                        fontFamily: "Helvetica, Arial, sans-serif",
                        color: TELUS.charcoal,
                        offsetY: -8,
                    },
                    value: {
                        fontSize: "22px",
                        fontFamily: "Helvetica, Arial, sans-serif",
                        fontWeight: 700,
                        color: TELUS.thunder,
                        offsetY: 8,
                        formatter: (val: any) => `${val}%`,
                    },
                    total: {
                        show: true,
                        label: "Target",
                        fontSize: "13px",
                        fontFamily: "Helvetica, Arial, sans-serif",
                        color: TELUS.charcoal,
                        formatter: () => `${TARGET} `,
                    },
                },
            },
        },
        // Verde para quien está más cerca, morado para el más alejado
        colors: [TELUS.accessibleGreen, TELUS.purple, TELUS.green],
        labels,
        legend: {
            show: false,
            floating: true,
            fontSize: "13px",
            fontFamily: "Helvetica, Arial, sans-serif",
            position: "bottom",
            offsetX: 0,
            offsetY: 8,
            labels: {
                useSeriesColors: true,
            },
            markers: {
                size: 8,
            },
            itemMargin: {
                horizontal: 12,
                vertical: 12,
            },
        },
        fill: {
            type: "solid",
        },
        stroke: {
            lineCap: "round",
        },
        tooltip: {
            enabled: true,
            y: {
                formatter: (val: any, { seriesIndex }: any) => {
                    const m = months[seriesIndex];
                    return `${m.value} — ${val}% del target (${TARGET})`;
                },
            },
        },
        theme: {
            mode: "light",
        },
    };

    return (
        <div
            style={{
                background: TELUS.white,
                borderRadius: "12px",
                padding: "24px",
                maxWidth: "480px",
                margin: "auto",
                boxShadow: "0 1px 4px rgba(44,46,48,0.10)",
                fontFamily: "Helvetica, Arial, sans-serif",
            }}
        >
            {/* Chart */}
            <Chart
                type="radialBar"
                series={series}
                options={options}
                height={360}
            />

            {/* Detalle por mes */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "8px",
                    marginTop: "8px",
                }}
            >
                {/* 1. Usamos [...months].reverse() para voltear el orden solo aquí abajo */}
                {[...months].reverse().map((m, i) => {
                    // 2. Invertimos también los colores para que sigan haciendo "match" con el gráfico
                    // Orden original: [accessibleGreen, purple, green] (Abril, Marzo, Febrero)
                    // Nuevo orden: [green, purple, accessibleGreen] (Febrero, Marzo, Abril)
                    const displayColors = [TELUS.green, TELUS.purple, TELUS.accessibleGreen];
                    const delta = m.value - TARGET;
                    
                    return (
                        <div
                            key={m.label}
                            style={{
                                flex: 1,
                                borderTop: `3px solid ${displayColors[i]}`,
                                paddingTop: "8px",
                            }}
                        >
                            <p
                                style={{
                                    margin: 0,
                                    fontSize: "11px",
                                    color: TELUS.charcoal,
                                    fontWeight: 600,
                                    textAlign: "center",
                                }}
                            >
                                {m.label}
                            </p>
                            <p
                                style={{
                                    margin: "2px 0 0",
                                    fontSize: "18px",
                                    fontWeight: 700,
                                    color: TELUS.thunder,
                                    textAlign: "center",
                                }}
                            >
                                {m.value}
                                <span style={{ fontSize: "11px", fontWeight: 400, color: TELUS.charcoal }}></span>
                            </p>
                            <p
                                style={{
                                    margin: "2px 0 0",
                                    fontSize: "11px",
                                    color: delta > 0 ? "#A32D2D" : TELUS.accessibleGreen,
                                    textAlign: "center",
                                }}
                            >
                                {delta > 0 ? `+${delta}` : delta} vs target
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}