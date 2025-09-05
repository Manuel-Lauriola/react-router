import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
      <ul className='list-unstyled d-flex justify-content-center gap-5 my-3'>
        <li><NavLink to={"/"}>Homepage</NavLink></li>
        <li><NavLink to={"/about"}>Chi siamo</NavLink></li>
        <li><NavLink to={"/products"}>I nostri prodotti</NavLink></li>
      </ul>
    </nav>
  )
}

export default Navbar
