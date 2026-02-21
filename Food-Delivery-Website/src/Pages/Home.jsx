// import React from "react";
// import Nav from "../Components/Nav";
// import Categories from "../Category";
// function Home() {
//   return (
//     <div className="bg-slate-200 w-full min-h-screen">
//       <Nav />
//       <div className=" flex flex-wrap justify-center items-center gap-4 p-4 ">
//         {Categories.map((item) => {
//           return (
//             <div className="h-50 w-50 bg-white rounded-lg shadow-md flex flex-col itmes-center cursor-pointer hover:scale-105 transition text-3xl mt-2 font-medium">
//               {item.name}
//               {item.icon}
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default Home;
import React, { useState } from "react";
import Nav from "../Components/Nav";
import Categories from "../Category";
import Card from "../Components/Card";
import { food_items } from "../Food";
import { dataContext } from "../context/UserContext";
import { useContext } from "react";
import { RxCross2 } from "react-icons/rx";
import Card2 from "../Components/Card2";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

function Home() {
  let { cate, setCate, input, showCart, setShowCart } = useContext(dataContext);
  function filter(category) {
    if (category == "All") {
      setCate(food_items);
    } else {
      let newList = food_items.filter(
        (item) => item.food_category === category,
      );
      setCate(newList);
    }
  }
  let items = useSelector((state) => state.cart);
  let subtotal = items.reduce(
    (total, item) => total + item.qty * item.price,
    0,
  );
  let deliveryFee = 20;
  let taxes = (subtotal * 0.5) / 100;
  let total = Math.floor(subtotal + deliveryFee + taxes);
  return (
    <div className="bg-slate-200 w-screen min-h-screen">
      <Nav />
      {!input ? (
        <div className="flex flex-wrap justify-center items-center gap-4 p-4">
          {Categories.map((item, index) => {
            return (
              <div
                key={index}
                className="h-40 w-40 bg-white rounded-lg shadow-md flex flex-col items-center justify-center cursor-pointer hover:bg-green-200 transition-all duration-200 "
                onClick={() => filter(item.name)}
              >
                <div className="text-3xl">{item.icon}</div>
                <div className="mt-2  font-bold">{item.name}</div>
              </div>
            );
          })}
        </div>
      ) : null}

      <div className="w-full flex flex-wrap gap-4 px-5 justify-center items-center pt-5 pb-5">
        {cate.length > 1 ? (
          cate.map((item) => (
            <Card
              key={item.id}
              name={item.food_name}
              image={item.food_image}
              price={item.price}
              id={item.id}
              type={item.food_type}
            />
          ))
        ) : (
          <div
            className="text-center text-2xl text-green-500 font-semibold
           "
          >
            No Dish Found!{" "}
          </div>
        )}
      </div>
      <div
        className={` w-full md:w-[40vw] h-full fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 flex flex-col items-center overflow-auto ${showCart ? "translate-x-0" : "translate-x-full "} `}
      >
        <header className="w-full flex justify-between items-center ">
          <span className="  text-green-400 text-2xl font-semibold ">
            Order items
          </span>
          <RxCross2
            className="w-8.5 h-8.5 text-green-400 text-xl font-semibold cursor-pointer hover:text-gray-600"
            onClick={() => setShowCart(false)}
          />
        </header>
        {items.length > 0 ? (
          <>
            <div className="w-full mt-9 flex flex-col gap-8 ">
              {items.map((item, index) => (
                <Card2
                  key={`${item.id}-${index}`}
                  // key={item.id}
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  id={item.id}
                  qty={item.qty}
                />
              ))}
            </div>
            <div className="w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-2 p-8">
              <div className="w-full flex justify-between items-center ">
                <span className="text-lg text-gray-600 font-semibold">
                  Subtotal
                </span>
                <span className="text-green-400 font-semibold text-lg">
                  Rs {subtotal}/-
                </span>
              </div>

              <div className="w-full flex justify-between items-center ">
                <span className="text-lg text-gray-600 font-semibold">
                  DeliveryFee
                </span>
                <span className="text-green-400 font-semibold text-lg">
                  Rs {deliveryFee}/-
                </span>
              </div>

              <div className="w-full flex justify-between items-center ">
                <span className="text-lg text-gray-600 font-semibold">
                  Taxes
                </span>
                <span className="text-green-400 font-semibold text-lg">
                  Rs {taxes}/-
                </span>
              </div>
            </div>

            <div className="w-full flex justify-between items-center p-9 ">
              <span className="text-2xl text-gray-600 font-semibold">
                Total
              </span>
              <span className="text-green-400 font-semibold text-2xl">
                Rs {total}/-
              </span>
            </div>
            <button
              className="w-4/5 p-4 rounded-lg text-white text-xl font-semibold bg-green-500 cursor-pointer hover:bg-green-300 transition-all duration-200 "
              onClick={() => {
                toast.success("Order Placed..");
              }}
            >
              Place Order
            </button>
          </>
        ) : (
          <div
            className="text-center text-2xl text-green-500
          font-semibold pt-5"
          >
            Empty Cart
          </div>
        )}
      </div>
    </div>
  );
}
export default Home;
