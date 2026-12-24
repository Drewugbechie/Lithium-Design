'use client'

import { useState } from 'react'
import { AssistantPanel, Button, ChatThread, Message, MessageActions, PromptInput, PromptSuggestions, ToolCall } from '@lithium-design/ui'

/** Copilot beside the work */
export default function AssistantPanelCopilotExample() {
  const [asked, setAsked] = useState('Which invoices are overdue?')
  return (
    <div style={{ width: '100%', maxWidth: 400 }}>
      <AssistantPanel title="Assistant" context="Using the Invoices page" onNewChat={() => setAsked('')} footer={<PromptInput placeholder="Ask about invoices" onSubmit={setAsked} />}>
        {asked ? (
          <ChatThread label="Chat with Assistant">
            <Message from="user">{asked}</Message>
            <Message from="assistant" before={<ToolCall title="Read 24 invoices" tool="invoices.list" duration="0.8 s" />} actions={<MessageActions copyText="Two are overdue." />}>
              <p>Two are overdue, worth <strong>£3,180</strong> together:</p>
              <ul><li>Northwind, 12 days late</li><li>Alder &amp; Co, 3 days late</li></ul>
            </Message>
            <Button size="sm" variant="secondary">Draft both reminders</Button>
          </ChatThread>
        ) : <PromptSuggestions suggestions={[{ title: 'Which invoices are overdue?' }, { title: 'Draft a payment reminder' }, { title: 'What came in this month?' }]} layout="list" onSelect={setAsked} />}
      </AssistantPanel>
    </div>
  )
}
