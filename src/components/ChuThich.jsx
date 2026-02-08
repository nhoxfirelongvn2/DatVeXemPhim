import React from 'react';

const ChuThich = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6 mb-8 fade-in">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-green-500 rounded"></div>
        <span className="text-white">Ghế đang chọn</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-red-600 rounded"></div>
        <span className="text-white">Ghế đã đặt</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-orange-400 rounded"></div>
        <span className="text-white">Ghế trống</span>
      </div>
    </div>
  );
};

export default ChuThich;
