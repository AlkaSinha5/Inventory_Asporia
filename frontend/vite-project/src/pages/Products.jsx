import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, deleteProduct } from "../redux/productSlice";
import { Link } from "react-router-dom";

export default function Products() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.list);

  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    dispatch(deleteProduct(deleteId));
    setShowConfirm(false);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
  };

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <>
      <div className="p-6 max-w-7xl mx-auto">
        
    
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-semibold">Products</h1>

          <Link
            to="/add"
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-2 rounded-lg shadow"
          >
            + Add Product
          </Link>
        </div>


        <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {products.map((p) => (
            <div
              key={p._id}
              className="bg-white border border-gray-100 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1"
            >
            <img
  src={p.thumbnail || "https://via.placeholder.com/300x200?text=No+Image"}
  alt={p.thumbnail}
  className="h-52 object-contain mix-blend-multiply"
/>


          
              <div className="p-5">
                <h2 className="text-lg font-semibold text-gray-900 line-clamp-1">
                  {p.title}
                </h2>

                <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                  {p.description}
                </p>

                <p className="text-xs text-gray-500 mt-2">
                  <span className="font-medium">Category:</span> {p.category}
                </p>
                <p className="text-xs text-gray-500">
                  <span className="font-medium">Brand:</span> {p.brand}
                </p>

                <p className="text-xs text-gray-600 mt-2">
                  Stock: <span className="font-bold">{p.stock}</span>
                </p>

                <p className="text-xl font-bold text-green-600 mt-3">
                  ₹{p.price}
                </p>

  
                <div className="flex items-center justify-between mt-6">
                  <Link
                    to={`/edit-product/${p._id}`}
                    className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 active:scale-95 transition-all"
                  >
                    Edit
                  </Link>

                  <button
  onClick={() => handleDeleteClick(p._id)}
  className="px-4 py-2 text-sm bg-gradient-to-r from-red-500 to-red-700 
             text-white rounded-lg shadow-md hover:opacity-90 active:scale-95 
             transition-all cursor-pointer"
>
  Delete
</button>

                </div>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <p className="text-center text-gray-500 mt-10 text-lg">
            No products available • Add some!
          </p>
        )}
      </div>

     
      {showConfirm && (
        <div className="fixed inset-0 bg-gray-200 bg-opacity-40 flex justify-center items-center backdrop-blur-sm z-50 transition-opacity animate-fadeIn">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-80 transform transition-all duration-300 scale-100">
            <h2 className="text-xl font-bold text-gray-900 text-center">
              Confirm Delete
            </h2>

            <p className="text-gray-600 text-center mt-2">
              Are you sure you want to delete this product?
              <br />
              This action cannot be undone.
            </p>

            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={cancelDelete}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 active:scale-95 transition"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 active:scale-95 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
