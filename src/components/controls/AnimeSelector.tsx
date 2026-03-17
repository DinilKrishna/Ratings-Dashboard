import { useState } from "react";
import type { AnimeData } from "../../types/anime";
import type { Dispatch, SetStateAction } from "react";
import { toTitleCase } from "../../utils/format";

type Props = {
  data: AnimeData;
  selectedAnime: string[];
  setSelectedAnime: (a: string[]) => void;

  colors: Record<string, string>;
  setColors: Dispatch<SetStateAction<Record<string, string>>>;
};

const palette = [
  "#ff0000",
  "#006eff",
  "#ff8000",
  "#3cff00",
  "#34009b",
  "#00ffd5",
  "#fffb00",
  "#ff00ea",
];

export default function AnimeSelector({
  data,
  selectedAnime,
  setSelectedAnime,
  colors,
  setColors,
}: Props) {
  const [search, setSearch] = useState("");

  const animeList = Object.keys(data).filter((a) =>
    a.toLowerCase().includes(search.toLowerCase()),
  );

  const allAnime = Object.keys(data);

  const allSelected =
    allAnime.length > 0 && selectedAnime.length === allAnime.length;

  const selectedCount = selectedAnime.length;
  const totalAnime = allAnime.length;

  function toggleAnime(anime: string) {
    if (selectedAnime.includes(anime)) {
      setSelectedAnime(selectedAnime.filter((a) => a !== anime));
    } else {
      setSelectedAnime([...selectedAnime, anime]);
    }
  }

  function toggleSelectAll() {
    if (allSelected) {
      setSelectedAnime([]);
    } else {
      setSelectedAnime(allAnime);
    }
  }

  function setQuickColor(anime: string, color: string) {
    setColors((prev: any) => ({
      ...prev,
      [anime]: color,
    }));
  }

  return (
    <div className="dashboard-card selector-container">
      {/* Search */}

      <input
        className="search"
        placeholder="Search anime..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="selector-count">
        Selected: {selectedCount} / {totalAnime}
      </div>

      <div className="selector-panels">
        {/* LEFT PANEL */}

        <div className="anime-list">
          {/* Select All */}

          <label className="anime-item select-all">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={toggleSelectAll}
            />
            Select All
          </label>

          {animeList.map((anime: string) => (
            <label key={anime} className="anime-item">
              <input
                type="checkbox"
                checked={selectedAnime.includes(anime)}
                onChange={() => toggleAnime(anime)}
              />

              <span className="anime-name">{toTitleCase(anime)}</span>
            </label>
          ))}
        </div>

        {/* RIGHT PANEL */}

        <div className="selected-anime">
          {selectedAnime.map((anime: string) => (
            <div key={anime} className="selected-item">
              <span className="anime-name main-anime-name">
                {toTitleCase(anime)}
              </span>

              {/* primary color picker */}

              <input
                type="color"
                className="primary-color-picker"
                value={colors[anime]}
                onChange={(e) => setQuickColor(anime, e.target.value)}
              />
              <div className="color-controls">
                {/* quick palette */}

                <div className="palette">
                  {palette.map((c) => (
                    <div
                      key={c}
                      className={`palette-color ${colors[anime] === c ? "active" : ""}`}
                      style={{ background: c }}
                      onClick={() => setQuickColor(anime, c)}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
