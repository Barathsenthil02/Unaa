import { Link } from "react-router";
import logo from "../assets/logo1.png";
function Footer() {
  return (
    <footer className="bg-[#0F3D25] text-white  py-8">
      <div className="w-full mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

         
          <div className="text-center md:text-left">
            <img
                        className="w-20 h-20 object-contain hover:scale-110 duration-300"
                        src={logo}
                        alt="logo"
                      />
            <h2 className="text-3xl font-bold">Unaa</h2>
            <p className="mt-2 text-gray-300">
              👨🏻‍🍳 Order. Eat. Enjoy
            </p>
          </div>

        
          <div className="text-center">
            <h3 className="font-semibold text-lg mb-2">
              Quick Links
            </h3>
              <div>
                <p>
                    <Link to="/">Home</Link>
                 </p>

                <p>
                    <Link to="/about">About</Link>
                </p>

                <p>
                    <Link to="/contact">Contact</Link>
                </p>

                <p>
                    <Link to="/cart">Cart</Link>
                </p>
              </div>
          </div>

        
          <div className="text-center md:text-right">
            <h3 className="font-semibold text-lg mb-2">
              Contact
            </h3>
            <p>📍 Coimbatore, Tamil Nadu</p>
            <p>📞 +91 98765 43210</p>
            <p>📧 support@unaa.com</p>
          </div>

        </div>

        <hr className="my-6 border-green-700" />

        <p className="text-center text-sm text-gray-300">
          © 2026 Delicious. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;