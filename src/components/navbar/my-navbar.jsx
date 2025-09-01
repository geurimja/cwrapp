import { Container, Navbar, Nav } from "react-bootstrap"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import NavbarToggle from "./navbar-toggle"

const MyNavbar = ({ activeTab, setActiveTab }) => {
	return(
		<Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
			<Container fluid>
			<Navbar.Brand 
				href="javascript:void(0)"
				className="text-uppercase"
			><FontAwesomeIcon icon="gauge" /> Burbg</Navbar.Brand>
			<NavbarToggle />
				<Navbar.Collapse id="navbra">
					<Nav className="m-auto text-uppercase">
						<Nav.Link 
							active={activeTab === "dashboard"}
							onClick={() => setActiveTab("dashboard")}
						>Dashboard</Nav.Link>
						<Nav.Link 
							active={activeTab === "users"} 
							onClick={() => setActiveTab("users")}
						>Pengguna</Nav.Link>
						<Nav.Link 
							active={activeTab === "products"} 
							onClick={() => setActiveTab("products")}
						>Produk</Nav.Link>
						<Nav.Link 
							active={activeTab === "orders"} 
							onClick={() => setActiveTab("orders")}
						>Pesanan</Nav.Link>
						<Nav.Link 
							active={activeTab === "settings"}
							onClick={() => setActiveTab("settings")}
						>Pengaturan</Nav.Link>
					</Nav>
					<Nav><Nav.Link href="#profile"><FontAwesomeIcon icon="user" /> Admin</Nav.Link></Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	)
}

export default MyNavbar