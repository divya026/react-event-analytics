import React, { useState, useEffect, useRef } from "react";
import { Calendar, dateFnsLocalizer, Views } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { useSelector } from "react-redux";
import BarChartModalContent from "./BarChartModalContent";

const locales = { "en-US": require("date-fns/locale/en-US") };
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const CalendarView = () => {
  const eventsData = useSelector((state) => state.calendarData.data);

  const [view, setView] = useState(Views.MONTH);
  const [date, setDate] = useState(new Date());

  const [popup, setPopup] = useState({
    visible: false,
    date: null,
    position: { x: 0, y: 0 },
  });

  const calendarRef = useRef();

  const events = Object.keys(eventsData).map((dateStr) => ({
    title: `Data (${eventsData[dateStr].length})`,
    start: new Date(dateStr.split("-").reverse().join("-")),
    end: new Date(dateStr.split("-").reverse().join("-")),
  }));

  const onSlotSelect = ({ start, action }, e) => {
    const clickedDate = format(start, "dd-MM-yyyy");
    setPopup({
      visible: true,
      date: clickedDate,
      position: { x: e ? e.clientX : 100, y: e ? e.clientY : 100 },
    });
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setPopup((prev) => ({ ...prev, visible: false }));
      }
    };
    if (popup.visible) {
      window.addEventListener("click", handleClickOutside);
    }
    return () => window.removeEventListener("click", handleClickOutside);
  }, [popup.visible]);

  const onEventClick = (event, e) => {
    e.stopPropagation();
    setPopup({
      visible: true,
      date: format(event.start, "dd-MM-yyyy"),
      position: { x: e.clientX, y: e.clientY },
    });
  };

  return (
    <div ref={calendarRef} style={{ position: "relative" }}>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        views={[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA]} // enable all desired views
        view={view}
        date={date}
        onView={setView}
        onNavigate={setDate}
        style={{ height: 600 }}
        onSelectEvent={onEventClick}
        onSelectSlot={onSlotSelect}
      />

      {popup.visible && (
        <div
          style={{
            position: "absolute",
            top: popup.position.y,
            left: popup.position.x,
            backgroundColor: "white",
            border: "1px solid #999",
            padding: "15px",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
            zIndex: 1000,
            maxWidth: 320,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => setPopup((prev) => ({ ...prev, visible: false }))}
            style={{
              float: "right",
              backgroundColor: "#0078d4",
              color: "white",
              border: "none",
              borderRadius: "4px",
              padding: "6px 12px",
              cursor: "pointer",
              fontWeight: "600",
              boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#005a9e")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#0078d4")
            }
          >
            Close
          </button>

          <h4>Date: {popup.date}</h4>

          <BarChartModalContent date={popup.date} />
        </div>
      )}
    </div>
  );
};

export default CalendarView;
