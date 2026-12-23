import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./Dashboard/Dashboard";
import DashboardHome from "./Dashboard/DashboardHome";
import Users from "./Dashboard/Users";
import Products from './Dashboard/Products';
import Logout from "./Dashboard/Logout";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path='/' element = {<Dashboard/>}>

          <Route index element={<DashboardHome/>} />
          <Route path="users" element={<Users/>} />
          <Route path="products" element={<Products/>} />

        </Route>
        <Route path="/logout" element={<Logout/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
