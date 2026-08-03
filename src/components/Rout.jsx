
import {createBrowserRouter,Outlet,RouterProvider} from "react-router";
import About from "./About";
import Header from "./Header";
import Footer from "./Footer";
import Body from "./Body";
import Contact from "./Contact";
import Cart from "./Cart";
import Error from "./Error";
import RestaurantMenu from "./RestaurantMenu"

let Applayout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer/>
    </>
  );
};

let route = createBrowserRouter([
  {
    path: "/",
    element: <Applayout />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/home",
        element: <Body />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/restaurant/:id",
        element: <RestaurantMenu />,
      },
      {
        path: "/Cart",
        element: <Cart />,
      },
    ],
    errorElement: <Error />,
  },
]);
function Rout() {
  return (
    <>
        <div >
          <RouterProvider router={route} />
      </div>
    </>
  )
}
export default Rout;
