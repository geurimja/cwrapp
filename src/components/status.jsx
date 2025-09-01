import { Row, Col, Card } from "react-bootstrap"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

const Status = ({ activeTab }) => {
	// Data contoh untuk dashboard
	const statsData = [
		{ title: "Total Pengguna", value: "2,401", change: "+4.3%", icon: "users" },
		{ title: "Total Pesanan", value: "1,230", change: "+12.8%", icon: "box" },
		{ title: "Pendapatan", value: "₳24,890", change: "+8.2%", icon: "sack-dollar" },
		{ title: "Rating Rata-rata", value: "4.7/5.0", change: "+0.3%", icon: "star"}
	]
	
	return(
		<>
			{activeTab === "dashboard" && (
				<Row className="mb-4">
					{statsData.map((stat, index) => (
					<Col md={3} className="mb-3" key={index}>
						<Card className="shadow-sm border-0 h-100">
							<Card.Body>
								<div className="d-flex justify-content-between align-items-center">
									<div>
										<h6 className="card-title text-muted">{stat.title}</h6>
										<h4 className="mb-0">{stat.value}</h4>
										<small className="text-success">{stat.change}</small>
									</div>
									<div className="display-4"><FontAwesomeIcon icon={stat.icon} /></div>
								</div>
							</Card.Body>
						</Card>
					</Col>
					))}
				</Row>
			)}
		</>
	)
}

export default Status