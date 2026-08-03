import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaPaperPlane,
  FaUser,
} from "react-icons/fa";
import { MdSubject } from "react-icons/md";

function Contact() {
  window.scrollTo(0, 0)
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 py-12 px-6">

      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-green-700 font-semibold uppercase tracking-widest">
          We'd Love To Hear From You
        </p>

        <h1 className="text-5xl font-extrabold text-gray-800 mt-3">
          Contact Us
        </h1>

        <p className="text-gray-500 mt-4 text-lg">
          Have a question or feedback? Reach out to us!
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">

        {/* Left Side */}
        <div className="space-y-6">

          <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition">

            <div className="flex items-start gap-5 mb-8">
              <div className="bg-green-100 p-4 rounded-full">
                <FaMapMarkerAlt className="text-2xl text-green-700" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-green-800">
                  Our Location
                </h3>

                <p className="text-gray-600 mt-1">
                  Coimbatore, Tamil Nadu, India
                </p>

                <p className="text-gray-500">
                  641012
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5 mb-8">
              <div className="bg-green-100 p-4 rounded-full">
                <FaPhoneAlt className="text-2xl text-green-700" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-green-800">
                  Phone Number
                </h3>

                <p className="text-gray-700 mt-1">
                  +91 98765 43210
                </p>

                <p className="text-gray-500">
                  Mon - Sat : 9AM - 8PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="bg-green-100 p-4 rounded-full">
                <FaEnvelope className="text-2xl text-green-700" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-green-800">
                  Email Address
                </h3>

                <p className="text-gray-700 mt-1">
                  support@unaa.com
                </p>

                <p className="text-gray-500">
                  We reply within 24 hours
                </p>
              </div>
            </div>

          </div>

          {/* Social */}
          <div className="bg-white rounded-3xl shadow-xl p-6">

            <h3 className="text-xl font-bold text-green-800 mb-5">
              Let's Connect
            </h3>

            <div className="flex gap-5">

              <div className="w-14 h-14 rounded-full bg-green-100 flex justify-center items-center hover:bg-green-700 hover:text-white transition cursor-pointer">
                <FaWhatsapp size={24} />
              </div>

              <div className="w-14 h-14 rounded-full bg-green-100 flex justify-center items-center hover:bg-green-700 hover:text-white transition cursor-pointer">
                <FaInstagram size={24} />
              </div>

              <div className="w-14 h-14 rounded-full bg-green-100 flex justify-center items-center hover:bg-green-700 hover:text-white transition cursor-pointer">
                <FaFacebookF size={22} />
              </div>

              <div className="w-14 h-14 rounded-full bg-green-100 flex justify-center items-center hover:bg-green-700 hover:text-white transition cursor-pointer">
                <FaTwitter size={22} />
              </div>

            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-3xl font-bold text-green-800 mb-8 text-center">
            Send us a Message
          </h2>

          <form className="space-y-6">

            <div className="grid md:grid-cols-2 gap-5">

              <div className="relative">
                <FaUser className="absolute left-4 top-4 text-gray-400" />

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>

              <div className="relative">
                <FaEnvelope className="absolute left-4 top-4 text-gray-400" />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>

            </div>

            <div className="relative">

              <MdSubject className="absolute left-4 top-4 text-gray-400" />

              <input
                type="text"
                placeholder="Subject"
                className="w-full border rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-700"
              />

            </div>

            <textarea
              rows="6"
              placeholder="Your Message..."
              className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-green-700"
            />

            <button
              className="w-full bg-gradient-to-r from-green-700 to-green-500 hover:from-green-800 hover:to-green-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg transition flex justify-center items-center gap-3"
            >
              <FaPaperPlane />
              Send Message
            </button>

          </form>

        </div>

      </div>

      {/* Bottom Features */}

      <div className="max-w-7xl mx-auto mt-14 bg-gradient-to-r from-green-900 to-green-700 rounded-3xl text-white grid md:grid-cols-4 gap-8 p-8">

        <div className="text-center">
          <h3 className="font-bold text-xl">🌿 100% Natural</h3>
          <p className="text-green-100 mt-2">
            Pure ingredients & no preservatives
          </p>
        </div>

        <div className="text-center">
          <h3 className="font-bold text-xl">👨‍🍳 Hygienic</h3>
          <p className="text-green-100 mt-2">
            Freshly prepared with care
          </p>
        </div>

        <div className="text-center">
          <h3 className="font-bold text-xl">🛵 Fast Delivery</h3>
          <p className="text-green-100 mt-2">
            Delivered quickly to your doorstep
          </p>
        </div>

        <div className="text-center">
          <h3 className="font-bold text-xl">🎧 Support</h3>
          <p className="text-green-100 mt-2">
            We're always here to help
          </p>
        </div>

      </div>

    </div>
  );
}

export default Contact;