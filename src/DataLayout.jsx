import { Link, NavLink, Outlet, useLocation } from "react-router";
import './data.css';

export default function DataLayout() {
  const location = useLocation();
  return (
    <>
        <div>
            <h1>This is Header</h1>
        </div>
        <div>
          <ul>
            <li><NavLink to="/data/product">Product</NavLink></li>
            <li><NavLink to="/data/customer">Customer</NavLink></li>
            <li><NavLink to="/data/seller">Seller</NavLink></li>
            <li><NavLink to={{
              pathname: '/data/product',
              search: '?category=shoes',
              hash: '#top',
            }}>Products</NavLink></li>
          </ul>
        </div>
        <Outlet />
        <div>
            <h1>This is Footer</h1>
            <p>Location : {location.pathname}{location.search}{location.hash}</p>
        </div>
    </>
  )
}