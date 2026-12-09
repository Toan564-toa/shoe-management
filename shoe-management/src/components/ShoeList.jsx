import { deleteShoeById } from "../services/ShoeService";

const ShoeList = ({ data, onSuccess, onHandleUpdate}) => {
  console.log("data: ", data);

  //     {
  //     "_id": "6b140a87c650531ca1c5663b",
  //     "name": "Air Force 1",
  //     "brand": "Nike",
  //     "size": "42",
  //     "color": "white",
  //     "price": "2500000",
  //     "quantity": "122",
  //     "createdAt": "2026-12-05T12:58:47.064Z",
  //     "updatedAt": "2026-12-05T12:58:47.064Z",
  //     "__v": 0
  // }

  const handleDelete = async (id) => {
    if (confirm("Bạn có chắc muốn xóa??")) {
      const res = await deleteShoeById(id);
      if (!res) {
        return alert("Xóa thất bại!");
      }
      alert("Xóa thành công!");
      onSuccess();
    }
  };

  const handleUpdate = (id) => {
    onHandleUpdate(id)
  };

  return (
    <>
      <table>
        <thead>
          <tr>
            <th>STT</th>
            <th>Tên sản phâm</th>
            <th>Hãng</th>
            <th>Kích cỡ</th>
            <th>Màu sắc</th>
            <th>Giá tiền</th>
            <th>Số lượng</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((item, index) => (
            <tr key={item._id}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>{item.brand}</td>
              <td>{item.size}</td>
              <td>{item.color}</td>
              <td>{item.price}</td>
              <td>{item.quantity}</td>
              <td>
                <button onClick={() => handleUpdate(item._id)}>Sửa</button>
                <button onClick={() => handleDelete(item._id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default ShoeList;
