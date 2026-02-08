import React from 'react';

const FormNhapThongTin = ({
  tenKhachHang,
  setTenKhachHang,
  soLuongGhe,
  setSoLuongGhe,
  handleStartSelection
}) => {
  return (
    <div className="max-w-2xl mx-auto bg-gray-900 bg-opacity-90 p-8 rounded-lg shadow-2xl mb-8 fade-in">
      <h2 className="text-2xl font-bold mb-6 text-orange-400">
        Hãy điền thông tin của bạn để bắt đầu chọn ghế nào!
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-white mb-2">
            Tên <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={tenKhachHang}
            onChange={(e) => setTenKhachHang(e.target.value)}
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded text-white focus:outline-none focus:border-orange-500"
            placeholder="Nhập tên của bạn"
          />
        </div>

        <div>
          <label className="block text-white mb-2">
            Số lượng ghế <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={soLuongGhe}
            onChange={(e) => setSoLuongGhe(e.target.value)}
            min="1"
            max="12"
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded text-white focus:outline-none focus:border-orange-500"
            placeholder="Số lượng ghế"
          />
        </div>
      </div>

      <button
        onClick={handleStartSelection}
        disabled={!tenKhachHang.trim() || !soLuongGhe || soLuongGhe <= 0}
        className="w-full md:w-auto px-8 py-3 bg-white text-black font-semibold rounded hover:bg-gray-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Bắt đầu chọn ghế
      </button>
    </div>
  );
};

export default FormNhapThongTin;
