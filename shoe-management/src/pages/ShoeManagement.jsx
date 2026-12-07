import { useEffect } from "react";
import { useState } from "react";
import { getAllShoes } from "../services/ShoeService";
import ShoeList from "../components/ShoeList";
import ShoeForm from "../components/ShoeForm";

const ShoeManagement = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(false);
      const res = await getAllShoes();
      console.log("res: ", res);
      setData(res?.data || []);
      setLoading(true);
    };
    fetchData();
  }, []);

  if (!loading) {
    return <h3>Đang tải dữ liệu...</h3>;
  }
  return (
    <>
      <h1>Quản lý Giày</h1>
      <ShoeForm />
      <ShoeList data={data} />
    </>
  );
};

export default ShoeManagement;
