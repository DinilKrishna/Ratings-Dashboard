import { useEffect, useState } from "react";

import AnimeSelector from "./components/controls/AnimeSelector";
import AnimeChart from "./components/charts/AnimeChart";
import AnimeStatsTable from "./components/tables/AnimeStatsTable";
import ErrorBoundary from "./components/ErrorBoundary";
import { defaultColors } from "./utils/colors";

import type { AnimeData } from "./types/anime";

import "./styles/theme.css";

function App() {
  const [mode, setMode] = useState("percent");

  const [colors, setColors] = useState<Record<string, string>>({});

  const [data, setData] = useState<AnimeData>({});
  const [selectedAnime, setSelectedAnime] = useState<string[]>([]);

  const [smoothMode, setSmoothMode] = useState(false);
  const [smoothWindow, setSmoothWindow] = useState(10);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((json) => {
        setData(json);

        const animeList = Object.keys(json);

        // default select all
        setSelectedAnime(animeList);

        // assign default colors
        const initColors: Record<string, string> = {};

        animeList.forEach((anime, idx) => {
          initColors[anime] = defaultColors[idx % defaultColors.length];
        });

        setColors(initColors);
      });
  }, []);

  return (
    <div className="container">
      <h2 className="title">Anime Rating Analytics</h2>

      {/* Anime selector */}

      <AnimeSelector
        data={data}
        selectedAnime={selectedAnime}
        setSelectedAnime={setSelectedAnime}
        colors={colors}
        setColors={setColors}
      />

      <div className="dashboard-card chart-controls">
        <label>
          Compare Mode
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="percent">Compare by percent</option>

            <option value="whole">Compare as whole</option>
          </select>
        </label>
      </div>

      {/* Mode Controls */}

      <div className="dashboard-card chart-controls">
        <div className="smooth-toggle">
          <label>
            <input
              type="checkbox"
              checked={smoothMode}
              onChange={(e) => setSmoothMode(e.target.checked)}
            />
            Smoothed Trend
          </label>
        </div>

        <div className="smooth-window">
          <span>Window</span>

          <select
            value={smoothWindow}
            disabled={!smoothMode}
            onChange={(e) => setSmoothWindow(Number(e.target.value))}
          >
            <option value={1}>1%</option>
            <option value={2}>2%</option>
            <option value={3}>3%</option>
            <option value={4}>4%</option>
            <option value={5}>5%</option>
            <option value={7}>7%</option>
            <option value={10}>10%</option>
            <option value={12}>12%</option>
            <option value={15}>15%</option>
            <option value={20}>20%</option>
            <option value={25}>25%</option>
          </select>
        </div>
      </div>

      {/* Graph */}

      <ErrorBoundary>
        <AnimeChart
          data={data}
          selectedAnime={selectedAnime}
          colors={colors}
          mode={mode}
          smoothMode={smoothMode}
          smoothWindow={smoothWindow}
        />
      </ErrorBoundary>

      {/* Analytics */}

      <ErrorBoundary>
        <AnimeStatsTable
          data={data}
          selectedAnime={selectedAnime}
          colors={colors}
          setColors={setColors}
          mode={mode}
        />
      </ErrorBoundary>
    </div>
  );
}

export default App;
