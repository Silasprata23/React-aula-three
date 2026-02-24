import { useEffect, useState } from 'react';
import PoKeCard from './components/pokecard';
//import Card from './components/card';


function App() {

  const [data, setdata] = useState({})

  useEffect(()=> {

    fetch("https://fakestoreapi.com/https://pokeapi.co/api/v2/pokemon/pikachu/10")
    .then((response) => response.json() )
    .then((data) => setdata(data))
    


  },[])

  console.log("aqui é o state" , data);
  


  return (
    <PoKeCard
    name={data.name}
    image={data.sprites.front_default}
    type={data.type[0].type.name}
    />
    
    // <>
    // <h1>Items</h1>
    // <Card
    // title={data.title}
    // description={data.description}
    // price={data.price}
    // category={data.category}
    // src={data.image}
    // />
    
    // </>
  );
}

export default App;
