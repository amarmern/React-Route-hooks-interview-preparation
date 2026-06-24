import React from 'react';
import { useState, useEffect } from 'react';

function App() {
  const [person, setPerson] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState('');
  const [debounceSearch, setDebounceSearch] = useState('');

  useEffect(() => {
    let timer = setTimeout(() => {
      setDebounceSearch(searchTerm);
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [searchTerm]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data) => setPerson(data));
  }, []);

  const filterPerson = person.filter((item) => {
    const searched = item.name
      .toLowerCase()
      .includes(debounceSearch.toLowerCase());
    const selectedPerson = selectedItem
      ? item.id === Number(selectedItem)
      : true;
    return searched & selectedPerson;
  });
  console.log(person);
  return (
    <div>
      filter By:
      <select onChange={(e) => setSelectedItem(e.target.value)}>
        <option value="">All </option>
        {person.map((p) => (
          <option key={p.id} value={p.id}>
            {' '}
            {p.name}{' '}
          </option>
        ))}
      </select>
      <br />
      Search By:
      <input
        type="text"
        name="searchTerm"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ul>
        {filterPerson.map((p) => (
          <li key={p.id}>{p.name} </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
