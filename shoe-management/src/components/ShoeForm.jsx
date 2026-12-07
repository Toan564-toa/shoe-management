const ShoeForm = () => {
  return <>
    <form >
        <div>
            <label htmlFor="name">Tên sản phẩm</label>
            <input type="text" name="" id="name" placeholder="Nhập tên sản phẩm..."/>
        </div>
        <div>
            <label htmlFor="brand">Tên hãng</label>
            <input type="text" name="" id="brand" placeholder="Nhập tên hãng..."/>
        </div>
        <div>
            <label htmlFor="size">Kích cỡ</label>
            <input type="text" name="" id="size" placeholder="Nhập tên hãng..."/>
        </div>
        <div>
            <label htmlFor="color">Màu sắc</label>
            <input type="text" name="" id="color" placeholder="Nhập tên hãng..."/>
        </div>
        <div>
            <label htmlFor="price">Giá</label>
            <input type="text" name="" id="price" placeholder="Nhập tên hãng..."/>
        </div>
        <div>
            <label htmlFor="quantity">Số lượng</label>
            <input type="text" name="" id="quantity" placeholder="Nhập tên hãng..."/>
        </div>
        <div>
            <button>Xác nhận</button>
        </div>
    </form>
  </>;
};

export default ShoeForm;
