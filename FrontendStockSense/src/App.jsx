import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./Pages/Dashboard";
import Category from "./Pages/Category";
import CategoryForm from "./Pages/CategoryForm";
import Product from "./Pages/Products";
import ProductForm from "./Pages/ProductForm";
import StockIn from "./Pages/StockIn";
import StockOut from "./Pages/StockOut";
import StockHistory from "./Pages/StockHistory";
import SalesAnalytics from "./Pages/SalesAnalytics";
import CreateSale from "./Pages/CreateSale";
import SalesHistory from "./Pages/SalesHistory";
import Login from "./Pages/Login";

import Layout from "./Components/Layout";
import ProtectedRoute from "./Components/ProtectedRoute";

import { AuthProvider } from "./Context/AuthContext";

const App = () => {

    return (

        <AuthProvider>

            <Routes>

                <Route path="/login" element={<Login />} />

                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <Layout />
                        </ProtectedRoute>
                    }
                >

                    <Route index element={<Dashboard />} />

                    <Route path="categories"
                        element={
                            <ProtectedRoute allowedRoles={["ADMIN"]}>
                                <Category />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="categories/create"
                        element={
                            <ProtectedRoute allowedRoles={["ADMIN"]}>
                                <CategoryForm />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="categories/edit/:id"
                        element={
                            <ProtectedRoute allowedRoles={["ADMIN"]}>
                                <CategoryForm />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="products" element={<Product />} />

                    <Route path="products/create"
                        element={
                            <ProtectedRoute allowedRoles={["ADMIN"]}>
                                <ProductForm />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="products/edit/:id"
                        element={
                            <ProtectedRoute allowedRoles={["ADMIN"]}>
                                <ProductForm />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="stock-in" element={<StockIn />} />
                    <Route path="stock-out" element={<StockOut />} />
                    <Route path="stock-history" element={<StockHistory />} />
                    <Route path="sales-analytics" element={<SalesAnalytics />} />
                    <Route path="sales" element={<CreateSale />} />
                    <Route path="sales-history" element={<SalesHistory />} />

                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>

        </AuthProvider>
    );
};

export default App;