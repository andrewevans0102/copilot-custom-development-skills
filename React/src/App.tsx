import { Counter } from './Counter';
import { DateSelector } from './DateSelector';

function App() {
  const handleDateChange = (date: string) => {
    console.log('Selected date:', date);
  };

  return (
    <div>
      <h1>Hello, World!</h1>
      <Counter />
      <DateSelector onDateChange={handleDateChange} />
    </div>
  );
}

export default App;
