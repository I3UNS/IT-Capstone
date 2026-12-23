import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Books from "./pages/Books";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import BookDetails from "./components/BookDetails/BookDetails";
import { useDispatch, useSelector } from "react-redux";
import { authActions } from "./store/auth";
import Wishlists from "./components/Profile/Wishlists";
import OrderHistory from "./components/Profile/OrderHistory";
import Settings from "./components/Profile/Settings";
import Orders from "./pages/Orders";
import AddBook from "./pages/AddBook";
import UpdateBook from "./pages/UpdateBook";

const App = () => {

  const dispatch = useDispatch();
  const role = useSelector((state) => state.auth.role);

  useEffect(() => {
    if(
      localStorage.getItem("id") &&
      localStorage.getItem("role") &&
      localStorage.getItem("token")
    ){
      dispatch(authActions.login());
      dispatch(authActions.changeRole(localStorage.getItem("role")));
    }
  }, []);

  return (
  <div>
      <Navbar />
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/books" element={<Books />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} > 
          {role === "user" ? ( 
            <Route index element={<Wishlists />}/> 
          ) : ( 
            <Route index element={<Orders />}/> 
          )}
          {role === "admin" && (
            <>
            <Route path="/profile/add-book" element={<AddBook />}/>
            </>
          )}
          <Route path="/profile/orderHistory" element={<OrderHistory />}/>
          <Route path="/profile/settings" element={<Settings />}/>
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/updateBook/:id" element={<UpdateBook />} />
        <Route path="/book-details/:id" element={<BookDetails />} />
      </Routes>
      <Footer />
  </div>
  );
};

export default App;