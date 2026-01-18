import {useState, useEffect} from 'react';
import PriceCard from './components/PriceCard';
import './App.css';

const App = () => {
  const [card, setCard]= useState([]);



  useEffect(() => {
    fetch('./data.json')
      .then((res) => res.json())
      .then((data) => setCard(data)); 
  }, []); 
  
  return (
    <div className="app-container">
      <div className="cards-wrapper">
  {card.map((item, index) => (
          <PriceCard key={index} data={item} />
        ))}
      </div>
    </div>
  );
}

export default App