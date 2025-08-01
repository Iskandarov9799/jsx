import logo from './logo.svg';
import './App.css';
import App2 from "./App2";

const son = 15;
let text = "Assalomu Alaykum Mehmon";
if (false) {
  text = "Assalomu Alaykum Qudrat";
}

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src="./logo.svg" alt='' />
        <h1>Salom, Qudrat! Sizning yoshingiz {2025-1998}da</h1>
        <p>React’ga hush kelibsiz 👋</p>
        <ul className='header_ul'>
          <li>1</li>
          <li>2</li>
          <li>3</li>
        </ul>
        <input type="text" />
        <h2>{text}</h2>
        <div>
          <App2 ism="Qudrat" yosh={27} />
          <App2 ism="Aziza" yosh={20} />
      </div>
      </header>
    </div>
  );
}

export default App;


