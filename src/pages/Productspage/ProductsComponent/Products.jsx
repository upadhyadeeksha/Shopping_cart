
import { useLocation } from "react-router";
import Cartcount from "../CartComponent/Cart";
import style from "./products.module.css";

import { useNavigate } from "react-router-dom";



import { useState } from "react"; 

const Products=()=>{





const navigate = useNavigate();

   const ItemList=
        
[
  { id: 1, Product_name: "Cinnamon Roll Dough 1" },
  { id: 2, Product_name: "Noise-Canceling Earbuds" },
  { id: 3, Product_name: "LED Makeup Mirror" },
  { id: 4, Product_name: "Bamboo Utensil Set" },
  { id: 5, Product_name: "Garden Tool Belt" },
  { id: 6, Product_name: "Zucchini" },
  { id: 7, Product_name: "Tabletop Fire Pit" },
  { id: 8, Product_name: "Sweet Potatoes" },
  { id: 9, Product_name: "Buffalo Cauliflower Wings" },
  { id: 10, Product_name: "Tea Infuser" },
  { id: 11, Product_name: "Multifunctional Baby Bottle Warmer" },
  { id: 12, Product_name: "Pet Water Fountain with Filtration" },
  { id: 13, Product_name: "Sweet and Spicy Barbecue Sauce" },
  { id: 14, Product_name: "Chocolate Almond Milk" },
  { id: 15, Product_name: "Cinnamon Roll Dough 2" },
  { id: 16, Product_name: "Kettle Chip Variety Pack" },
  { id: 17, Product_name: "Puzzle 3D Model Kit" },
  { id: 18, Product_name: "Electric Wine Opener" },
  { id: 19, Product_name: "Ranch Dressing" },
  { id: 20, Product_name: "Portable Campfire" },
  { id: 21, Product_name: "Multi-Cooker" },
  { id: 22, Product_name: "Laptop Sleeve" },
  { id: 23, Product_name: "Baking Powder" },
  { id: 24, Product_name: "Sculpting Kit" },
  { id: 25, Product_name: "Buffalo Stilton Cheese" },
  { id: 26, Product_name: "Collapsible Storage Crates" },
  { id: 27, Product_name: "Lemon Dill Salmon" },
  { id: 28, Product_name: "Smoked Salmon" },
  { id: 29, Product_name: "Handmade Leather Wallet" },
  { id: 30, Product_name: "Herb Garlic Butter" },
  { id: 31, Product_name: "Classic Caesar Salad Kit" },
  { id: 32, Product_name: "Maple Oatmeal" },
  { id: 33, Product_name: "Bluetooth Tracker" },
  { id: 34, Product_name: "Ice Cream Maker" },
  { id: 35, Product_name: "Nordic Berry Smoothie" },
  { id: 36, Product_name: "Heat-Resistant Silicone Mat" },
  { id: 37, Product_name: "Maple Bacon Popcorn" },
  { id: 38, Product_name: "Blueberry Oatmeal Cups" },
  { id: 39, Product_name: "Wooden Kitchen Utensil Set" },
  { id: 40, Product_name: "Weighted Blanket for Adults" },
  { id: 41, Product_name: "Instant Read Meat Thermometer" },
  { id: 42, Product_name: "Elderberry Syrup Kit" },
  { id: 43, Product_name: "Fresh Basil" },
  { id: 44, Product_name: "Fruit and Nut Energy Bites" },
  { id: 45, Product_name: "Satin Slip Dress" },
  { id: 46, Product_name: "Sweet Potato Tots" },
  { id: 47, Product_name: "Fall-Themed Table Runner" },
  { id: 48, Product_name: "Rechargeable Electric Screwdriver" },
  { id: 49, Product_name: "Slim Fit Chinos" },
  { id: 50, Product_name: "Travel Size Toiletry Bottles" }
];




 const [search, setSearch] = useState("");

const Searchproduct = ItemList.filter(item =>
    item.Product_name.toLowerCase().includes(search.toLowerCase())
  );


    const handleAddToCart = () => {
    setCartCount(cartCount + 1); 
  }



const [cartCount, setCartCount] = useState(0);


const handleLogout = () => {
    localStorage.removeItem('logedin_info');
    navigate("/");
};



  return (
    <div>
        <Cartcount count={cartCount} />
      <input className={style.serchbar} placeholder="You can search your products here!" value={search} onChange={(e) => setSearch(e.target.value)}/>

      <button className={style.logout}onClick={handleLogout}>Logout</button>


     <div className={style.myprod}>  
  {Searchproduct.map((item) => (
    <div className={style.prodbox}>
      <p>{item.id}</p>
      <h2>{item.Product_name}</h2>
      <div className={style.cartdiv}>
        <button onClick={handleAddToCart}>Add to cart</button>
      </div>
    </div>
  ))}
</div>


    </div>
  );

}


export default Products