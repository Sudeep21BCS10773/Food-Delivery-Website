import React from "react";
import image1 from "../assets/image1.jpeg";
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { AddItem } from "../redux/cartSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

function Card({ name, image, id, price, type }) {
  const dispatch = useDispatch();
  return (
    <div className="w-65 h-102 bg-white p-4 rounded-lg shadow-lg flex flex-col gap-3 hover:border-2 border-green-300  ">
      <div className="w-55 h-55 overflow-hidden rounded-lg">
        <img src={image} alt="" className="object-cover" />
      </div>

      <div className="font-semibold text-2xl  ">{name}</div>
      <div className=" w-full flex justify-between items-center">
        <div className="text-lg font-bold text-green-500">Rs {price}/-</div>
        <div className=" flex justify-center items-center text-lg font-semibold text-green-500">
          {type == "veg" ? (
            <LuLeafyGreen />
          ) : (
            <GiChickenOven className=" text-red-500" />
          )}{" "}
          <span>{type}</span>
        </div>
      </div>
      <button
        className="w-full p-4 rounded-lg text-white text-xl font-semibold bg-green-500 cursor-pointer hover:bg-green-300 transition-all duration-200"
        onClick={() => {
          dispatch(
            AddItem({ id: id, name: name, image: image, price: price, qty: 1 }),
          );

          toast.success("item added");
        }}
      >
        Add to Dish
      </button>
    </div>
  );
}

export default Card;
