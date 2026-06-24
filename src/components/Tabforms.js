import React, { useState } from 'react';
import Profiles from '../pages/Profiles';
import { Interests } from '../pages/Interests';
import Setting from '../pages/Setting';
import './Tabforms.css';

const Tabforms = () => {
  const [data, setData] = useState({
    name: 'Amrendra',
    age: '34',
    email: 'amarmca51@gmail.com',
    allInterests: ['coding', 'watching cricket', 'music', 'travel'], // options
    selectedInterests: ['coding', 'watching cricket'], // selected
    theme: 'dark',
  });
  const [activeTab, setactiveTab] = useState(0);
  const tabs = [
    { name: 'Profile', Component: Profiles },
    { name: 'Interests', Component: Interests },
    { name: 'Settings', Component: Setting },
  ];
  const ActiveTabComponent = tabs[activeTab].Component;

  return (
    <div>
      <header className="heading-container">
        {tabs.map((t, index) => (
          <div
            key={index}
            className="headings"
            onClick={() => setactiveTab(index)}
          >
            {t.name}
          </div>
        ))}
      </header>
      <div className="tab-body">
        <ActiveTabComponent data={data} setData={setData} />
      </div>
    </div>
  );
};

export default Tabforms;
