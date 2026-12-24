'use client'

import { useEffect, useState } from 'react'
import { VoiceInput } from '@lithium-design/ui'

/** Record, then use or cancel */
export default function VoiceInputRecordingExample() {
  const [status, setStatus] = useState<'idle' | 'listening' | 'transcribing'>('listening')
  const [tick, setTick] = useState(12)
  useEffect(() => {
    if (status !== 'listening') return
    const timer = setInterval(() => setTick((now) => now + 1), 120)
    return () => clearInterval(timer)
  }, [status])
  const levels = Array.from({ length: 28 }, (_, index) => Math.abs(Math.sin((index + tick) * 0.7) * Math.cos((index + tick) * 0.23)))
  const seconds = Math.floor(tick / 8)
  return (
    <div style={{ width: 340, maxWidth: '100%', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: status === 'idle' ? 'auto' : '100%' }}>
        <VoiceInput
          status={status}
          levels={levels}
          duration={`0:${String(seconds % 60).padStart(2, '0')}`}
          onStart={() => { setTick(0); setStatus('listening') }}
          onCancel={() => setStatus('idle')}
          onDone={() => { setStatus('transcribing'); setTimeout(() => setStatus('idle'), 1500) }}
        />
      </div>
    </div>
  )
}
