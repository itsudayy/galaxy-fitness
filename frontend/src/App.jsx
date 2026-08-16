import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import PrivateRoute from "./components/PrivateRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Membership from "./pages/Membership";
import Assessment from "./pages/Assessment";
import CheckoutSuccess from "./pages/CheckoutSuccess";
import CheckoutCancel from "./pages/CheckoutCancel";
import MemberDashboard from "./pages/Dashboard/MemberDashboard";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import Trainers from "./pages/Trainers";
import TrainerDetail from "./pages/TrainerDetail";
import TrainerDashboard from "./pages/Trainer/TrainerDashboard";
import Classes from "./pages/Classes";
import Store from "./pages/Store";
import Cart from "./pages/Cart";
import Workouts from "./pages/Workouts";
import WorkoutArticle from "./pages/WorkoutArticle";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import News from "./pages/News";
import NewsArticle from "./pages/NewsArticle";
import Explore from "./pages/Explore";
import ExploreTopic from "./pages/ExploreTopic";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <ScrollToTop />
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/membership" element={<Membership />} />
                <Route path="/assessment" element={<Assessment />} />
                <Route path="/trainers" element={<Trainers />} />
                <Route path="/trainers/:id" element={<TrainerDetail />} />
                <Route path="/classes" element={<Classes />} />
                <Route path="/store" element={<Store />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/workouts" element={<Workouts />} />
                <Route path="/workouts/:slug" element={<WorkoutArticle />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/courses/:slug" element={<CourseDetail />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/news" element={<News />} />
                <Route path="/news/:slug" element={<NewsArticle />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/explore/:slug" element={<ExploreTopic />} />
                <Route
                  path="/checkout/success"
                  element={
                    <PrivateRoute>
                      <CheckoutSuccess />
                    </PrivateRoute>
                  }
                />
                <Route path="/checkout/cancel" element={<CheckoutCancel />} />
                <Route
                  path="/dashboard"
                  element={
                    <PrivateRoute>
                      <MemberDashboard />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/admin"
                  element={
                    <PrivateRoute>
                      <AdminDashboard />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/trainer-dashboard"
                  element={
                    <PrivateRoute roles={["trainer"]}>
                      <TrainerDashboard />
                    </PrivateRoute>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
