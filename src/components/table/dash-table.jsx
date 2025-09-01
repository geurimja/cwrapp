import { useState, useEffect } from "react"
import { Card, Table, Form} from "react-bootstrap"
import { DataTable, TablePagination } from "./data-table"

const DashTable = ({ activeTab }) => {
	
	const [dataList, setDataList] = useState([])
	const [loading, setLoad] = useState(true)
	const [page, setPage] = useState(1)
	const limit = 20
	
	useEffect(() => {
		fetch("https://6a713b0e5ff1c9.github.io/json-test/cleaned.json")
			.then(res => {
				if (!res.ok) throw new Error("Response error")
				return res.json()
			})
			.then(result => {
				setDataList(result)
			})
			.catch(err => {
				console.error(err)
			})
			.finally(() => {
				setLoad(false)
			})
	}, [])
	
	return(
		<Card className="shadow-sm border-0">
			<Card.Body>
				<div className="d-flex justify-content-between align-items-center mb-3">
					<h5 className="mb-0">
						{activeTab === "dashboard" && "Postingan Terbaru"}
						{activeTab === "users" && "Daftar Pengguna"}
						{activeTab === "products" && "Daftar Produk"}
						{activeTab === "orders" && "Daftar Pesanan"}
					</h5>
					<Form.Group className="mb-0">
						<Form.Control type="text" placeholder="Cari..." />
					</Form.Group>
				</div>
				
				<Table responsive hover striped>
					<thead>
						<tr>
							<th className="text-center">ID</th>
							<th className="w-auto">Title</th>
							<th className="text-center d-none d-sm-table-cell" style={{width: "200px"}}>Date</th>
							<th className="text-center d-none d-sm-table-cell" style={{width: "80px"}}>Year</th>
							<th className="text-center d-none d-sm-table-cell" style={{width: "120px"}}>Category</th>
							<th className="text-center" style={{width: "100px"}}>Action</th>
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
				
				<TablePagination
					page={page}
					setPage={setPage}
					total={dataList.length}
					limit={limit}
					loadx={loading}
				/>
			</Card.Body>
		</Card>
	)
}

export default DashTable