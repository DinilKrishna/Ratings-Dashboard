import { useState, useMemo } from "react";
import { computeStats } from "../../utils/statistics";
import { toTitleCase } from "../../utils/format";

const COLUMNS = [
  { id: "color", label: "Color" },
  { id: "episodes", label: "Episodes" },
  { id: "highest", label: "Highest" },
  { id: "lowest", label: "Lowest" },
  { id: "avg", label: "Average" },
  { id: "nine", label: "Episodes ≥ 9 (%)" },
  { id: "best", label: "Best Episode(s)" },
  { id: "worst", label: "Worst Episode(s)" },
  { id: "median", label: "Median" },
];

export default function AnimeStatsTable({
  data,
  selectedAnime,
  colors,
  setColors,
  mode,
}: any) {
  const [sortField, setSortField] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const [visibleCols, setVisibleCols] = useState<string[]>(COLUMNS.map(c => c.id));
  const [colSearch, setColSearch] = useState("");
  const [showColMenu, setShowColMenu] = useState(false);

  const filteredCols = useMemo(() => 
    COLUMNS.filter(c => c.label.toLowerCase().includes(colSearch.toLowerCase())),
  [colSearch]);

  const allColsSelected = visibleCols.length === COLUMNS.length;

  // Prevent render before data loads
  if (!data || Object.keys(data).length === 0) {
    return null;
  }


  function toggleCol(id: string) {
    if (visibleCols.includes(id)) {
      setVisibleCols(visibleCols.filter(x => x !== id));
    } else {
      setVisibleCols([...visibleCols, id]);
    }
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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <h4>Anime Statistics</h4>
        
        <div style={{ position: "relative" }}>
          <button 
            onClick={() => setShowColMenu(!showColMenu)}
            style={{ 
              background: "rgba(255, 255, 255, 0.1)", border: "1px solid rgba(255, 255, 255, 0.2)", 
              padding: "8px 16px", borderRadius: "8px", color: "white", cursor: "pointer",
              transition: "background 0.2s"
            }}
          >
            Columns ⚙️
          </button>
          
          {showColMenu && (
            <div style={{ 
              position: "absolute", top: "calc(100% + 8px)", right: 0, background: "#0c2340", 
              border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", padding: "16px", 
              width: "240px", zIndex: 50, boxShadow: "0 10px 40px rgba(0,0,0,0.6)"
            }}>
              <input 
                type="text" 
                placeholder="Search columns..." 
                value={colSearch} 
                onChange={(e) => setColSearch(e.target.value)}
                style={{ 
                  width: "100%", marginBottom: "12px", padding: "8px 12px", borderRadius: "8px", 
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", 
                  color: "white", outline: "none"
                }}
              />
              <label style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px", cursor: "pointer", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "12px" }}>
                <input 
                  type="checkbox" 
                  checked={allColsSelected}
                  onChange={() => setVisibleCols(allColsSelected ? [] : COLUMNS.map(c => c.id))}
                  style={{ width: "16px", height: "16px" }}
                />
                <span style={{fontWeight: 600, color: "white"}}>Select All</span>
              </label>
              
              <div style={{ maxHeight: "240px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "8px" }}>
                {filteredCols.map(col => (
                  <label key={col.id} style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", color: "#e2e8f0" }}>
                    <input 
                      type="checkbox" 
                      checked={visibleCols.includes(col.id)}
                      onChange={() => toggleCol(col.id)}
                      style={{ width: "16px", height: "16px" }}
                    />
                    {col.label}
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div style={{ overflowX: "auto", width: "100%", WebkitOverflowScrolling: "touch" }}>
        <table className="table table-dark table-hover" style={{ minWidth: "max-content", width: "100%", textAlign: "center", verticalAlign: "middle", whiteSpace: "nowrap" }}>
        <thead>
          <tr>
            <th onClick={() => handleSort("anime")} style={{cursor: "pointer", textAlign: "left"}}>Anime{renderSortIcon("anime")}</th>
            {visibleCols.includes("color") && <th>Color</th>}
            {visibleCols.includes("episodes") && <th onClick={() => handleSort("episodes")} style={{cursor: "pointer"}}>Episodes{renderSortIcon("episodes")}</th>}
            {visibleCols.includes("highest") && <th onClick={() => handleSort("highest")} style={{cursor: "pointer"}}>Highest{renderSortIcon("highest")}</th>}
            {visibleCols.includes("lowest") && <th onClick={() => handleSort("lowest")} style={{cursor: "pointer"}}>Lowest{renderSortIcon("lowest")}</th>}
            {visibleCols.includes("avg") && <th onClick={() => handleSort("avg")} style={{cursor: "pointer"}}>Average{renderSortIcon("avg")}</th>}
            {visibleCols.includes("nine") && <th onClick={() => handleSort("nine")} style={{cursor: "pointer"}}>{mode === "percent" ? "Episodes ≥ 9 (%)" : "Episodes ≥ 9"}{renderSortIcon("nine")}</th>}
            {visibleCols.includes("best") && <th>Best Episode(s)</th>}
            {visibleCols.includes("worst") && <th>Worst Episode(s)</th>}
            {visibleCols.includes("median") && <th onClick={() => handleSort("median")} style={{cursor: "pointer"}}>Median{renderSortIcon("median")}</th>}
          </tr>
        </thead>

        <tbody>
          {rows.map((r: any) => (
            <tr key={r.anime}>
              <td style={{ textAlign: "left", fontWeight: 600 }}>{toTitleCase(r.anime)}</td>

              {visibleCols.includes("color") && (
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
              )}

              {visibleCols.includes("episodes") && <td>{r.episodes}</td>}
              {visibleCols.includes("highest") && <td>{r.highest}</td>}
              {visibleCols.includes("lowest") && <td>{r.lowest}</td>}
              {visibleCols.includes("avg") && <td>{r.avg.toFixed(2)}</td>}
              {visibleCols.includes("nine") && <td>{mode === "percent" ? r.nine.toFixed(1) + "%" : r.nine}</td>}

              {visibleCols.includes("best") && <td>{r.best.join(", ")}</td>}
              {visibleCols.includes("worst") && <td>{r.worst.join(", ")}</td>}
              {visibleCols.includes("median") && <td>{r.median.toFixed(2)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}
