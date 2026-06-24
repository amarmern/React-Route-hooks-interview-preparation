import React from 'react';

export const Interests = ({ data, setData }) => {
  const { allInterests, selectedInterests } = data;

  const handleCheckboxChange = (interest) => {
    const updated = selectedInterests.includes(interest)
      ? selectedInterests.filter((i) => i !== interest)
      : [...selectedInterests, interest];

    setData({ ...data, selectedInterests: updated });
  };

  return (
    <div>
      {allInterests.map((intrest) => (
        <label key={intrest}>
          <input
            type="checkbox"
            checked={data.allInterests.includes(intrest)}
            onChange={() => handleCheckboxChange(intrest)}
          />
          {intrest}
        </label>
      ))}
    </div>
  );
};
