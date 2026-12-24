'use client'

import { useState } from 'react'
import { Pagination } from '@lithium-design/ui'

/** Creator list pages */
export default function PaginationCreatorsExample() {
  const [page, setPage] = useState(1)
  const [size, setSize] = useState(10)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <Pagination page={page} total={248} pageSize={size} onPageChange={setPage} pageSizeOptions={[10, 25, 50, 100]} onPageSizeChange={(s) => { setSize(s); setPage(1) }} />
      <div style={{ maxWidth: '26rem' }}>
        <Pagination compact label="Pagination, compact" page={page} total={248} pageSize={size} onPageChange={setPage} />
      </div>
    </div>
  )
}
