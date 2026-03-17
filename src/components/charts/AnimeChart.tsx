import { useMemo, useRef } from "react";
import { Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Title, // Added Title
  type ChartOptions,
} from "chart.js";

import zoomPlugin from "chartjs-plugin-zoom";

import { flattenEpisodes } from "../../utils/flatten";
import { smoothRatings } from "../../utils/smoothing";
import { toTitleCase } from "../../utils/format"; // Added toTitleCase

import type { AnimeData } from "../../types/anime";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Title, // Registered Title
  zoomPlugin,
);

type Props = {
  data: AnimeData;
  selectedAnime: string[];
  colors: Record<string, string>;
  mode: string;
  smoothMode: boolean;
  smoothWindow: number;
};

export default function AnimeChart({
  data,
  selectedAnime,
  colors,
  mode,
  smoothMode,
  smoothWindow,
}: Props) {
  if (!data || Object.keys(data).length === 0) {
    return null;
  }

  const chartRef = useRef<any>(null); // Added chartRef

  const chartData = useMemo(() => {
    const datasets = selectedAnime
      .filter((anime) => data[anime])
      .map((anime) => {
        const flattened = flattenEpisodes(data[anime]);
        const ratings = flattened.map((f) => f.rating);

        let points;

        // ---------- smoothing ----------

        if (smoothMode) {
          points = smoothRatings(ratings, smoothWindow);
        } else {
          points = ratings.map((r, i) => ({
            x: i + 1,
            y: r,
          }));
        }

        // ---------- percent mode ----------

        if (mode === "percent") {
          const total = ratings.length;

          points = points.map((p) => ({
            x: (p.x / total) * 100,
            y: p.y,
          }));
        }

        return {
          label: toTitleCase(anime), // Changed to toTitleCase
          data: points,
          borderColor: colors?.[anime] || "#ffffff",
          backgroundColor: colors?.[anime] || "#ffffff",
          borderWidth: 2,
          tension: smoothMode ? 0.35 : 0, 
          pointRadius: smoothMode ? 3 : 1, 
          pointHoverRadius: 6, 
          fill: false,
        };
      });
    return { datasets };
  }, [selectedAnime, data, colors, mode, smoothMode, smoothWindow]); 

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,

    animation: false,

    parsing: false,

    interaction: {
      mode: "nearest",
      axis: "x",
      intersect: false,
    },

    scales: {
      x: {
        type: "linear",

        title: {
          display: true,
          text: mode === "percent" ? "Progress (%)" : "Episode",
          color: "#e2e8f0", // Added color
          font: { family: "'Outfit', sans-serif" }, // Added font
        },
        ticks: {
          color: "#e2e8f0", // Added color
          font: { family: "'Outfit', sans-serif" }, // Added font
        },
        grid: {
          color: "rgba(226, 232, 240, 0.1)", // Added grid color
        },
      },

      y: {
        title: {
          display: true,
          text: "Rating",
          color: "#e2e8f0", // Added color
          font: { family: "'Outfit', sans-serif" }, // Added font
        },
        min: 1,
        max: 10,
        ticks: {
          color: "#e2e8f0", // Added color
          font: { family: "'Outfit', sans-serif" }, // Added font
        },
        grid: {
          color: "rgba(226, 232, 240, 0.1)", // Added grid color
        },
      },
    },

    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#e2e8f0", // Added legend label color
          font: { family: "'Outfit', sans-serif" }, // Added legend label font
        },
      },
      title: {
        display: true,
        text: "Anime Episode Ratings",
        color: "#e2e8f0",
        font: { size: 18, family: "'Outfit', sans-serif" },
      },
      zoom: {
        zoom: {
          wheel: { enabled: true }, // Added wheel zoom
          pinch: { enabled: true }, // Added pinch zoom
          // drag: {
          //   enabled: true,
          //   backgroundColor: "rgba(100, 180, 255, 0.3)", // Added drag box zoom
          // },
          mode: "xy", // Changed mode to xy
        },
        pan: {
          enabled: true,
          mode: "xy", // Changed mode to xy
        },
      },
      tooltip: {
        // Added tooltip styling
        backgroundColor: "rgba(30, 41, 59, 0.9)",
        titleColor: "#e2e8f0",
        bodyColor: "#e2e8f0",
        borderColor: "#475569",
        borderWidth: 1,
        cornerRadius: 4,
        padding: 10,
        titleFont: { family: "'Outfit', sans-serif", weight: "bold" },
        bodyFont: { family: "'Outfit', sans-serif" },
      },
    },
  };

  return (
    <div className="dashboard-card chart-container" 
    style={{padding: "0 0 50px 0"}}
    >
      <div 
        onDoubleClick={() => chartRef.current?.resetZoom()}
        style={{ width: "100%", height: "100%" }}
      >
        <Line ref={chartRef} data={chartData} options={options} />
      </div>
      {/* <div className="chart-actions"> */}
        <button
          className="reset-zoom-button"
          style={{ 
              background: "rgba(255, 255, 255, 0.1)", border: "1px solid rgba(255, 255, 255, 0.2)", 
              padding: "8px 16px", borderRadius: "8px", color: "white", cursor: "pointer",
              transition: "background 0.2s"
            }}
          onClick={() => chartRef.current?.resetZoom()}
        >
          Reset Zoom
        </button>
      </div>
    // </div>
  );
}
