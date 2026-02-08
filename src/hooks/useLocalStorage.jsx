import { useState, useEffect } from 'react';

const useLocalStorage = (key, initialValue) => {
  // State để lưu giá trị
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Lấy dữ liệu từ localStorage
      const item = window.localStorage.getItem(key);
      // Parse và trả về hoặc trả về initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  // Return một wrapper function để lưu giá trị mới
  const setValue = (value) => {
    try {
      // Cho phép value là một function như useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // Lưu vào state
      setStoredValue(valueToStore);
      // Lưu vào localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue];
};

export default useLocalStorage;
