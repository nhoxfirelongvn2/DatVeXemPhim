import React from 'react';
import HangGhe from './HangGhe';

const BangChonGhe = ({
  danhSachGhe,
  isStarted,
  danhSachGheDangChon,
  handleChonGhe
}) => {
  return (
    <div className="max-w-5xl mx-auto mb-8 fade-in">
      <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-black text-center py-3 mb-4 rounded-t-lg">
        <h3 className="text-2xl font-bold pulse">
          {isStarted ? 'Chọn ghế đê bạn ơi!' : 'Màn hình'}
        </h3>
      </div>

      <div className="bg-gray-900 bg-opacity-95 p-6 rounded-b-lg overflow-x-auto">
        <div className="min-w-max">
          {danhSachGhe.map((hang, index) => (
            <HangGhe
              key={index}
              hang={hang}
              isStarted={isStarted}
              danhSachGheDangChon={danhSachGheDangChon}
              onChonGhe={(ghe) => handleChonGhe(index, hang.danhSachGhe.indexOf(ghe))}
            />
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-black text-center py-4 mt-4 rounded-lg">
        <h3 className="text-xl font-bold">.</h3>
      </div>
    </div>
  );
};

export default BangChonGhe;
