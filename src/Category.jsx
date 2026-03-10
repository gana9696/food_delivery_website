import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { CiBowlNoodles } from "react-icons/ci";
import { MdOutlineFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";




 const Categories=[
    
    {
        id:1,
        name:"All",
        icon:<TiThSmallOutline className="h-15 w-15 text-green-500" />
    },
    {
        id:2,
        name:"breakfast",
        icon:<MdOutlineFreeBreakfast  className="h-15 w-15 text-green-600" />

    }
    ,
    {
        id:1,
        name:"soups",
        icon:<TbSoup  className="h-15 w-15 text-green-600"/>

    },
    {
        id:1,
        name:"pasta",
        icon:<CiBowlNoodles  className="h-15 w-15 text-green-600"/>

    },
    {
        id:1,
        name:"main_course",
        icon:<MdOutlineFoodBank  className="h-15 w-15 text-green-600" />

    },
    {
        id:1,
        name:"pizza",
        icon:<GiFullPizza  className="h-15 w-15 text-green-600"/>

    },
    {
        id:1,
        name:"burger",
        icon:<GiHamburger  className="h-15 w-15 text-green-600" />

    },
]

export default Categories