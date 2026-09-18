import Dashboard from './Pages/Dashboard'
import Category from './Pages/Category'
import { Routes, Route } from "react-router-dom";
import Layout from './Components/Layout';
import CategoryForm from './Pages/CategoryForm';

const App = () => {
  return (
    <div>



      <Routes>
        <Route path="/" element={<Layout />} >
          <Route index element={<Dashboard />} />
          <Route path="categories" element={<Category />} />
          <Route path="categories/create" element={<CategoryForm />} />
          <Route path="categories/edit/:id" element={<CategoryForm />} />
        </Route>

      </Routes>


    </div>
  )
}

export default App
