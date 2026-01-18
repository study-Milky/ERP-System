'use client';

import { useState, useEffect } from "react";
import "./Attendance.css";

// 1️⃣ Define Attendance Record Type
type AttendanceRecord = {
  id: number;
  date: string;
  punchIn: string;
  punchOut: string | null;
};

export default function AttendancePage() {

  // 2️⃣ Use generic in useState
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [isPunchedIn, setIsPunchedIn] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("attendance");
    if (saved) {
      const parsed: AttendanceRecord[] = JSON.parse(saved);
      setRecords(parsed);

      if (parsed.length > 0 && !parsed[parsed.length - 1].punchOut) {
        setIsPunchedIn(true);
      }
    }
  }, []);

  // Save whenever records change
  useEffect(() => {
    localStorage.setItem("attendance", JSON.stringify(records));
  }, [records]);

  // Punch In
  const punchIn = () => {
    const newRecord: AttendanceRecord = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      punchIn: new Date().toLocaleTimeString(),
      punchOut: null
    };

    setRecords([...records, newRecord]);
    setIsPunchedIn(true);
  };

  // Punch Out
  const punchOut = () => {
    const updated = records.map((rec, index) =>
      index === records.length - 1
        ? { ...rec, punchOut: new Date().toLocaleTimeString() }
        : rec
    );

    setRecords(updated);
    setIsPunchedIn(false);
  };

  return (
    <div className="attendance-container">

      <div className="attendance-header">
        <div className="left">Attendance</div>
        <div className="right">Punch In / Punch Out</div>
      </div>

      <div className="punch-section">
        {!isPunchedIn ? (
          <button className="punch-in" onClick={punchIn}>Punch In</button>
        ) : (
          <button className="punch-out" onClick={punchOut}>Punch Out</button>
        )}
      </div>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Punch In</th>
            <th>Punch Out</th>
          </tr>
        </thead>

        <tbody>
          {records.map(rec => (
            <tr key={rec.id}>
              <td>{rec.date}</td>
              <td>{rec.punchIn}</td>
              <td>{rec.punchOut || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}
