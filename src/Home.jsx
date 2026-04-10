import { useNavigate } from "react-router";

export default function Home() {
  const navigate = useNavigate();
  
  function handleClick() {    
    navigate({
      pathname: '/data',
    });
  }

  return (
    <div>
      <h1>Home</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
      <button onClick={handleClick}>Go to Data page</button>
    </div>
  )
}

