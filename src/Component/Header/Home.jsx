import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Button, Card } from "react-bootstrap";
import { ItemsContext } from "./CartContext";

const Home = () => {
  const {dispatch} = useContext(ItemsContext);
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get(`https://www.themealdb.com/api/json/v1/1/search.php?s`)
      .then((res) => {
        setData(res.data.meals);
        // console.log(res.data.meals);
      });
  },[]);
  return (
    <>
      <div className="container">
        <div className="row">
          {data.map((elem,iii) => {
            return<div className="col-2" key={iii}>
              <div className="innerCard">
                <Card style={{ width: "18rem" }}>
                  <Card.Img variant="top" src={elem.strMealThumb} id="image"/>
                  <Card.Body>
                    <Card.Title key={elem.idMeal}>{elem.strMeal}</Card.Title> 
                    <Card.Text>
                      <p>{elem.strCategory}</p>
                      <h5>{elem.strArea}</h5>
                    </Card.Text>
                    <Button variant="primary" onClick={() => dispatch({type: "Add"})}>Add to cart</Button>
                  </Card.Body>
                </Card>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  );
};

export default Home;
