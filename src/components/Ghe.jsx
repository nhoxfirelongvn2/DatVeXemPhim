import React from 'react';
import '../App.css';

const Ghe = ({ 
  ghe, 
  isStarted, 
  danhSachGheDangChon, 
  onClick 
}) => {
  const getGheClassName = () => {
    if (ghe.gia === 0) return 'ghe ghe-header';
    if (ghe.daDat) return 'ghe ghe-da-dat';
    if (danhSachGheDangChon.includes(ghe.soGhe)) return 'ghe ghe-dang-chon';
    return 'ghe ghe-trong';
  };

  const getGheLabel = () => {
    return ghe.gia === 0 ? ghe.soGhe : ghe.soGhe.substring(1);
  };

  const isDisabled = () => {
    return !isStarted || ghe.daDat || ghe.gia === 0;
  };

  return (
    <button
      onClick={onClick}
      disabled={isDisabled()}
      className={getGheClassName()}
    >
      {getGheLabel()}
    </button>
  );
};

export default Ghe;
