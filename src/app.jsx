import { useState } from "react"
import { Row, Col } from "react-bootstrap"
import MyNavbar from "./components/navbar/my-navbar"
import DashTitle from "./components/dash-title"
import Status from "./components/status"
import DashTable from "./components/table/dash-table"
import "./assets/css/style.css"

const App = () => {
	const [activeTab, setActiveTab] = useState("dashboard")

	return(
		<div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
			<MyNavbar
				activeTab={activeTab}
				setActiveTab={setActiveTab}
			/>
			<div className="container-xl mb-4">
				<Row><Col>
					<DashTitle activeTab={activeTab} />
					<Status activeTab={activeTab} />
					<DashTable activeTab={activeTab} />
				</Col></Row>
			</div>
	    </div>
	)
}

export default App