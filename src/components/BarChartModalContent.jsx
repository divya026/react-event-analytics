import React from "react";
import { useSelector } from "react-redux";
import { Bar } from "react-chartjs-2";

const BarChartModalContent = ({ date }) => {
  const data = useSelector((state) => state.calendarData.data);
  const eventData = data[date];

  if (!eventData) {
    return (
      <p style={{ color: "red", fontWeight: "bold" }}>
        No data found for the selected date.
      </p>
    );
  }

  const chartData = {
    labels: eventData.map((item) => Object.keys(item)[0]),
    datasets: [
      {
        label: "User Data",
        data: eventData.map((item) => Object.values(item)[0]),
        backgroundColor: "rgba(75,192,192,0.6)",
      },
    ],
  };

  return <Bar data={chartData} />;
};

export default BarChartModalContent;
