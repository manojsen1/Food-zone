import { FaBorderAll } from "react-icons/fa";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { CiBowlNoodles } from "react-icons/ci";
import { MdOutlineFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { FaHamburger } from "react-icons/fa";

  const categories = [

  {
    id: 1,
    name: "All",
    icon: <FaBorderAll className="w-[60px] h-[60px] text-green-600" />

  },
  {
    id: 2,
    name: "breakFast",
    icon: <MdOutlineFreeBreakfast className="w-[60px] h-[60px] text-green-600" />
  },
    {
    id: 3,
    name: "Soups",
    icon: <TbSoup className="w-[60px] h-[60px] text-green-600" />
    },
    {
    id: 4,
    name: "Pasta",
    icon: <CiBowlNoodles className="w-[60px] h-[60px] text-green-600" />
    },
    {
    id: 5,
    name: "main_course",
    icon: <MdOutlineFoodBank className="w-[60px] h-[60px] text-green-600" />

    },
    {
      
    id: 6,
    name: "pizza",
    icon: <GiFullPizza className="w-[60px] h-[60px] text-green-600" />

    },
    {
      
    id: 7,
    name: "burger",
    icon: < FaHamburger className="w-[60px] h-[60px] text-green-600" />

    }
  
]

export default categories;