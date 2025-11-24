import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { updateProduct } from "../redux/productSlice";
import api from "../api/axiosInstance";
import { useParams, useNavigate } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams();
  const [data, setData] = useState({});
  const [thumbnailFile, setThumbnailFile] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();


  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setData(res.data));
  }, [id]);


  const submit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

   
    Object.keys(data).forEach((key) => {
      if (key !== "thumbnail") {
        formData.append(key, data[key]);
      }
    });

  
    if (thumbnailFile) {
      formData.append("thumbnail", thumbnailFile);
    }

    await dispatch(updateProduct({ id, data: formData }));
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

        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
          Edit Product
        </h1>

        <form onSubmit={submit} className="space-y-6">
          {fields.map((item) => (
            <div key={item.key} className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-sm text-gray-600">
                {item.label}
              </label>

              <input
                type="text"
                value={data[item.key] || ""}
                onChange={(e) =>
                  setData({ ...data, [item.key]: e.target.value })
                }
                className="w-full p-3 rounded-xl border border-gray-300 
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                outline-none transition-all shadow-sm hover:shadow-md"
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
              onChange={(e) => setThumbnailFile(e.target.files[0])}
              className="w-full p-3 rounded-xl border border-gray-300 
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
              outline-none transition-all shadow-sm hover:shadow-md"
            />
          </div>


          <div className="w-full flex justify-center">
            <img
              src={
                thumbnailFile
                  ? URL.createObjectURL(thumbnailFile)
                  : data.thumbnail
                  ? `http://localhost:5000/${data.thumbnail}`
                  : "https://via.placeholder.com/300x200?text=No+Image"
              }
              alt="thumbnail"
              className="h-48 object-contain border rounded-xl bg-gray-50 p-2"
            />
          </div>

          <button
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 
            text-white font-semibold shadow-md hover:opacity-95 
            active:scale-95 transition-all cursor-pointer"
          >
            Update Product
          </button>
        </form>
      </div>
    </div>
  );
}
