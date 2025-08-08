
import '../node_modules/bootstrap/dist/css/bootstrap.css';
import CartContext from "./Component/Header/CartContext";


const App = () => {
  return (
    <>
    <div className="container-fluid">
       <CartContext />
    </div>
    </>
  )
}

export default App