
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

        if (!response.ok) throw new Error("Unable to load totals");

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
    <main className="widget">
      <div className="heading">study tracker ♡</div>

      <div className="date">
        TODAY'S STUDY SESSION
      </div>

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

      <style jsx>{`
        .widget {
          box-sizing: border-box;
          width: 100%;
          padding: 18px 20px;
          border-radius: 12px;
          background: #fff0f5;
          color: #765466;
          font-family: Arial, sans-serif;
        }

        .heading {
          font-size: 17px;
          font-weight: 600;
          margin-bottom: 5px;
        }

        .date {
          font-size: 10px;
          letter-spacing: 1.2px;
          color: #a17f91;
          margin-bottom: 16px;
        }

        .totals {
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .total-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          font-size: 14px;
        }

        .label {
          color: #876b7b;
        }

        .value {
          font-weight: 600;
          color: #68465b;
          font-variant-numeric: tabular-nums;
        }

        .error {
          margin-top: 12px;
          font-size: 11px;
          color: #a14b65;
        }
      `}</style>
    </main>
  );
}
