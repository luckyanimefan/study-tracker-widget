
"use client";

import { useEffect, useState } from "react";

function formatTime(value) {
  if (!value || value === "0m") return "0m";
  return value;
}

export default function Home() {
  const [totals, setTotals] = useState({
    studyTime: "Loading...",
    breakTime: "Loading...",
  });

  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadTotals() {
      try {
        const response = await fetch("/api/totals", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load totals");
        }

        const data = await response.json();

        if (active) {
          setTotals({
            studyTime: formatTime(data.studyTime),
            breakTime: formatTime(data.breakTime),
          });
          setError(false);
        }
      } catch {
        if (active) setError(true);
      }
    }

    loadTotals();

    const interval = setInterval(loadTotals, 30000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <main className="canvas">
      <div className="widget">
        <div className="totals">
          <div className="total-row">
            <span className="label">Study Time</span>
            <span className="value">{totals.studyTime}</span>
          </div>

          <div className="total-row">
            <span className="label">Break Time</span>
            <span className="value">{totals.breakTime}</span>
          </div>
        </div>

        {error && (
          <div className="error">
            Unable to update totals. Retrying soon...
          </div>
        )}
      </div>

<img
  className="miffy"
  src="/b.png"
  alt="Miffy decoration"
/>

      <style jsx>{`
        .canvas {
          position: relative;
          box-sizing: border-box;
          width: 100%;
          padding: 0 18px 18px 0;
          overflow: visible;
          font-family: monospace;
        }

        .widget {
          box-sizing: border-box;
          width: 100%;
          min-height: 94px;
          padding: 19px 20px;
          border-radius: 10px;
          background: #FCE4EC;
          color: #000000;
          font-family: monospace;
        }

        .totals {
          display: flex;
          flex-direction: column;
          gap: 17px;
          width: calc(100% - 65px);
        }

        .total-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          line-height: 1.4;
        }

        .label {
          color: #000000;
          font-family: monospace;
          font-weight: 400;
        }

        .value {
          color: #000000;
          font-family: monospace;
          font-size: 14px;
          font-weight: 600;
          white-space: nowrap;
          font-variant-numeric: tabular-nums;
        }

        .miffy {
          position: absolute;
          width: 78px;
          height: auto;
          right: 0;
          bottom: 0;
          transform: translate(0, 0);
          object-fit: contain;
          z-index: 2;
          pointer-events: none;
        }

        .error {
          margin-top: 10px;
          font-family: monospace;
          font-size: 11px;
          color: #000000;
        }
      `}</style>
    </main>
  );
}
