import { computeStats } from "../../utils/statistics";

export default function AnimeStatsTable({
  data,
  selectedAnime,
  colors,
  setColors,
  mode,
}: any) {
  // Prevent render before data loads
  if (!data || Object.keys(data).length === 0) {
    return null;
  }

  const rows = selectedAnime
    .filter((anime: string) => data[anime]) // prevent crash
    .map((anime: string) => computeStats(data, anime, mode));

  return (
    <div className="dashboard-card">
      <h4>Anime Statistics</h4>

      <table className="table table-dark table-hover">
        <thead>
          <tr>
            <th>Anime</th>
            <th>Color</th>
            <th>Episodes</th>
            <th>Highest</th>
            <th>Lowest</th>
            <th>Average</th>
            <th>{mode === "percent" ? "Episodes ≥ 9 (%)" : "Episodes ≥ 9"}</th>
            <th>Best Episode(s)</th>
            <th>Worst Episode(s)</th>
            <th>Median</th>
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
