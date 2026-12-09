import { useEffect } from "react";
import { useState } from "react";
import { getAllShoes } from "../services/ShoeService";
import ShoeList from "../components/ShoeList";
import ShoeForm from "../components/ShoeForm";

const ShoeManagement = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [update, setUpdate] = useState("");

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

  const handleSetDataUpdate = (id) => {
    // console.log("id: ", id)
    setUpdate(id)
  }

  if (loading) {
    return <h3>Đang tải dữ liệu...</h3>;
  }
  return (
    <>
      <h1>Quản lý Giày</h1>
      <ShoeForm onSuccess={handleSuccess} updateData={update} />
      <ShoeList data={data} onSuccess={handleSuccess} onHandleUpdate={handleSetDataUpdate} />
    </>
  );
};

export default ShoeManagement;
