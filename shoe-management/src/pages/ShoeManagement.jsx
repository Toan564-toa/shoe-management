import { useEffect } from "react";
import { useState } from "react";
import { getAllShoes } from "../services/ShoeService";
import ShoeList from "../components/ShoeList";
import ShoeForm from "../components/ShoeForm";

const ShoeManagement = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    const res = await getAllShoes();
    // console.log("res: ", res);
    setData(res?.data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSuccess = () => {
    fetchData()
  }

  if (loading) {
    return <h3>Đang tải dữ liệu...</h3>;
  }
  return (
    <>
      <h1>Quản lý Giày</h1>
      <ShoeForm onSuccess={handleSuccess} />
      <ShoeList data={data} onSuccess={handleSuccess} />
    </>
  );
};

export default ShoeManagement;
