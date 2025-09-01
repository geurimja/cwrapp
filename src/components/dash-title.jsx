import { Button } from "react-bootstrap"

const DashTitle = ({activeTab}) => {
	return(
		<div className="d-flex justify-content-between align-items-center mb-4">
			<h4>
				{activeTab === "dashboard" && "Dashboard"}
				{activeTab === "users" && "Manajemen Pengguna"}
				{activeTab === "products" && "Manajemen Produk"}
				{activeTab === "orders" && "Manajemen Pesanan"}
				{activeTab === "settings" && "Pengaturan"}
			</h4>
			<Button variant="primary">+ Tambah Baru</Button>
		</div>
	)
}

export default DashTitle