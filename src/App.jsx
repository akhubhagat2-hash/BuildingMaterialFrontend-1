import React, { Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Dashboard/Navbar";
import { Route, Routes, useLocation, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import ScrollToTop from "./Dashboard/components/ScrollToTop";
import SkeletonLoader from "./Dashboard/components/SkeletonLoader";
import ProductDetail from "./Dashboard/components/ProductDetail";

import UsersProfile from "./Users/UsersProfile";
import UsersDashboard from "./Users/UsersDashboard";
import ForgotPassword from "./Dashboard/components/ForgetPassword";


// ================= ADMIN =================
import AdminLayout from "./Admin/AdminLayout";
import AdminDashboard from "./Admin/Dashboard";
import AdminProducts from "./Admin/Products";
import AdminRoute from "./routes/AdminRoute";
import AddProduct from "./Admin/AddProduct"


// ================= VENDOR =================
import VendorLayout from "./Vendor/VendorLayout";
import VendorDashboard from "./Vendor/Dashboard";
import VendorProducts from "./Vendor/Products";
import VendorRoute from "./routes/VendorRoute";
import ProductFilterBar from "./Dashboard/components/ProductFilterBar";


// ================= LAZY COMPONENTS =================
const About = lazy(() => import("./Dashboard/components/Pages/About"));
const Contact = lazy(() => import("./Dashboard/components/Pages/Contact"));
const Services = lazy(() => import("./Dashboard/components/Pages/Services"));
const Home = lazy(() => import("./Dashboard/components/Pages/Home"));

const Footer = lazy(() => import("./Dashboard/Footer"));
const Sidebar = lazy(() => import("./Dashboard/sidebar/Sidebar"));

const Steeltable = lazy(() => import("./Dashboard/Steeltable"));
const Landing = lazy(() => import("./Dashboard/components/Landing"));

const Cart = lazy(() => import("./Cart"));
const LiveSearch = lazy(() => import("./Dashboard/components/LiveSearch"));
const Checkout = lazy(() => import("./Checkout"));

const Signup = lazy(() => import("./Dashboard/components/Signup"));

const VerifyPayment = lazy(() => import("./Dashboard/components/VerifyPayment"));

const MyOrders = lazy(() => import("./Dashboard/components/MyOrders"));

const Wishlist = lazy(() => import("./Dashboard/components/Wishlist"));

const MainFooter = lazy(() => import("./Dashboard/components/MainFooter"));

const BrandSlider = lazy(() => import("./Dashboard/components/BrandSlider"));

const SiteReviews = lazy(() => import("./Dashboard/components/Reviews"));

const PrivacyPolicy = lazy(() => import("./Dashboard/components/PrivacyPolicy"));

const CookiePolicy = lazy(() => import("./Dashboard/components/CookiePolicy"));

const CookieSettings = lazy(() => import("./Dashboard/components/CookieSettings"));

const TermsConditions = lazy(() => import("./Dashboard/components/TermsConditions"));


// ================= ADMIN LAZY =================
const AdminOrders = lazy(() => import("./Admin/Orders"));

const Users = lazy(() => import("./Admin/Users"));

const Categories = lazy(() => import("./Admin/Categories"));

const Roles = lazy(() => import("./Admin/Roles"));

const AddRole = lazy(() => import("./Admin/AddRole"));

const AddCategory = lazy(() => import("./Dashboard/components/AddCategory"));


// ================= VENDOR LAZY =================
const VendorOrders = lazy(() => import("./Vendor/Orders"));

const Analytics = lazy(() => import("./Vendor/Analytics"));

const Customers = lazy(() => import("./Vendor/Customers"));

const VendorReviews = lazy(() => import("./Vendor/Reviews"));


function App() {

  const location = useLocation();

  // ================= PAGE CHECK =================
  const isAdminPage = location.pathname.startsWith("/admin");

  const isVendorPage = location.pathname.startsWith("/vendor");

  const isLoggedIn =  location.pathname.startsWith("/usersdashboard");


  // ================= SIDEBAR =================
  const hideSidebarRoutes = [
    "/about",
    "/services",
    "/contact",
    "/cart",
    "/wishlist",
    "/signup",
    "/forgotpassword",
    "/checkout",
    "/verifypayment",
    "/myorders",
    "/search",
    "/",
  ];

  const shouldHideSidebar =
    !isLoggedIn ||
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/vendor");


  return (
    <div className="App">

      {/* ================= NAVBAR ================= */}
      {!isAdminPage && !isVendorPage && <Navbar />}

      <ToastContainer />

      <ScrollToTop />

      <div className="flex overflow-x-hidden">

        {/* ================= SIDEBAR ================= */}
        {!shouldHideSidebar && <Sidebar />}

        {/* ================= MAIN CONTENT ================= */}
        <div
          className={`${
            isLoggedIn && !isAdminPage && !isVendorPage
              ? "ml-48 flex-1"
              : "w-full"
          }`}
        >

          <Suspense fallback={<SkeletonLoader />}>

            <Routes>

              {/* ================= WEBSITE ROUTES ================= */}
              <Route path="/" element={<Landing />} />

              <Route path="/home" element={<Home />} />

              <Route path="/about" element={<About />} />

              <Route path="/contact" element={<Contact />} />

              <Route path="/services" element={<Services />} />

              <Route path="/steeltable" element={<Steeltable />} />

              <Route path="/cart" element={<Cart />} />

              <Route path="/search" element={<LiveSearch />} />

              <Route path="/checkout" element={<Checkout />} />

              <Route path="/signup" element={<Signup />} />

              <Route path="/verifypayment" element={<VerifyPayment />} />

              <Route path="/myorders" element={<MyOrders />} />

              <Route path="/wishlist" element={<Wishlist />} />

              <Route path="/mainfooter" element={<MainFooter />} />

              <Route path="/brandslider" element={<BrandSlider />} />

              <Route path="/reviews" element={<SiteReviews />} />

              <Route path="/privacypolicy" element={<PrivacyPolicy />} />

              <Route path="/cookiepolicy" element={<CookiePolicy />} />

              <Route path="/cookiesettings" element={<CookieSettings />} />

              <Route path="/termsconditions" element={<TermsConditions />} />

              <Route path="/skeletonloader" element={<SkeletonLoader />} />

              <Route path="/productdetail" element={<ProductDetail />} />

              <Route path="/usersdashboard" element={<UsersDashboard />} />

              <Route path="/usersprofile" element={<UsersProfile />} />

              <Route path="/productfilterbar" element={<ProductFilterBar/>} />

              <Route path="/forgotpassword" element={<ForgotPassword />} />
          
          


              {/* ================= ADMIN ROUTES ================= */}
              <Route path="/admin" element={ <AdminLayout />}>

                <Route index element={<AdminDashboard />} />

                <Route path="products" element={<AdminProducts />} />

                <Route path="orders" element={<AdminOrders />} />

                <Route path="users" element={<Users />} />

                <Route path="categories" element={<Categories />} />

                <Route path="/admin/categories/add" element={<AddCategory />} />

                <Route path="/admin/products/add" element={<AddProduct />}/>

                <Route path="roles" element={<Roles />} />

                <Route path="/admin/roles/add" element={<AddRole />}/>

              </Route>


              {/* ================= VENDOR ROUTES ================= */}
              <Route path="/vendor" element={<VendorLayout />}>

                <Route index element={<VendorDashboard />} />

                <Route path="products" element={<VendorProducts />} />

                <Route path="orders" element={<VendorOrders />} />

                <Route path="analytics" element={<Analytics />} />

                <Route path="customers" element={<Customers />} />

                <Route path="reviews" element={<VendorReviews />} />

              </Route>

              


              {/* ================= 404 ================= */}
              <Route path="*" element={<Navigate to="/" />} />

            </Routes>

          </Suspense>
        </div>
      </div>


      {/* ================= FOOTER ================= */}
      <div
        className={`${ isLoggedIn ? "ml-48" : "" } overflow-x-hidden`} >
        {!isAdminPage && !isVendorPage && <Footer />}
      </div>

    </div>
  );
}

export default App;