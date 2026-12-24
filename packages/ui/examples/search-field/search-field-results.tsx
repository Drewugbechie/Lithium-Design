'use client'

import { useState } from 'react'
import { SearchField } from '@lithium-design/ui'

const people = ['Dana Hughes', 'Sam Reyes', 'Priya Nair', 'Daniel Osei', 'Ana Duarte']

/** With a result count */
export default function SearchFieldResultsExample() {
  const [query, setQuery] = useState('da')
  const found = people.filter((name) => name.toLowerCase().includes(query.toLowerCase())).length
  return <div style={{ width: 320, maxWidth: '100%' }}><SearchField label="Search people" placeholder="Search people" value={query} onValueChange={setQuery} resultText={query ? `${found} ${found === 1 ? 'person' : 'people'}` : `${people.length} people`} /></div>
}
