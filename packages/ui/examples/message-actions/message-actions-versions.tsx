'use client'

import { useState } from 'react'
import { MessageActions } from '@lithium-design/ui'

/** Rate, copy and page through versions */
export default function MessageActionsVersionsExample() {
  const [version, setVersion] = useState(2)
  return <MessageActions copyText="The answer" version={version} versions={3} onVersionChange={setVersion} />
}
