import { useState } from 'react';
import './App.css';
import Header from './Header';
import CardList from './Cardlist';

function App() {
  let [searchTerm, setSearchTerm] = useState("");

  function handleSearchChange(e){
    setSearchTerm(e.target.value);
  }
  return (
    <div>
      <Header header="Staff List">
        <input
          type="text"
          placeholder="Search staff..."
          className="search-input"
          onChange={handleSearchChange}
          style={{ width: "60%", maxWidth: 300, padding: "8px" }}
        />
      </Header>
      <div>
        <CardList/>
      </div>
    </div>
  );
}

export default App;
