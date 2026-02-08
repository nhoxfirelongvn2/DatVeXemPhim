import { useState, useEffect } from 'react';
import useLocalStorage from './useLocalStorage';
import danhSachGheData from '../danhSachGhe.json';

const useDatVe = () => {
  const [danhSachGhe, setDanhSachGhe] = useLocalStorage('danhSachGhe', danhSachGheData);
  const [currentSelection, setCurrentSelection] = useLocalStorage('currentSelection', {
    ten: '',
    gheDangChon: []
  });

  const [tenKhachHang, setTenKhachHang] = useState('');
  const [soLuongGhe, setSoLuongGhe] = useState('');
  const [danhSachGheDangChon, setDanhSachGheDangChon] = useState([]);
  const [isStarted, setIsStarted] = useState(false);

  // Load dữ liệu từ localStorage khi component mount
  useEffect(() => {
    if (currentSelection.ten && currentSelection.gheDangChon.length > 0) {
      setTenKhachHang(currentSelection.ten);
      setDanhSachGheDangChon(currentSelection.gheDangChon);
      setIsStarted(true);
    }
  }, []);

  // Lưu selection hiện tại khi có thay đổi
  useEffect(() => {
    if (isStarted) {
      setCurrentSelection({
        ten: tenKhachHang,
        gheDangChon: danhSachGheDangChon
      });
    }
  }, [danhSachGheDangChon, tenKhachHang, isStarted]);

  // Bắt đầu chọn ghế
  const handleStartSelection = () => {
    if (tenKhachHang.trim() && soLuongGhe > 0) {
      setIsStarted(true);
      setDanhSachGheDangChon([]);
    }
  };

  // Chọn ghế
  const handleChonGhe = (hangIndex, gheIndex) => {
    if (!isStarted) return;

    const ghe = danhSachGhe[hangIndex].danhSachGhe[gheIndex];
    
    // Không cho chọn ghế đã đặt hoặc ghế header
    if (ghe.daDat || ghe.gia === 0) return;

    const soGhe = ghe.soGhe;
    const isSelected = danhSachGheDangChon.includes(soGhe);

    if (isSelected) {
      // Bỏ chọn ghế
      setDanhSachGheDangChon(danhSachGheDangChon.filter(g => g !== soGhe));
    } else {
      // Chọn ghế mới (kiểm tra số lượng)
      if (danhSachGheDangChon.length < parseInt(soLuongGhe)) {
        setDanhSachGheDangChon([...danhSachGheDangChon, soGhe]);
      } else {
        alert(`Bạn chỉ có thể chọn tối đa ${soLuongGhe} ghế!`);
      }
    }
  };

  // Xác nhận đặt ghế
  const handleXacNhanDatGhe = () => {
    if (danhSachGheDangChon.length === 0) {
      alert('Vui lòng chọn ít nhất một ghế!');
      return;
    }

    // Cập nhật trạng thái ghế đã đặt
    const updatedDanhSachGhe = danhSachGhe.map(hang => ({
      ...hang,
      danhSachGhe: hang.danhSachGhe.map(ghe => {
        if (danhSachGheDangChon.includes(ghe.soGhe)) {
          return { ...ghe, daDat: true };
        }
        return ghe;
      })
    }));

    setDanhSachGhe(updatedDanhSachGhe);

    alert(`Đặt vé thành công!\nKhách hàng: ${tenKhachHang}\nGhế: ${danhSachGheDangChon.join(', ')}`);
    
    // Reset
    handleHuy();
  };

  // Hủy chọn ghế
  const handleHuy = () => {
    setDanhSachGheDangChon([]);
    setTenKhachHang('');
    setSoLuongGhe('');
    setIsStarted(false);
    setCurrentSelection({ ten: '', gheDangChon: [] });
  };

  // Reset tất cả dữ liệu
  const handleResetAll = () => {
    if (window.confirm('Bạn có chắc muốn reset tất cả dữ liệu?')) {
      setDanhSachGhe(danhSachGheData);
      handleHuy();
    }
  };

  // Tính tổng tiền
  const tinhTongTien = () => {
    let total = 0;
    danhSachGhe.forEach(hang => {
      hang.danhSachGhe.forEach(ghe => {
        if (danhSachGheDangChon.includes(ghe.soGhe)) {
          total += ghe.gia;
        }
      });
    });
    return total;
  };

  return {
    // State
    danhSachGhe,
    tenKhachHang,
    setTenKhachHang,
    soLuongGhe,
    setSoLuongGhe,
    danhSachGheDangChon,
    isStarted,
    // Functions
    handleStartSelection,
    handleChonGhe,
    handleXacNhanDatGhe,
    handleHuy,
    handleResetAll,
    tinhTongTien
  };
};

export default useDatVe;
