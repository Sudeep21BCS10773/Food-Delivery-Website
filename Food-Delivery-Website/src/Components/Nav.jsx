import React, { useEffect } from "react";
import { MdFastfood } from "react-icons/md";
import { IoSearchOutline } from "react-icons/io5";
import { FiShoppingBag } from "react-icons/fi";
import { dataContext } from "../context/UserContext";
import { useContext } from "react";
import { food_items } from "../Food";
import { useSelector } from "react-redux";
function Nav() {
  let { input, setInput, cate, setCate, showCart, setShowCart } =
    useContext(dataContext);
  useEffect(() => {
    const newList = food_items.filter((item) =>
      item.food_name.toLowerCase().includes(input.toLowerCase()),
    );
    setCate(newList);
  }, [input]);
  let items = useSelector((state) => state.cart);

  return (
    <div className="w-full h-full flex justify-between items-center p-4 md:p-4">
      <div className="w-18 h-18 bg-white flex justify-center items-center rounded-md shadow-xl">
        <MdFastfood className="h-15 w-15 text-green-500 " />
      </div>
      <form
        className="w-40 h-18 bg-white flex items-center p-5 gap-5 rounded-md shadow-xl md:w-200"
        onSubmit={(e) => e.preventDefault()}
      >
        <IoSearchOutline className="h-8 w-8 text-green-500" />
        <input
          type="text"
          placeholder="search your dish......"
          className="w-full h-full outline-none text-2xl"
          onChange={(e) => setInput(e.target.value)}
          value={input}
        />
      </form>
      <div
        className="w-18 h-18 bg-white flex justify-center items-center rounded-md shadow-xl relative cursor-pointer "
        onClick={() => {
          setShowCart(true);
        }}
      >
        <span className="absolute top-0 right-0 text-green-500 font-bold text-xl">
          {items.length}
        </span>
        <FiShoppingBag className="h-15 w-15 text-green-500 " />
      </div>
    </div>
  );
}

export default Nav;
