import { Button, SettingsList, SettingsRow, Switch } from '@lithium-design/ui'

/** Agent settings */
export default function SettingsListNotificationsExample() {
  return (
    <div style={{ width: '100%', maxWidth: 520 }}>
      <SettingsList title="Invoice chaser" description="Changes apply to the next run.">
        <SettingsRow title="Email me when it needs approval" description="At most one email an hour" control={<Switch aria-label="Email me when it needs approval" defaultChecked />} />
        <SettingsRow title="Run on weekends" control={<Switch aria-label="Run on weekends" />} />
        <SettingsRow title="Delete this agent" description="Its run history goes too" danger control={<Button size="sm" variant="danger">Delete</Button>} />
      </SettingsList>
    </div>
  )
}
