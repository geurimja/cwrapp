import { Badge, Button, Pagination } from "react-bootstrap"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

const DataTable = ({ recentR, loading, page, limit }) => {
	const startIdx = (page - 1) * limit
	const endIdx = startIdx + limit
	const current = recentR.slice(startIdx, endIdx)
	
	let content
	
	if (loading) {
		content = (
			<tr>
				<td colspan="6" className="text-center p-4">
					<FontAwesomeIcon icon="circle-notch" spin size="3x" />
				</td>
			</tr>
		)
	} else if (current.length > 0) {
		content = current.map((data, index) => (
			<tr key={index}>
				<td className="text-center">{data.id}</td>
				<td className="w-auto">{data.title}</td>
				<td className="text-center d-none d-sm-table-cell">{data.date_uploaded}</td>
				<td className="text-center d-none d-sm-table-cell">{data.year}</td>
				<td className="text-center d-none d-sm-table-cell"><Badge bg="success">{data.genres?.[0] || "-"}</Badge>
				</td>
				<td 
					style={{whiteSpace: "nowrap"}} 
					className="text-center"
				>
					<Button variant="primary" size="sm">
						<FontAwesomeIcon icon="edit" />
					</Button>
					{" "}
					<Button variant="danger" size="sm">
						<FontAwesomeIcon icon="trash" />
					</Button>
				</td>
			</tr>
		))
	} else {
		content = (
	        <tr>
				<td colSpan="6" className="text-center">Tidak ada data</td>
			</tr>
		)
	}
	
	return <>{content}</>
}
	// return(
	// <> 
	// 	{loading ? (
	// 		<tr>
	// 			<td colspan="6" className="text-center p-4">
	// 				<FontAwesomeIcon icon="circle-notch" spin size="3x" />
	// 			</td>
	// 		</tr>
	// 	) : current.length > 0 ? (
	// 		current.map((data, index) => (
	// 		<tr key={index}>
	// 			<td>{data.id}</td>
	// 			<td>{data.title}</td>
	// 			<td>{data.date_uploaded}</td>
	// 			<td>{data.year}</td>
	// 			<td><Badge bg="success">{data.genres?.[0] || "-"}</Badge>
	// 			</td>
	// 			<td style={{whiteSpace: "nowrap" }}>
	// 				<Button variant="primary" size="sm">Edit</Button>{" "}
	// 				<Button variant="danger" size="sm">Hapus</Button>
	// 			</td>
	// 		</tr>
	// 		))
	// 	) : (
 //       <tr>
	// 		<td colSpan="6" className="text-center">Tidak ada data</td>
	// 	</tr>
	// 	)}
	// </>
	// )

					{/*<Badge 
						bg={
						data.status === "Completed" ? "success" : 
						data.status === "Processing" ? "warning" : "secondary"
						}
					>{data.status}</Badge>*/}
					

const TablePagination = ({ page, setPage, total, limit, loadx }) => {
  const totalPages = Math.ceil(total / limit)
  const start = (page - 1) * limit + 1
  const end = Math.min(page * limit, total)

  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      if (page <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages)
      } else if (page >= totalPages - 2) {
        pages.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
      } else {
        pages.push(1, "...", page - 1, page, page + 1, "...", totalPages)
      }
    }
    return pages
  }

  return (
    <div>
      <div className="d-flex justify-content-center mb-3"  style={{ fontSize: "14px" }}>
        <span className="me-1">Showing</span>
        {loadx ? <FontAwesomeIcon icon="circle-notch" spin /> : start}
        <span>-</span>
        {loadx ? <FontAwesomeIcon icon="circle-notch" spin /> : end}
        <span className="mx-1">of</span>
        {loadx ? <FontAwesomeIcon icon="circle-notch" spin /> : total}
        <span className="mx-1">entries</span>
      </div>

      <Pagination size="sm" className="mb-0 d-flex justify-content-center">
        <Pagination.Prev 
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
        />

        {getPageNumbers().map((p, i) =>
          p === "..." ? (
            <Pagination.Ellipsis key={i} />
          ) : (
            <Pagination.Item
              key={i}
              active={p === page}
              onClick={() => setPage(p)}
            >
              {p}
            </Pagination.Item>
          )
        )}

        <Pagination.Next 
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
        />
      </Pagination>
    </div>
  )
}

export { DataTable, TablePagination }