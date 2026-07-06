import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';

import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import RestaurantPage from './pages/Restaurant';
import CartPage from './pages/Cart';
import OrderSuccess from './pages/OrderSuccess';
import Offers from './pages/Offers';
import Help from './pages/Help';
import PrivateRoute from './components/PrivateRoute';
import Admin from './pages/Admin';
import Checkout from './pages/Checkout';
import Track from './pages/Track';
import AboutUs from './pages/AboutUs';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CookiePolicy from './pages/CookiePolicy';
import TermsConditions from './pages/TermsConditions';
import MyOrders from './pages/MyOrders';

import SellerLogin from './pages/seller/SellerLogin';
import SellerRegister from './pages/seller/SellerRegister';
import SellerLayout from './pages/seller/SellerLayout';
import SellerDashboard from './pages/seller/SellerDashboard';
import SellerAddFood from './pages/seller/SellerAddFood';
import SellerManageFood from './pages/seller/SellerManageFood';
import SellerOrders from './pages/seller/SellerOrders';
import SellerRestaurantSettings from './pages/seller/SellerRestaurantSettings';
import SellerProfile from './pages/seller/SellerProfile';
import SellerManageRestaurants from './pages/seller/SellerManageRestaurants';
import SellerRoute from './components/SellerRoute';

import { useTheme } from './context/ThemeContext';
import { useCart } from './context/CartContext';
import IntroAnimation from './components/IntroAnimation';
import Toast from './components/Toast';

function App() {
  const [search, setSearch] = useState("");
  const [showIntro, setShowIntro] = useState(true);
  const { theme } = useTheme();
  const { showToast, toastMessage } = useCart();

  // Check if this is the initial load using sessionStorage
  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
    if (hasSeenIntro) {
      setShowIntro(false);
    }
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem('hasSeenIntro', 'true');
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${
      theme === 'dark' ? 'bg-dark-bg text-dark-text' : 'bg-light-bg text-light-text'
    }`}>
      <IntroAnimation show={showIntro} onComplete={handleIntroComplete} />
      <Toast show={showToast} message={toastMessage} type="success" />
      <Router>
        <Header search={search} setSearch={setSearch} />
        
        <main className="flex-grow pt-20 md:pt-24">
          <Routes>
            <Route path="/" element={<Home search={search} setSearch={setSearch} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/restaurant/:id"
              element={<RestaurantPage search={search} setSearch={setSearch} />}
            />
            <Route
              path="/cart"
              element={
                <PrivateRoute>
                  <CartPage />
                </PrivateRoute>
              }
            />
            <Route path="/offers" element={<Offers />} />
            <Route path="/help" element={<Help />} />
            <Route path="/success" element={<OrderSuccess />} />
            <Route path="/track" element={<Track />} />
            <Route path="/my-orders" element={<PrivateRoute><MyOrders /></PrivateRoute>} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/cookies" element={<CookiePolicy />} />
            <Route path="/terms" element={<TermsConditions />} />
            <Route
              path="/admin"
              element={
                <PrivateRoute>
                  <Admin />
                </PrivateRoute>
              }
            />
            <Route
              path="/checkout"
              element={
                <PrivateRoute>
                  <Checkout />
                </PrivateRoute>
              }
            />
            <Route path="/seller/login" element={<SellerLogin />} />
            <Route path="/seller/register" element={<SellerRegister />} />
            <Route path="/seller" element={<SellerLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route
                path="dashboard"
                element={
                  <SellerRoute>
                    <SellerDashboard />
                  </SellerRoute>
                }
              />
              <Route
                path="manage-restaurants"
                element={
                  <SellerRoute>
                    <SellerManageRestaurants />
                  </SellerRoute>
                }
              />
              <Route
                path="add-food"
                element={
                  <SellerRoute>
                    <SellerAddFood />
                  </SellerRoute>
                }
              />
              <Route
                path="manage-food"
                element={
                  <SellerRoute>
                    <SellerManageFood />
                  </SellerRoute>
                }
              />
              <Route
                path="orders"
                element={
                  <SellerRoute>
                    <SellerOrders />
                  </SellerRoute>
                }
              />
              <Route
                path="restaurant-settings"
                element={
                  <SellerRoute>
                    <SellerRestaurantSettings />
                  </SellerRoute>
                }
              />
              <Route
                path="profile"
                element={
                  <SellerRoute>
                    <SellerProfile />
                  </SellerRoute>
                }
              />
            </Route>
          </Routes>
        </main>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
