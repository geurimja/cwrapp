import React from "react"
import ReactDOM from "react-dom/client"
import App from "./app.jsx"

import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.min.js"
// import "@fontsource/inter/400.css"
// import "@fontsource/inter/500.css"
// import "@fontsource/inter/700.css"

import { library } from "@fortawesome/fontawesome-svg-core";
import { faUser, faHome, faBox, faUsers, faSackDollar, faStar, faGauge, faEdit, faTrash, faCircleNotch } from "@fortawesome/free-solid-svg-icons";
library.add(faUser, faHome, faBox, faUsers, faSackDollar, faStar, faGauge, faEdit, faTrash, faCircleNotch);

ReactDOM.createRoot(document.getElementById("root")).render(
	<React.StrictMode>
		<App />
	</React.StrictMode>,
)
