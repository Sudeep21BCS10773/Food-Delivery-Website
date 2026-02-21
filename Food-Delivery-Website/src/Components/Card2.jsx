// import React from "react";
// import image1 from "../assets/image1.jpeg";
// function Card2() {
//   return (
//     <div className="w-full h-30 bg-red-100">
//       <div className="w-60 h-full bg-slate-200">
//         <div className="w-60 h-full overflow-hidden">
//           <img src="" alt="" />
//         </div>
//         <div>
//           <div>Pancakes</div>
//           <div></div>
//         </div>
//       </div>
//       <div></div>
//     </div>
//   );
// }

// export default Card2;
import React from "react";
import image1 from "../assets/image1.jpeg";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { ReducerType } from "@reduxjs/toolkit";
import { RemoveItem } from "../redux/cartSlice";
import { IncrementQty } from "../redux/cartSlice";
import { DecrementQty } from "../redux/cartSlice";
function Card2({ name, id, price, image, qty }) {
  const dispatch = useDispatch();
  return (
    <div className="w-full h-30 p-2 rounded-lg shadow-lg flex justify-between  ">
      <div className="w-90 h-26.5   flex gap-4 rounded-lg ">
        <div className="w-60 h-full overflow-hidden rounded-md">
          <img src={image} alt="" className="object-cover rounded-lg" />
        </div>
        <div className="w-40 h-full flex flex-col gap-5">
          <div className="text-lg text-gray-600 font-semibold ">{name}</div>
          <div className="w-25 h-12.5 bg-slate-400 flex rounded-lg overflow-hidden shadow-lg font-semibold border-2 border-green-400 text-xl">
            <button
              className="w-4/5 h-full bg-white  flex justify-center items-center text-green-400 hover:bg-gray-400 "
              onClick={() => {
                qty > 1 ? dispatch(DecrementQty(id)) : 1;
              }}
            >
              -
            </button>
            <span className="w-40 h-full flex flex-col gap-5 bg-slate-200 justify-center items-center  text-green-400">
              {qty}
            </span>
            <button
              className="w-4/5 h-full bg-white flex justify-center items-center text-green-400 hover:bg-gray-400"
              onClick={() => {
                dispatch(IncrementQty(id));
              }}
            >
              +
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-start items-end gap-8">
        <span className="text-xl text-green-400 font-semibold">
          Rs{price}/-
        </span>
        <RiDeleteBin6Line
          className="text-red-500 w-7 h-7  cursor-pointer"
          onClick={() => dispatch(RemoveItem(id))}
        />
      </div>
    </div>
  );
}

export default Card2;
