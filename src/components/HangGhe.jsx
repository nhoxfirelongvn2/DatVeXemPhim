import React from 'react';
import Ghe from './Ghe';

const HangGhe = ({ 
  hang, 
  isStarted, 
  danhSachGheDangChon, 
  onChonGhe 
}) => {
  return (
    <div className="flex items-center justify-center gap-2 mb-2">
      <div className="w-8 text-center font-bold text-yellow-400">
        {hang.hang}
      </div>
      <div className="flex gap-2">
        {hang.danhSachGhe.map((ghe, index) => (
          <Ghe
            key={index}
            ghe={ghe}
            isStarted={isStarted}
            danhSachGheDangChon={danhSachGheDangChon}
            onClick={() => onChonGhe(ghe)}
          />
        ))}
      </div>
    </div>
  );
};

export default HangGhe;
