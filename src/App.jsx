import React from 'react';
import FormNhapThongTin from './components/FormNhapThongTin';
import ChuThich from './components/ChuThich';
import BangChonGhe from './components/BangChonGhe';
import BangXacNhan from './components/BangXacNhan';
import useDatVe from './hooks/useDatVe';
import './App.css';

function App() {
  const {
    danhSachGhe,
    tenKhachHang,
    setTenKhachHang,
    soLuongGhe,
    setSoLuongGhe,
    danhSachGheDangChon,
    isStarted,
    handleStartSelection,
    handleChonGhe,
    handleXacNhanDatGhe,
    handleHuy,
    handleResetAll,
    tinhTongTien
  } = useDatVe();

  return (
    <div className="app-container">
      <div className="content-wrapper">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 text-yellow-400 fade-in">
            ĐẶT VÉ XEM PHIM CYBERLEARN.VN
          </h1>

          {/* Form nhập thông tin */}
          {!isStarted && (
            <FormNhapThongTin
              tenKhachHang={tenKhachHang}
              setTenKhachHang={setTenKhachHang}
              soLuongGhe={soLuongGhe}
              setSoLuongGhe={setSoLuongGhe}
              handleStartSelection={handleStartSelection}
            />
          )}

          {/* Chú thích màu ghế */}
          <ChuThich />

          {/* Bảng chọn ghế */}
          <BangChonGhe
            danhSachGhe={danhSachGhe}
            isStarted={isStarted}
            danhSachGheDangChon={danhSachGheDangChon}
            handleChonGhe={handleChonGhe}
          />

          {/* Bảng xác nhận đặt ghế */}
          {isStarted && (
            <BangXacNhan
              tenKhachHang={tenKhachHang}
              danhSachGheDangChon={danhSachGheDangChon}
              tongTien={tinhTongTien()}
              handleXacNhanDatGhe={handleXacNhanDatGhe}
              handleHuy={handleHuy}
              handleResetAll={handleResetAll}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
