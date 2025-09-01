// import { useState, useEffect } from 'react'

// function App() {
//   const [data, setData] = useState([])
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
	
// 	useEffect(() => {
// 		fetch("https://6a713b0e5ff1c9.github.io/json-test/cleaned.json")
// 			.then((res) => {
// 				if (!res.ok) return new Error("Response error")
// 				return res.json()
// 			})
// 			.then((json) => {
// 				setData(json)
// 				setLoading(false)
// 			})
// 			.catch((err) => {
// 				setError(err.message)
// 				setLoading(false)
// 			})
// 	}, [])
	
// 	if (loading) {
// 		return(
// 		<div className="text-center">
// 			<i className="fa fa-spinner fa-spin fa-3x fa-fw"></i>
// 		</div>
// 		)
// 	}
	
// 	if (error) return <p>Error... {error}</p>
// 	return (
// 		<table className="table table-striped table-bordered">
// 			<thead>
// 				<tr>
// 					<th className="text-center">Name</th>
// 				</tr>
// 			</thead>
// 			<tbody>
// 				{data.map((item) => (
// 				<tr key={item.id}>
// 					<td>{item.title}</td>
// 				</tr>
// 				))}
// 			</tbody>
// 		</table>
// 	)
// }

// export default App

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Form, Button, Badge } from 'react-bootstrap';
// import Sidebar from './components/Sidebar'
import { DataTable, TablePager } from "./components/DataTable"
import NavigationBar from './components/NavigationBar'
import "./assets/css/style.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const App = () => {
	const [activeTab, setActiveTab] = useState('dashboard');
	
	// Data contoh untuk dashboard
	const statsData = [
	{ title: 'Total Pengguna', value: '2,401', change: '+4.3%', icon: 'users' },
	{ title: 'Total Pesanan', value: '1,230', change: '+12.8%', icon: 'box' },
	{ title: 'Pendapatan', value: '₳24,890', change: '+8.2%', icon: 'sack-dollar' },
	{ title: 'Rating Rata-rata', value: '4.7/5.0', change: '+0.3%', icon: 'star'}
	];
	
	// const recentOrders = [
	// { id: '#ORD-001', customer: 'John Doe', date: '12 Nov 2023', amount: '₳120', status: 'Completed' },
	// { id: '#ORD-002', customer: 'Jane Smith', date: '11 Nov 2023', amount: '₳85', status: 'Processing' },
	// { id: '#ORD-003', customer: 'Robert Johnson', date: '10 Nov 2023', amount: '₳240', status: 'Completed' },
	// { id: '#ORD-004', customer: 'Sarah Williams', date: '09 Nov 2023', amount: '₳65', status: 'Pending' }
	// ];
	
	const [dataList, setDataList] = useState([]);
	const [loading, setLoqding] = useState(true);
	const [page, setPage] = useState(1);
	const limit = 20;
	
	useEffect(() => {
		const getData = async () => {
			try {
				setLoqding(true);
				
				const res = await fetch("https://6a713b0e5ff1c9.github.io/json-test/cleaned.json");
				const data = await res.json();
				
				setDataList(data); 
			} catch (err) {
				console.error("Gagal fetching data: ", err);
			} finally {
				setLoqding(false);
			}
		};
		getData();
	}, []);

  return (
	<div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
		
			<NavigationBar
				activeTab={activeTab}
				setActiveTab={setActiveTab}
			/>
		
		<div className="container-xl mb-4">
			<Row>
			
			{/*
			<Sidebar 
				activeTab={activeTab}
				setActiveTab={setActiveTab} 
			/>
			*/}
       
			<Col>
			<div className="d-flex justify-content-between align-items-center mb-4">
				<h4>
					{activeTab === 'dashboard' && 'Dashboard'}
					{activeTab === 'users' && 'Manajemen Pengguna'}
					{activeTab === 'products' && 'Manajemen Produk'}
					{activeTab === 'orders' && 'Manajemen Pesanan'}
					{activeTab === 'settings' && 'Pengaturan'}
				</h4>
				<Button variant="primary">+ Tambah Baru</Button>
			</div>
			
			{activeTab === 'dashboard' && (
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
			
			<Card className="shadow-sm border-0">
				<Card.Body>
					<div className="d-flex justify-content-between align-items-center mb-3">
						<h5 className="mb-0">
							{activeTab === 'dashboard' && 'Pesanan Terbaru'}
							{activeTab === 'users' && 'Daftar Pengguna'}
							{activeTab === 'products' && 'Daftar Produk'}
							{activeTab === 'orders' && 'Daftar Pesanan'}
						</h5>
						<Form.Group className="mb-0">
							<Form.Control type="text" placeholder="Cari..." />
						</Form.Group>
					</div>
					
					<Table responsive hover>
						<thead>
							<tr>
								<th>ID</th>
								<th>Pelanggan</th>
								<th>Tanggal</th>
								<th>Jumlah</th>
								<th>Status</th>
								<th>Aksi</th>
							</tr>
						</thead>
						<tbody>
							<DataTable
								recentR={dataList}
								loading={loading}
								page={page}
								limit={limit}
							/>
						</tbody>
					</Table>
						<TablePager
							page={page}
							setPage={setPage}
							total={dataList.length}
							limit={limit}
						/>
				</Card.Body>
			</Card>
			</Col>
			</Row>
		</div>
    </div>
  );
};

export default App;