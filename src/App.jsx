import Homepage from "./pages/Homepage"
import About from "./pages/About"
import Products from "./pages/Products"
import DetailProduct from "./pages/DetailProduct";
import { BrowserRouter, Routes, Route } from "react-router-dom"


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" Component={Homepage}></Route>
        <Route path="/about" Component={About}></Route>
        <Route path="/products" Component={Products}></Route>
        <Route path="/products/:id" Component={DetailProduct}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
