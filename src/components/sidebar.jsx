import React from 'react';
import { Col, Card, Nav } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Sidebar = ({ activeTab, setActiveTab }) => {
	return(
	<Col md={3} className="mb-4 d-none d-md-block">
		<Card className="shadow-sm">
			<Card.Body>
				<h6 className="text-uppercase text-muted mb-3">Menu Utama</h6>
				<Nav className="flex-column">
					<Nav.Link 
						className={activeTab === 'dashboard' ? 'active' : ''} 
						onClick={() => setActiveTab('dashboard')}
					><FontAwesomeIcon icon="gauge" /> Dashboard</Nav.Link>
					<Nav.Link 
						className={activeTab === 'users' ? 'active' : ''} 
						onClick={() => setActiveTab('users')}
					>👥 Manajemen Pengguna</Nav.Link>
					<Nav.Link 
						className={activeTab === 'products' ? 'active' : ''} 
						onClick={() => setActiveTab('products')}
					>📦 Manajemen Produk</Nav.Link>
					<Nav.Link 
						className={activeTab === 'orders' ? 'active' : ''} 
						onClick={() => setActiveTab('orders')}
					>🛒 Manajemen Pesanan</Nav.Link>
					<Nav.Link 
						className={activeTab === 'settings' ? 'active' : ''} 
						onClick={() => setActiveTab('settings')}
					>⚙️ Pengaturan</Nav.Link>
				</Nav><hr />
                
				<h6 className="text-uppercase text-muted mb-3">Laporan</h6>
				<Nav className="flex-column">
					<Nav.Link>📑 Laporan Harian</Nav.Link>
					<Nav.Link>📈 Laporan Bulanan</Nav.Link>
					<Nav.Link>📊 Laporan Tahunan</Nav.Link>
				</Nav>
			</Card.Body>
		</Card>
	</Col>
	);
};

export default Sidebar;