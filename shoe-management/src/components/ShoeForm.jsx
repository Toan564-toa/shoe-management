import { useEffect, useState } from "react";
import {
  createShoe,
  getShoeById,
  updateShoeById,
} from "../services/ShoeService";

const ShoeForm = ({ onSuccess, updateData }) => {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [color, setColor] = useState("");
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(0);
  const [size, setSize] = useState("");
  const [dataU, setDataU] = useState([]);

  const fetchData = async () => {
    if (updateData) {
      const res = await getShoeById(updateData);
      return setDataU(res?.data || []);
    }
  };

  useEffect(() => {
    fetchData();
  }, [updateData]);

  useEffect(() => {
    if (dataU) {
      setName(dataU?.name);
      setBrand(dataU?.brand);
      setColor(dataU?.color);
      setPrice(dataU?.price);
      setSize(dataU?.size);
      setQuantity(dataU?.quantity);
    }
  }, [dataU]);

  const resetForm = () => {
    setName("");
    setBrand("");
    setColor("");
    setPrice(0);
    setSize("");
    setQuantity(0);
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    const obj = {
      name,
      brand,
      color,
      price: Number(price),
      quantity: Number(quantity),
      size,
    };
    console.log("obj: ", obj);
    try {
      let res;
      if (updateData) {
        res = await updateShoeById(updateData, obj);
      } else {
        res = await createShoe(obj);
      }
      if (!res) {
        return alert("Thêm thất bại!");
      }
      if (updateData) {
        alert("Cập nhật thành công!");
      } else {
        alert("Thêm thành công!");
      }
      onSuccess();
      resetForm();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor="name">Tên sản phẩm</label>
          <input
            type="text"
            name=""
            id="name"
            placeholder="Nhập tên sản phẩm..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="brand">Tên hãng</label>
          <input
            type="text"
            name=""
            id="brand"
            placeholder="Nhập tên hãng..."
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="size">Kích cỡ</label>
          <input
            type="text"
            name=""
            id="size"
            placeholder="Nhập kích cỡ..."
            value={size}
            onChange={(e) => setSize(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="color">Màu sắc</label>
          <input
            type="text"
            name=""
            id="color"
            placeholder="Nhập màu sắc..."
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="price">Giá</label>
          <input
            type="number"
            name=""
            id="price"
            placeholder="Nhập giá..."
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="quantity">Số lượng</label>
          <input
            type="number"
            name=""
            id="quantity"
            placeholder="Nhập số lượng..."
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>
        <div>
          <button type="submit">Xác nhận</button>
        </div>
      </form>
    </>
  );
};

export default ShoeForm;
