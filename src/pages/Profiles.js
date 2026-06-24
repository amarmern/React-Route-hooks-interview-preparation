import React from 'react';

const Profiles = ({ data, setData }) => {
  const { name, email, age } = data;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  return (
    <div>
      <div>
        <input type="text" name="name" value={name} onChange={handleChange} />
      </div>
      <div>
        <input type="number" name="age" value={age} onChange={handleChange} />
      </div>
      <div>
        <input
          type="email"
          name="email"
          value={email}
          onChange={handleChange}
        />
      </div>
    </div>
  );
};

export default Profiles;
