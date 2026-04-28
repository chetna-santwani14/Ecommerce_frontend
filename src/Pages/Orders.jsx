import { useContext, useEffect, useState } from "react";
import Title from "../components/Title";
import { ShopContext } from "../context/ShopContext";

const Orders = () => {
  const { products, currency, cartItems } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);
  const [orderDate] = useState(new Date());

  useEffect(() => {
    const tempData = [];
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        if (cartItems[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItems[items][item],
          });
        }
      }
    }
    setCartData(tempData);
  }, [cartItems]);

  const getShipmentStatus = () => {
    const statuses = ["Processing", "Shipped", "Out for Delivery", "Delivered"];
    return statuses[Math.floor(Math.random() * statuses.length)];
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Processing":
        return "text-yellow-600";
      case "Shipped":
        return "text-blue-600";
      case "Out for Delivery":
        return "text-blue-600";
      case "Delivered":
        return "text-green-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="border-t pt-14 border-gray-200">
      <div className="text-2xl mb-3">
        <Title text1={"YOUR"} text2={"ORDERS"} />
      </div>

      {cartData.length > 0 ? (
        <div>
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4 p-4 bg-gray-50 rounded">
              <div>
                <p className="text-sm text-gray-600">Order Date</p>
                <p className="font-semibold text-gray-800">
                  {orderDate.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <p
                  className={`font-semibold ${getStatusColor(getShipmentStatus())}`}
                >
                  {getShipmentStatus()}
                </p>
              </div>
            </div>

            {cartData.map((item, index) => {
              const productData = products.find(
                (product) => product._id == item._id,
              );

              return productData ? (
                <div
                  key={index}
                  className="border-t border-b py-5 text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr_0.5fr] items-center gap-4"
                >
                  {/* Product Details */}
                  <div className="flex items-start gap-6">
                    <img
                      src={productData.image[0]}
                      className="w-16 sm:w-20"
                      alt={productData.name}
                    />
                    <div>
                      <p className="text-xs sm:text-lg font-medium">
                        {productData.name}
                      </p>
                      <div className="flex items-center gap-5 mt-2">
                        <p>
                          {currency}
                          {productData.price}
                        </p>
                        <p className="px-2 sm:px-3 sm:py-1 border bg-slate-50">
                          {item.size}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quantity */}
                  <p className="text-center text-sm sm:text-base font-medium">
                    {item.quantity}
                  </p>

                  {/* Shipment Status Badge */}
                  <div className="text-center">
                    <span
                      className={`text-xs font-semibold px-2 py-1 border rounded ${getStatusColor(getShipmentStatus())}`}
                    >
                      {getShipmentStatus()}
                    </span>
                  </div>

                  {/* Track Order Button */}
                  <button className="border border-gray-400 px-2 py-1 sm:px-3 sm:py-2 text-xs sm:text-sm font-medium hover:bg-black hover:text-white transition duration-300">
                    Track
                  </button>
                </div>
              ) : null;
            })}
          </div>
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg mb-4">No orders yet</p>
          <p className="text-gray-400 text-sm">Your orders will appear here</p>
        </div>
      )}
    </div>
  );
};

export default Orders;
