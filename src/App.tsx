// import { BrowserRouter as Router, Routes, Route } from "react-router";
// import SignIn from "./pages/AuthPages/SignIn";
// import SignUp from "./pages/AuthPages/SignUp";
// import NotFound from "./pages/OtherPage/NotFound";
// import UserProfiles from "./pages/UserProfiles";
// import Videos from "./pages/UiElements/Videos";
// import Images from "./pages/UiElements/Images";
// import Alerts from "./pages/UiElements/Alerts";
// import Badges from "./pages/UiElements/Badges";
// import Avatars from "./pages/UiElements/Avatars";
// import Buttons from "./pages/UiElements/Buttons";
// import LineChart from "./pages/Charts/LineChart";
// import BarChart from "./pages/Charts/BarChart";
// import Calendar from "./pages/Calendar";
// import BasicTables from "./pages/Tables/BasicTables";
// import FormElements from "./pages/Forms/FormElements";
// import Blank from "./pages/Blank";
// import AppLayout from "./layout/AppLayout";
// import { ScrollToTop } from "./components/common/ScrollToTop";
// import Home from "./pages/Dashboard/Home";
// import LoginForm from "./components/auth/LoginForm";
// import AddProduct from "./components/products/AddProduct";
// import ProductsList from "./components/products/ProductsList";
// import ProductDetails from "./components/products/ProductDetails";
// import TestimonialsList from "./components/testimonials/TestimonialsList";
// import AddTestimonial from "./components/testimonials/AddTestimonial";
// import Dashboard from "./Dashboard/Dashboard";
// import UserList from "./users/userList";

// export default function App() {
//   return (
//     <>
//       <Router>
//         <ScrollToTop />
//         <Routes>
//           {/* Dashboard Layout */}
//           <Route element={<AppLayout />}>
//             {/* <Route index path="/" element={<Home />} /> */}
//             <Route index path="/" element={<Dashboard />} />


//             {/* Others Page */}
//             <Route path="/profile" element={<UserProfiles />} />
//             <Route path="/calendar" element={<Calendar />} />
//             <Route path="/blank" element={<Blank />} />

//             {/* Forms */}
//             <Route path="/products" element={<ProductsList />} />
//             <Route path="/add-products" element={<AddProduct />} />
//             <Route path="/products/:id" element={<ProductDetails />} />

//             <Route path="/testimonials" element={<TestimonialsList />} />
//             <Route path="/add-testimonial" element={<AddTestimonial />} />


//             <Route path="/form-elements" element={<FormElements />} />

//             {/* Tables */}
//             {/* <Route path="/basic-tables" element={<BasicTables />} /> */}
//             {/* <Route path="/user-list" element={<BasicTables />} /> */}
//             <Route path="/user-list" element={<UserList />} />

//             {/* Ui Elements */}
//             <Route path="/alerts" element={<Alerts />} />
//             <Route path="/avatars" element={<Avatars />} />
//             <Route path="/badge" element={<Badges />} />
//             <Route path="/buttons" element={<Buttons />} />
//             <Route path="/images" element={<Images />} />
//             <Route path="/videos" element={<Videos />} />

//             {/* Charts */}
//             <Route path="/line-chart" element={<LineChart />} />
//             <Route path="/bar-chart" element={<BarChart />} />
//           </Route>

//           {/* Auth Layout */}
//           {/* <Route path="/signin" element={<SignIn />} /> */}
//           <Route path="/signin" element={<LoginForm />} />
//           <Route path="/signup" element={<SignUp />} />

//           {/* Fallback Route */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </Router>
//     </>
//   );
// }

import { BrowserRouter as Router, Routes, Route } from "react-router";
import LoginForm from "./components/auth/LoginForm";
import SignUp from "./pages/AuthPages/SignUp";
import AppLayout from "./layout/AppLayout";
import Dashboard from "./Dashboard/Dashboard";
import ProductsList from "./components/products/ProductsList";
import ProductDetails from "./components/products/ProductDetails";
import AddProduct from "./components/products/AddProduct";
import TestimonialsList from "./components/testimonials/TestimonialsList";
import AddTestimonial from "./components/testimonials/AddTestimonial";
import NotFound from "./pages/OtherPage/NotFound";

import PrivateRoute from "./routes/PrivateRoute";
import AuthRoute from "./routes/AuthRoute";
import UserList from "./users/UserList";

export default function App() {
  return (
    <Router>
      <Routes>

        <Route
          element={
            <PrivateRoute>
              <AppLayout />
            </PrivateRoute>
          }
        >
          <Route index path="/" element={<Dashboard />} />
          <Route path="/products" element={<ProductsList />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/add-products" element={<AddProduct />} />
          <Route path="/testimonials" element={<TestimonialsList />} />
          <Route path="/add-testimonial" element={<AddTestimonial />} />
          <Route path="/user-list" element={<UserList />} />
        </Route>

        <Route
          path="/signin"
          element={
            <AuthRoute>
              <LoginForm />
            </AuthRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <AuthRoute>
              <SignUp />
            </AuthRoute>
          }
        />

        <Route path="*" element={<NotFound />} />

      </Routes>
    </Router>
  );
}

