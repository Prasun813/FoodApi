import { createContext, useReducer } from "react"
import Navbar from '../Header/Navbar';
import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";
import Cart from "../../page/Cart";

const HandleReducer = (state,action)=>{
  switch(action.type){
    case "Add":
      return {count: [...state.count, action.payload] }
  }
}

const ItemsContext = createContext()

const CartContext = () => {
  const [state,dispatch] = useReducer(HandleReducer, { count: [] })
  return (
    <>
    <ItemsContext.Provider value={{state,dispatch}}>
        <Navbar />

        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </ItemsContext.Provider>
    </>
  )
}

export default CartContext
export { ItemsContext }