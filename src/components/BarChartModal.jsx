import React from "react";
import { useDispatch, useSelector } from "react-redux";
import Modal from "react-modal";
import { Bar } from "react-chartjs-2";
import { closeModal } from "../redux/dataSlice";

Modal.setAppElement("#root");

const BarChartModal = () => {
  const dispatch = useDispatch();
  const { selectedDate, modalOpen, data } = useSelector(
    (state) => state.calendarData
  );
  const eventData = data[selectedDate];

  const chartData = eventData
    ? {
        labels: eventData.map((item) => Object.keys(item)[0]),
        datasets: [
          {
            label: "User Data",
            data: eventData.map((item) => Object.values(item)[0]),
            backgroundColor: "rgba(75,192,192,0.6)",
          },
        ],
      }
    : null;

  return (
    <Modal
      isOpen={modalOpen}
      onRequestClose={() => dispatch(closeModal())}
      contentLabel="User Data Chart"
    >
      <button onClick={() => dispatch(closeModal())}>Close</button>
      <h3>Date: {selectedDate}</h3>
      {eventData ? (
        <Bar data={chartData} />
      ) : (
        <p style={{ color: "red", fontWeight: "bold" }}>
          No data found for the selected date.
        </p>
      )}
    </Modal>
  );
};

export default BarChartModal;
