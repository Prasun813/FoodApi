import { useContext } from "react";
import { ItemsContext } from "../Component/Header/CartContext";


const Cart = () => {

  const {state} = useContext(ItemsContext);

  return (
    <>
      <section>
        <div className="container">
          <div className="row">
            {state.count.map((a)=>{
             return console.log(a);
            })}
          </div>
        </div>
     
      </section>
    </>
  );
};

export default Cart;
