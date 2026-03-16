import { useState } from "react";
import { computeStats } from "../../utils/statistics";

export default function AnimeStatsTable({
  data,
  selectedAnime,
  colors,
  setColors,
  mode,
}: any) {
  const [sortField, setSortField] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  // Prevent render before data loads
  if (!data || Object.keys(data).length === 0) {
    return null;
  }

  let rows = selectedAnime
    .filter((anime: string) => data[anime]) // prevent crash
    .map((anime: string) => computeStats(data, anime, mode));

  if (sortField) {
    rows = rows.sort((a: any, b: any) => {
      let valA = a[sortField];
      let valB = b[sortField];

      if (sortField === "anime") {
        valA = a.anime.toLowerCase();
        valB = b.anime.toLowerCase();
      }

      if (valA < valB) return sortDir === "asc" ? -1 : 1;
      if (valA > valB) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
  }

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  };

  const renderSortIcon = (field: string) => {
    if (sortField !== field) return null;
    return sortDir === "asc" ? " ▲" : " ▼";
  };

  return (
    <div className="dashboard-card">
      <h4>Anime Statistics</h4>

      <table className="table table-dark table-hover">
        <thead>
          <tr>
            <th onClick={() => handleSort("anime")} style={{cursor: "pointer"}}>Anime{renderSortIcon("anime")}</th>
            <th>Color</th>
            <th onClick={() => handleSort("episodes")} style={{cursor: "pointer"}}>Episodes{renderSortIcon("episodes")}</th>
            <th onClick={() => handleSort("highest")} style={{cursor: "pointer"}}>Highest{renderSortIcon("highest")}</th>
            <th onClick={() => handleSort("lowest")} style={{cursor: "pointer"}}>Lowest{renderSortIcon("lowest")}</th>
            <th onClick={() => handleSort("avg")} style={{cursor: "pointer"}}>Average{renderSortIcon("avg")}</th>
            <th onClick={() => handleSort("nine")} style={{cursor: "pointer"}}>{mode === "percent" ? "Episodes ≥ 9 (%)" : "Episodes ≥ 9"}{renderSortIcon("nine")}</th>
            <th>Best Episode(s)</th>
            <th>Worst Episode(s)</th>
            <th onClick={() => handleSort("median")} style={{cursor: "pointer"}}>Median{renderSortIcon("median")}</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r: any) => (
            <tr key={r.anime}>
              <td>{r.anime.replaceAll("_", " ")}</td>

              <td>
                <input
                  type="color"
                  value={colors?.[r.anime] || "#ffffff"}
                  onChange={(e) =>
                    setColors((prev: any) => ({
                      ...prev,
                      [r.anime]: e.target.value,
                    }))
                  }
                />
              </td>

              <td>{r.episodes}</td>
              <td>{r.highest}</td>
              <td>{r.lowest}</td>
              <td>{r.avg.toFixed(2)}</td>

              <td>{mode === "percent" ? r.nine.toFixed(1) + "%" : r.nine}</td>

              <td>{r.best.join(", ")}</td>
              <td>{r.worst.join(", ")}</td>
              <td>{r.median.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
