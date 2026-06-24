import React from 'react';
import DisplayVirtualizeList from '../pages/DisplayVirtualizeList';

const VirtualizedList = () => {
  const list = Array.from({ length: 100000 }, (_, index) => index + 1);
  return (
    <DisplayVirtualizeList
      list={list}
      height={400}
      width={300}
      itemHeight={35}
    />
  );
};

export default VirtualizedList;
