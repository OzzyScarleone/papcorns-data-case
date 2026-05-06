"use client";

import { useEffect, useMemo, useState } from "react";

type CountryRow = {
  country: string;
  arppu: number;
};

export default function HomePage() {
  const [rows, setRows] = useState<CountryRow[]>([]);

  useEffect(() => {
    fetch("/api/subscription-revenue-breakdown")
      .then((response) => response.json())
      .then((data: { rows: CountryRow[] }) => setRows(data.rows));
  }, []);

  const maxValue = useMemo(() => {
    return Math.max(...rows.map((row) => row.arppu), 1);
  }, [rows]);

  return (
    <main>
      <h1>Papcorns Dashboard</h1>

      <p className="subtitle">
        ARPPU (Average Revenue Per Paying User) by country
      </p>

      <section className="chart-card">
        <h2 className="chart-title">ARPPU by Country</h2>

        <div className="simple-chart">
          {rows.map((row) => (
            <div className="bar-row" key={row.country}>
              <span className="bar-label">{row.country}</span>

              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${(row.arppu / maxValue) * 100}%`,
                  }}
                />
              </div>

              <span className="bar-value">
                {row.arppu.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}