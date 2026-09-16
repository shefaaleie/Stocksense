import Dashboard from './Pages/Dashboard'
import Category from './Pages/Category'
import { Routes, Route } from "react-router-dom";
import Layout from './Components/Layout';
import CreateCategory from './Pages/CreateCategory';

const App = () => {
  return (
    <div>



      <Routes>
        <Route path="/" element={<Layout />} >
          <Route index element={<Dashboard />} />
          <Route path="categories" element={<Category />} />
          <Route path="categories/create" element={<CreateCategory />} />
        </Route>

      </Routes>


    </div>
  )
}

export default App
