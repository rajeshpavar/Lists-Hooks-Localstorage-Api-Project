
import './App.css';
import Counter from './components/Counter';
import Counter_redux from './components/Counter_redux';
import FetchData from './components/FetchData';

function App() {
  return (
    <div className="App">
      <Counter/>
      <FetchData/>
      <Counter_redux/>
    </div>
  );
}

export default App;
