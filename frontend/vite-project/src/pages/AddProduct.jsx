import { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../redux/productSlice";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const [data, setData] = useState({});
  const [file, setFile] = useState(null); 
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.keys(data).forEach((key) => formData.append(key, data[key]));
    if (file) formData.append("thumbnail", file);

    await dispatch(addProduct(formData));
    navigate("/products");
  };

  const fields = [
    { key: "title", label: "Product Title" },
    { key: "description", label: "Description" },
    { key: "price", label: "Price" },
    { key: "category", label: "Category" },
    { key: "brand", label: "Brand" },
    { key: "stock", label: "Stock Quantity" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 flex justify-center items-center">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 border border-gray-200">

        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6 tracking-wide">
          Add New Product
        </h1>

        <form onSubmit={submit} className="space-y-6">

        
          {fields.map((item) => (
            <div key={item.key} className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-sm text-gray-600">
                {item.label}
              </label>

              <input
                type="text"
                className="w-full p-3 rounded-xl border border-gray-300 
                           focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                           outline-none transition-all shadow-sm hover:shadow-md"
                onChange={(e) =>
                  setData({ ...data, [item.key]: e.target.value })
                }
              />
            </div>
          ))}

        
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-white px-1 text-sm text-gray-600">
              Thumbnail Image
            </label>

            <input
              type="file"
              accept="image/*"
              className="w-full p-3 rounded-xl border border-gray-300 bg-white 
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                         outline-none transition-all shadow-sm hover:shadow-md"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>

        
          <button
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 
                       text-white font-semibold shadow-md hover:opacity-95 
                       active:scale-95 transition-all cursor-pointer"
          >
            + Add Product
          </button>

        </form>
      </div>
    </div>
  );
}
