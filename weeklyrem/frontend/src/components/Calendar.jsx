import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000/api/events";
const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function pad(n) {
  return n < 10 ? `0${n}` : n;
}

const Calendar = () => {
  const navigate = useNavigate();
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDay, setSelectedDay] = useState(null);
  const [eventList, setEventList] = useState([]);
  const [eventInput, setEventInput] = useState("");

  const userId = localStorage.getItem("userId") || "testUser";

  const getSelectedDate = () =>
    selectedDay
      ? `${currentYear}-${pad(currentMonth + 1)}-${pad(selectedDay)}`
      : "";

  useEffect(() => {
    if (selectedDay) fetchEvents();
  }, [selectedDay, currentMonth, currentYear]);

  const fetchEvents = async () => {
    const date = getSelectedDate();
    if (!date) return;

    try {
      const res = await axios.get(`${API_URL}?userId=${userId}&date=${date}`);
      setEventList(res.data);
    } catch (err) {
      console.error("Error fetching events:", err);
    }
  };

  const handleAddEvent = async () => {
    const date = getSelectedDate();
    if (!eventInput.trim() || !date) return;

    try {
      await axios.post(API_URL, { userId, date, event: eventInput.trim() });
      setEventInput("");
      fetchEvents();
    } catch (err) {
      console.error("Error adding event:", err);
    }
  };

  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();

  const renderCalendarCells = () => {
    const totalDays = daysInMonth(currentYear, currentMonth);
    const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
    const blanks = Array(firstDayOfWeek).fill(null);
    const daysArray = Array.from({ length: totalDays }, (_, i) => i + 1);
    const calendarCells = [...blanks, ...daysArray];

    const rows = [];
    for (let i = 0; i < calendarCells.length; i += 7) {
      rows.push(calendarCells.slice(i, i + 7));
    }
    while (rows.length < 6) rows.push(Array(7).fill(null));

    return rows.map((row, rIdx) => (
      <div
        key={rIdx}
        style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 3 }}
      >
        {row.map((d, cIdx) => (
          <div
            key={cIdx}
            onClick={() => d && setSelectedDay(d)}
            style={{
              padding: 12,
              textAlign: "center",
              background: selectedDay === d ? "#ba88f9" : "#ede3fc",
              color: selectedDay === d ? "#fff" : "#834aca",
              border: selectedDay === d ? "2px solid #7b44c2" : "1px solid #ddd",
              borderRadius: 8,
              cursor: d ? "pointer" : "default",
            }}
          >
            {d || ""}
          </div>
        ))}
      </div>
    ));
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
    setSelectedDay(null);
    setEventList([]);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setSelectedDay(null);
    setEventList([]);
  };

  return (
    <div style={{ width: "100vw", minHeight: "100vh", background: "#f3f0ff" }}>
      {/* Top Navbar */}
      <div
        style={{
          width: "100%",
          padding: "15px 40px",
          background: "#834aca",
          color: "#fff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "3px solid #ba88f9",
        }}
      >
        <div style={{ fontWeight: "bold", fontSize: 20 }}>SelfRiseHub</div>
        <div style={{ display: "flex", gap: 20 }}>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
            Home
          </span>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/about")}>
            About
          </span>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/logout")}>
            Logout
          </span>
        </div>
      </div>

      {/* Main Layout */}
      <div
        style={{
          display: "flex",
          gap: 40,
          justifyContent: "center",
          alignItems: "flex-start",
          padding: 40,
        }}
      >
        {/* Calendar Section */}
        <div
          style={{
            flex: 1,
            maxWidth: 600,
            background: "#fff",
            borderRadius: 24,
            padding: 30,
            boxShadow: "0 8px 24px #eee",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Header */}
          <div
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
          >
            <button onClick={handlePrevMonth} style={buttonStyle}>
              ← Prev
            </button>
            <div style={{ fontWeight: 700, fontSize: 24, color: "#834aca" }}>
              {`${new Date(currentYear, currentMonth).toLocaleString("default", {
                month: "long",
              })} ${currentYear}`}
            </div>
            <button onClick={handleNextMonth} style={buttonStyle}>
              Next → 
            </button>
          </div>

          {/* Days */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7,1fr)",
              gap: 3,
              marginTop: 24,
            }}
          >
            {daysOfWeek.map((day) => (
              <div
                key={day}
                style={{ color: "#834aca", fontWeight: 600, textAlign: "center" }}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Cells */}
          <div style={{ marginTop: 8, flexGrow: 1 }}>{renderCalendarCells()}</div>

          {/* Bottom Navigation */}
          <div style={{ marginTop: 20, display: "flex", justifyContent: "space-between" }}>
            <button onClick={() => navigate("/weekly")} style={navButtonStyle}>
              ← Weekly Challenges
            </button>
            <button onClick={() => navigate("/goal-pot")} style={navButtonStyle}>
              Goal Pot →
            </button>
          </div>
        </div>

        {/* Events Section */}
        <div
          style={{
            flex: 1,
            maxWidth: 400,
            background: "#fff",
            borderRadius: 24,
            padding: 30,
            boxShadow: "0 8px 24px #eee",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: 22,
              color: "#834aca",
              marginBottom: 16,
              textAlign: "center",
            }}
          >
            Your Events
          </div>

          {selectedDay && (
            <div
              style={{
                fontSize: 15,
                color: "#ba88f9",
                marginBottom: 7,
                textAlign: "center",
              }}
            >
              {getSelectedDate()}
            </div>
          )}

          {selectedDay && eventList.length === 0 && (
            <div style={{ color: "#aaa", marginBottom: 12, textAlign: "center" }}>
              No events for selected date.
            </div>
          )}

          {selectedDay && eventList.length > 0 && (
            <ul style={{ margin: 0, marginBottom: 16 }}>
              {eventList.map((e) => (
                <li
                  key={e._id}
                  style={{
                    color: "#834aca",  // ← text color fixed
                    background: "#f1e5ff",
                    padding: "6px 10px",
                    borderRadius: 8,
                    marginBottom: 6,
                  }}
                >
                  {e.event}
                </li>
              ))}
            </ul>
          )}

          <input
            disabled={!selectedDay}
            type="text"
            value={eventInput}
            placeholder="Enter your event here..."
            onChange={(e) => setEventInput(e.target.value)}
            style={inputStyle}
          />
          <button
            disabled={!selectedDay}
            onClick={handleAddEvent}
            style={{
              ...buttonStyle,
              marginTop: 5,
              width: "100%",
              cursor: selectedDay ? "pointer" : "not-allowed",
            }}
          >
            Add Event
          </button>
        </div>
      </div>
    </div>
  );
};

// Styles
const buttonStyle = {
  background: "#ba88f9",
  color: "#fff",
  border: "none",
  borderRadius: 12,
  padding: "8px 18px",
  cursor: "pointer",
  fontWeight: 600,
};

const navButtonStyle = {
  background: "#8e44ad",
  color: "#fff",
  border: "none",
  borderRadius: 12,
  padding: "8px 20px",
  cursor: "pointer",
  fontWeight: 600,
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  marginBottom: 15,
  borderRadius: 10,
  border: "1.5px solid #ba88f9",
  outline: "none",
  fontSize: 15,
};

export default Calendar;
