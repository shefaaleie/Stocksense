import Dashboard from './Pages/Dashboard'
import Category from './Pages/Category'
import { Routes, Route } from "react-router-dom";
import Layout from './Components/Layout';
import CategoryForm from './Pages/CategoryForm';
import Product from './Pages/Products';
import ProductForm from './Pages/ProductForm';
import StockIn from './Pages/StockIn';
import StockOut from './Pages/StockOut';
import StockHistory from './Pages/StockHistory';
import SalesAnalytics from './Pages/SalesAnalytics';
import CreateSale from './Pages/CreateSale';
import SalesHistory from "./Pages/SalesHistory";

const App = () => {
  return (
    <div>



      <Routes>
        <Route path="/" element={<Layout />} >
          <Route index element={<Dashboard />} />
          <Route path="categories" element={<Category />} />
          <Route path="categories/create" element={<CategoryForm />} />
          <Route path="categories/edit/:id" element={<CategoryForm />} />
          <Route path="products" element={<Product />} />
          <Route path="products/create" element={<ProductForm />} />
          <Route path="products/edit/:id" element={<ProductForm />} />
          <Route path="stock-in" element={<StockIn/>} />
          <Route path="stock-out" element={<StockOut/>} />
          <Route path="stock-history" element={<StockHistory />} />
          <Route path="/sales-analytics" element={<SalesAnalytics />} />
          <Route path="/sales" element={<CreateSale />} />
          <Route path="/sales-history" element={<SalesHistory />} />
        </Route>

      </Routes>


    </div>
  )
}

export default App
