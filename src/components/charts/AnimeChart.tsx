import { Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  type ChartOptions,
} from "chart.js";

import zoomPlugin from "chartjs-plugin-zoom";

import { flattenEpisodes } from "../../utils/flatten";
import { smoothRatings } from "../../utils/smoothing";

import type { AnimeData } from "../../types/anime";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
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

  const datasets = selectedAnime

    .filter((anime) => data[anime])

    .map((anime) => {
      const ratings = flattenEpisodes(data[anime]);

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
        label: anime.replaceAll("_", " "),

        data: points,

        borderColor: colors?.[anime] || "#ffffff",
        backgroundColor: colors?.[anime] || "#ffffff",

        borderWidth: 2,

        tension: smoothMode ? 0.35 : 0,

        pointRadius: smoothMode ? 3 : 1,

        fill: false,
      };
    });

  const chartData = {
    datasets,
  };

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
        },
      },

      y: {
        title: {
          display: true,
          text: "Rating",
        },

        min: 1,
        max: 10,
      },
    },

    plugins: {
      legend: {
        position: "top",
      },

      zoom: {
        zoom: {
          drag: {
            enabled: true,
          },

          mode: "x",
        },

        pan: {
          enabled: true,
          mode: "x",
        },
      },
    },
  };

  return (
    <div className="dashboard-card chart-container">
      <Line data={chartData} options={options} />
    </div>
  );
}
