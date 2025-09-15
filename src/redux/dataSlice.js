import { createSlice } from '@reduxjs/toolkit';
import eventsData from '../data/events';

const initialState = {
  data: eventsData,
  selectedDate: null,
  modalOpen: false
};

const dataSlice = createSlice({
  name: 'calendarData',
  initialState,
  reducers: {
    selectDate(state, action) {
      state.selectedDate = action.payload;
      state.modalOpen = true;
    },
    closeModal(state) {
      state.modalOpen = false;
    }
  }
});

export const { selectDate, closeModal } = dataSlice.actions;
export default dataSlice.reducer;
