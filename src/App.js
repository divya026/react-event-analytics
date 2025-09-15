import logo from './logo.svg';
import './App.css';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import CalendarView from './components/CalendarView';
import BarChartModal from './components/BarChartModal';

function App() {
  return (
    <div className="App">
      <CalendarView />
      <BarChartModal />
    </div>
  );
}

export default App;
