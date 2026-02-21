import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { GiNoodles } from "react-icons/gi";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
import { MdFoodBank } from "react-icons/md";
const Categories = [
  {
    id: 1,
    name: "All",
    icon: <TiThSmallOutline className="w-15 h-15 text-green-500" />,
  },
  {
    id: 2,
    name: "Breakfast",
    icon: <MdOutlineFreeBreakfast className="w-15 h-15 text-green-500" />,
  },
  {
    id: 3,
    name: "Soup",
    icon: <LuSoup className="w-15 h-15 text-green-500" />,
  },
  {
    id: 4,
    name: "Noodles",
    icon: <GiNoodles className="w-15 h-15 text-green-500" />,
  },
  {
    id: 5,
    name: "Maincourse",
    icon: <MdFoodBank className="w-15 h-15 text-green-500" />,
  },
  {
    id: 6,
    name: "Pizza",
    icon: <GiFullPizza className="w-15 h-15 text-green-500" />,
  },
  {
    id: 7,
    name: "Burger",
    icon: <GiHamburger className="w-15 h-15 text-green-500" />,
  },
];
export default Categories;
