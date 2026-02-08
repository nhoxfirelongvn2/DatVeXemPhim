import React from 'react';

const BangXacNhan = ({
  tenKhachHang,
  danhSachGheDangChon,
  tongTien,
  handleXacNhanDatGhe,
  handleHuy,
  handleResetAll
}) => {
  return (
    <div className="max-w-4xl mx-auto bg-gray-900 bg-opacity-90 p-6 rounded-lg shadow-2xl fade-in">
      <div className="overflow-x-auto">
        <table className="w-full text-white border-collapse">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="p-3 text-left">Tên</th>
              <th className="p-3 text-left">Số lượng ghế</th>
              <th className="p-3 text-left">Ghế</th>
              <th className="p-3 text-left">Tổng tiền</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-700">
              <td className="p-3">{tenKhachHang}</td>
              <td className="p-3">{danhSachGheDangChon.length || 0}</td>
              <td className="p-3">
                {danhSachGheDangChon.length > 0
                  ? danhSachGheDangChon.join(', ')
                  : '---'}
              </td>
              <td className="p-3 text-green-400 font-bold">
                {tongTien.toLocaleString('vi-VN')} VNĐ
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-4 mt-6 justify-center">
        <button
          onClick={handleXacNhanDatGhe}
          disabled={danhSachGheDangChon.length === 0}
          className="px-8 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Xác nhận
        </button>

        <button
          onClick={handleHuy}
          className="px-8 py-3 bg-gray-600 text-white font-semibold rounded hover:bg-gray-700 transition"
        >
          Hủy
        </button>

        <button
          onClick={handleResetAll}
          className="px-8 py-3 bg-red-600 text-white font-semibold rounded hover:bg-red-700 transition"
        >
          Reset All
        </button>
      </div>
    </div>
  );
};

export default BangXacNhan;
