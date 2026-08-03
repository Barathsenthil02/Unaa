
import Abc from "./src/components/Abc"
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import store from "./src/context/store";
import { Toaster } from "react-hot-toast";

let b=ReactDOM.createRoot(document.getElementById("root"))

b.render(
<Provider store={store}>
<Abc/>
 <Toaster
        position="bottom-center"
        reverseOrder={false}
      />
</Provider>
);

