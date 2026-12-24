import type { ComponentType } from 'react'
import ButtonVariantsExample from './button/button-variants'
import ButtonSizesAndStatesExample from './button/button-sizes-and-states'
import IconButtonShapesExample from './icon-button/icon-button-shapes'
import BadgeCountsExample from './badge/badge-counts'
import StatusChipOutlineSolidExample from './status-chip/status-chip-outline-solid'
import StatusChipSoftExample from './status-chip/status-chip-soft'
import StatusChipSizesExample from './status-chip/status-chip-sizes'
import DeltaDirectionsExample from './delta/delta-directions'
import AvatarPeopleAndEntitiesExample from './avatar/avatar-people-and-entities'
import TextFieldStatesExample from './text-field/text-field-states'
import TextareaCounterExample from './textarea/textarea-counter'
import CheckboxStatesExample from './checkbox/checkbox-states'
import SwitchSettingsExample from './switch/switch-settings'
import SegmentedControlFilterExample from './segmented-control/segmented-control-filter'
import TabsUnderlineExample from './tabs/tabs-underline'
import TabsPillExample from './tabs/tabs-pill'
import AlertTonesExample from './alert/alert-tones'
import CardMetricTrayExample from './card/card-metric-tray'
import ProgressBarBudgetExample from './progress-bar/progress-bar-budget'
import SpinnerSizesExample from './spinner/spinner-sizes'
import SkeletonRowExample from './skeleton/skeleton-row'

import SelectCampaignSettingsExample from './select/select-campaign-settings'
import DialogConfirmDeleteExample from './dialog/dialog-confirm-delete'
import DialogShortTaskExample from './dialog/dialog-short-task'
import MenuRowActionsExample from './menu/menu-row-actions'
import MenuColumnsSearchExample from './menu/menu-columns-search'
import TooltipToolbarExample from './tooltip/tooltip-toolbar'
import ToastActionsExample from './toast/toast-actions'
import DataTableCampaignsExample from './data-table/data-table-campaigns'
import DataTableStatesExample from './data-table/data-table-states'
import ComboboxAudienceExample from './combobox/combobox-audience'
import SplitButtonReviewExample from './split-button/split-button-review'
import SuggestionChipBriefExample from './suggestion-chip/suggestion-chip-brief'
import NumberFieldDeliverablesExample from './number-field/number-field-deliverables'
import SliderCreatorFiltersExample from './slider/slider-creator-filters'
import DatePickerPostingWindowExample from './date-picker/date-picker-posting-window'
import FileUploadBrandAssetsExample from './file-upload/file-upload-brand-assets'
import FormLayoutCampaignExample from './form-layout/form-layout-campaign'
import FilterChipCreatorsExample from './filter-chip/filter-chip-creators'
import IconPickerCollectionExample from './icon-picker/icon-picker-collection'
import InputChipInviteExample from './input-chip/input-chip-invite'
import RadioGroupAccessExample from './radio-group/radio-group-access'
import SelectionCardPaymentExample from './selection-card/selection-card-payment'
import ThemePickerWorkspaceExample from './theme-picker/theme-picker-workspace'
/** Every runnable example, keyed by example ID. The registry reads the same files for its code samples. */
import AccordionPayoutFaqExample from './accordion/accordion-payout-faq'
import BreadcrumbsCampaignExample from './breadcrumbs/breadcrumbs-campaign'
import CommandMenuWorkspaceExample from './command-menu/command-menu-workspace'
import LinkPayoutScheduleExample from './link/link-payout-schedule'
import MobileTabBarCampaignsExample from './mobile-tab-bar/mobile-tab-bar-campaigns'
import PageHeaderOverviewExample from './page-header/page-header-overview'
import PaginationCreatorsExample from './pagination/pagination-creators'
import SidebarWorkspaceExample from './sidebar/sidebar-workspace'
import StepperNewCampaignExample from './stepper/stepper-new-campaign'
import StepperVerticalExample from './stepper/stepper-vertical'
import PopoverReturnOnSpendExample from './popover/popover-return-on-spend'
import SheetFiltersExample from './sheet/sheet-filters'
import CreateSheetWorkspaceExample from './create-sheet/create-sheet-workspace'
import BannerMaintenanceExample from './banner/banner-maintenance'
import NotificationListInboxExample from './notification-list/notification-list-inbox'
import EmptyStateCampaignsExample from './empty-state/empty-state-campaigns'
import ErrorStateCampaignsExample from './error-state/error-state-campaigns'
import ActionCardTrayExample from './action-card/action-card-tray'
import MetricCardTrayExample from './metric-card/metric-card-tray'
import WidgetCardBentoExample from './widget-card/widget-card-bento'
import DescriptionListInvoiceExample from './description-list/description-list-invoice'
import LegendListRevenueExample from './legend-list/legend-list-revenue'
import TickProgressWeekExample from './tick-progress/tick-progress-week'
import KanbanCardBoardExample from './kanban-card/kanban-card-board'
import BarChartWeekExample from './bar-chart/bar-chart-week'
import DotMatrixChartRevenueExample from './dot-matrix-chart/dot-matrix-chart-revenue'
import GaugeSatisfactionExample from './gauge/gauge-satisfaction'
import HexMosaicRevenueExample from './hex-mosaic/hex-mosaic-revenue'
import RingChartCampaignExample from './ring-chart/ring-chart-campaign'
import StackedBarChartSourcesExample from './stacked-bar-chart/stacked-bar-chart-sources'
import DetailViewInvoiceExample from './detail-view/detail-view-invoice'
import PromptInputComposerExample from './prompt-input/prompt-input-composer'
import MessageConversationExample from './message/message-conversation'
import MessageStatusesExample from './message/message-statuses'
import ChatThreadLiveChatExample from './chat-thread/chat-thread-live-chat'
import MessageActionsVersionsExample from './message-actions/message-actions-versions'
import CopyButtonCopiesExample from './copy-button/copy-button-copies'
import ThinkingIndicatorStepsExample from './thinking-indicator/thinking-indicator-steps'
import ReasoningCollapsedExample from './reasoning/reasoning-collapsed'
import CitationInlineExample from './citation/citation-inline'
import AttachmentKindsExample from './attachment/attachment-kinds'
import PromptSuggestionsStartExample from './prompt-suggestions/prompt-suggestions-start'
import ModelPickerModelsExample from './model-picker/model-picker-models'
import VoiceInputRecordingExample from './voice-input/voice-input-recording'
import CodeBlockFunctionExample from './code-block/code-block-function'
import ConversationListGroupedExample from './conversation-list/conversation-list-grouped'
import GeneratedImageResultExample from './generated-image/generated-image-result'
import ArtifactPanelDocumentExample from './artifact-panel/artifact-panel-document'
import AssistantPanelCopilotExample from './assistant-panel/assistant-panel-copilot'
import ResponseCompareTwoRepliesExample from './response-compare/response-compare-two-replies'
import AgentStatusAllExample from './agent-status/agent-status-all'
import AgentCardWorkingExample from './agent-card/agent-card-working'
import AgentPlanRunningExample from './agent-plan/agent-plan-running'
import ToolCallResultsExample from './tool-call/tool-call-results'
import ApprovalRequestSendEmailExample from './approval-request/approval-request-send-email'
import AgentQuestionWhichOneExample from './agent-question/agent-question-which-one'
import RunTraceReportExample from './run-trace/run-trace-report'
import DiffViewCodeChangeExample from './diff-view/diff-view-code-change'
import DiffViewTextChangeExample from './diff-view/diff-view-text-change'
import TerminalTestRunExample from './terminal/terminal-test-run'
import ContextMeterBreakdownExample from './context-meter/context-meter-breakdown'
import AutonomyControlLevelsExample from './autonomy-control/autonomy-control-levels'
import ConnectorCardServicesExample from './connector-card/connector-card-services'
import MemoryListFactsExample from './memory-list/memory-list-facts'
import AgentFlowRefundsExample from './agent-flow/agent-flow-refunds'
import AgentTableFleetExample from './agent-table/agent-table-fleet'
import ToggleButtonFormatsExample from './toggle-button/toggle-button-formats'
import ToolbarFormattingExample from './toolbar/toolbar-formatting'
import SearchFieldResultsExample from './search-field/search-field-results'
import PasswordFieldNewPasswordExample from './password-field/password-field-new-password'
import PinInputCodeExample from './pin-input/pin-input-code'
import TimePickerMeetingExample from './time-picker/time-picker-meeting'
import ColorPickerBrandExample from './color-picker/color-picker-brand'
import TagInputSkillsExample from './tag-input/tag-input-skills'
import RatingGiveAndShowExample from './rating/rating-give-and-show'
import InlineEditTitleExample from './inline-edit/inline-edit-title'
import TransferListColumnsExample from './transfer-list/transfer-list-columns'
import TreeViewFilesExample from './tree-view/tree-view-files'
import ListPeopleExample from './list/list-people'
import TimelineOrderExample from './timeline/timeline-order'
import KeyboardKeyShortcutsExample from './keyboard-key/keyboard-key-shortcuts'
import DividerLinesExample from './divider/divider-lines'
import CarouselTemplatesExample from './carousel/carousel-templates'
import CommentThreadExample from './comment/comment-thread'
import EventCalendarMonthExample from './event-calendar/event-calendar-month'
import LineChartSessionsExample from './line-chart/line-chart-sessions'
import LineChartAreaExample from './line-chart/line-chart-area'
import SparklineTrendsExample from './sparkline/sparkline-trends'
import HeatmapHoursExample from './heatmap/heatmap-hours'
import FunnelChartSignupExample from './funnel-chart/funnel-chart-signup'
import TopBarSiteExample from './top-bar/top-bar-site'
import FooterSiteExample from './footer/footer-site'
import AnchorNavSectionsExample from './anchor-nav/anchor-nav-sections'
import HoverCardPersonExample from './hover-card/hover-card-person'
import ContextMenuFileExample from './context-menu/context-menu-file'
import TourStepsExample from './tour/tour-steps'
import LightboxPhotosExample from './lightbox/lightbox-photos'
import SplitViewListAndDetailExample from './split-view/split-view-list-and-detail'
import ScrollAreaTermsExample from './scroll-area/scroll-area-terms'
import PricingCardPlansExample from './pricing-card/pricing-card-plans'
import SignInFormProvidersExample from './sign-in-form/sign-in-form-providers'
import SettingsListNotificationsExample from './settings-list/settings-list-notifications'
import UsageCardPlanExample from './usage-card/usage-card-plan'
import ConsentBannerCookiesExample from './consent-banner/consent-banner-cookies'
export const examples: Record<string, ComponentType> = {
  'button-variants': ButtonVariantsExample,
  'button-sizes-and-states': ButtonSizesAndStatesExample,
  'icon-button-shapes': IconButtonShapesExample,
  'badge-counts': BadgeCountsExample,
  'status-chip-outline-solid': StatusChipOutlineSolidExample,
  'status-chip-soft': StatusChipSoftExample,
  'status-chip-sizes': StatusChipSizesExample,
  'delta-directions': DeltaDirectionsExample,
  'avatar-people-and-entities': AvatarPeopleAndEntitiesExample,
  'text-field-states': TextFieldStatesExample,
  'textarea-counter': TextareaCounterExample,
  'checkbox-states': CheckboxStatesExample,
  'switch-settings': SwitchSettingsExample,
  'segmented-control-filter': SegmentedControlFilterExample,
  'tabs-underline': TabsUnderlineExample,
  'tabs-pill': TabsPillExample,
  'alert-tones': AlertTonesExample,
  'card-metric-tray': CardMetricTrayExample,
  'progress-bar-budget': ProgressBarBudgetExample,
  'spinner-sizes': SpinnerSizesExample,
  'skeleton-row': SkeletonRowExample,
  'select-campaign-settings': SelectCampaignSettingsExample,
  'dialog-confirm-delete': DialogConfirmDeleteExample,
  'dialog-short-task': DialogShortTaskExample,
  'menu-row-actions': MenuRowActionsExample,
  'menu-columns-search': MenuColumnsSearchExample,
  'tooltip-toolbar': TooltipToolbarExample,
  'toast-actions': ToastActionsExample,
  'data-table-campaigns': DataTableCampaignsExample,
  'data-table-states': DataTableStatesExample,
  'combobox-audience': ComboboxAudienceExample,
  'split-button-review': SplitButtonReviewExample,
  'suggestion-chip-brief': SuggestionChipBriefExample,
  'number-field-deliverables': NumberFieldDeliverablesExample,
  'slider-creator-filters': SliderCreatorFiltersExample,
  'date-picker-posting-window': DatePickerPostingWindowExample,
  'file-upload-brand-assets': FileUploadBrandAssetsExample,
  'form-layout-campaign': FormLayoutCampaignExample,
  'filter-chip-creators': FilterChipCreatorsExample,
  'icon-picker-collection': IconPickerCollectionExample,
  'input-chip-invite': InputChipInviteExample,
  'radio-group-access': RadioGroupAccessExample,
  'selection-card-payment': SelectionCardPaymentExample,
  'theme-picker-workspace': ThemePickerWorkspaceExample,
  'accordion-payout-faq': AccordionPayoutFaqExample,
  'breadcrumbs-campaign': BreadcrumbsCampaignExample,
  'command-menu-workspace': CommandMenuWorkspaceExample,
  'link-payout-schedule': LinkPayoutScheduleExample,
  'mobile-tab-bar-campaigns': MobileTabBarCampaignsExample,
  'page-header-overview': PageHeaderOverviewExample,
  'pagination-creators': PaginationCreatorsExample,
  'sidebar-workspace': SidebarWorkspaceExample,
  'stepper-new-campaign': StepperNewCampaignExample,
  'stepper-vertical': StepperVerticalExample,
  'popover-return-on-spend': PopoverReturnOnSpendExample,
  'sheet-filters': SheetFiltersExample,
  'create-sheet-workspace': CreateSheetWorkspaceExample,
  'banner-maintenance': BannerMaintenanceExample,
  'notification-list-inbox': NotificationListInboxExample,
  'empty-state-campaigns': EmptyStateCampaignsExample,
  'error-state-campaigns': ErrorStateCampaignsExample,
  'action-card-tray': ActionCardTrayExample,
  'metric-card-tray': MetricCardTrayExample,
  'widget-card-bento': WidgetCardBentoExample,
  'description-list-invoice': DescriptionListInvoiceExample,
  'legend-list-revenue': LegendListRevenueExample,
  'tick-progress-week': TickProgressWeekExample,
  'kanban-card-board': KanbanCardBoardExample,
  'bar-chart-week': BarChartWeekExample,
  'dot-matrix-chart-revenue': DotMatrixChartRevenueExample,
  'gauge-satisfaction': GaugeSatisfactionExample,
  'hex-mosaic-revenue': HexMosaicRevenueExample,
  'ring-chart-campaign': RingChartCampaignExample,
  'stacked-bar-chart-sources': StackedBarChartSourcesExample,
  'detail-view-invoice': DetailViewInvoiceExample,
  'prompt-input-composer': PromptInputComposerExample,
  'message-conversation': MessageConversationExample,
  'message-statuses': MessageStatusesExample,
  'chat-thread-live-chat': ChatThreadLiveChatExample,
  'message-actions-versions': MessageActionsVersionsExample,
  'copy-button-copies': CopyButtonCopiesExample,
  'thinking-indicator-steps': ThinkingIndicatorStepsExample,
  'reasoning-collapsed': ReasoningCollapsedExample,
  'citation-inline': CitationInlineExample,
  'attachment-kinds': AttachmentKindsExample,
  'prompt-suggestions-start': PromptSuggestionsStartExample,
  'model-picker-models': ModelPickerModelsExample,
  'voice-input-recording': VoiceInputRecordingExample,
  'code-block-function': CodeBlockFunctionExample,
  'conversation-list-grouped': ConversationListGroupedExample,
  'generated-image-result': GeneratedImageResultExample,
  'artifact-panel-document': ArtifactPanelDocumentExample,
  'assistant-panel-copilot': AssistantPanelCopilotExample,
  'response-compare-two-replies': ResponseCompareTwoRepliesExample,
  'agent-status-all': AgentStatusAllExample,
  'agent-card-working': AgentCardWorkingExample,
  'agent-plan-running': AgentPlanRunningExample,
  'tool-call-results': ToolCallResultsExample,
  'approval-request-send-email': ApprovalRequestSendEmailExample,
  'agent-question-which-one': AgentQuestionWhichOneExample,
  'run-trace-report': RunTraceReportExample,
  'diff-view-code-change': DiffViewCodeChangeExample,
  'diff-view-text-change': DiffViewTextChangeExample,
  'terminal-test-run': TerminalTestRunExample,
  'context-meter-breakdown': ContextMeterBreakdownExample,
  'autonomy-control-levels': AutonomyControlLevelsExample,
  'connector-card-services': ConnectorCardServicesExample,
  'memory-list-facts': MemoryListFactsExample,
  'agent-flow-refunds': AgentFlowRefundsExample,
  'agent-table-fleet': AgentTableFleetExample,
  'toggle-button-formats': ToggleButtonFormatsExample,
  'toolbar-formatting': ToolbarFormattingExample,
  'search-field-results': SearchFieldResultsExample,
  'password-field-new-password': PasswordFieldNewPasswordExample,
  'pin-input-code': PinInputCodeExample,
  'time-picker-meeting': TimePickerMeetingExample,
  'color-picker-brand': ColorPickerBrandExample,
  'tag-input-skills': TagInputSkillsExample,
  'rating-give-and-show': RatingGiveAndShowExample,
  'inline-edit-title': InlineEditTitleExample,
  'transfer-list-columns': TransferListColumnsExample,
  'tree-view-files': TreeViewFilesExample,
  'list-people': ListPeopleExample,
  'timeline-order': TimelineOrderExample,
  'keyboard-key-shortcuts': KeyboardKeyShortcutsExample,
  'divider-lines': DividerLinesExample,
  'carousel-templates': CarouselTemplatesExample,
  'comment-thread': CommentThreadExample,
  'event-calendar-month': EventCalendarMonthExample,
  'line-chart-sessions': LineChartSessionsExample,
  'line-chart-area': LineChartAreaExample,
  'sparkline-trends': SparklineTrendsExample,
  'heatmap-hours': HeatmapHoursExample,
  'funnel-chart-signup': FunnelChartSignupExample,
  'top-bar-site': TopBarSiteExample,
  'footer-site': FooterSiteExample,
  'anchor-nav-sections': AnchorNavSectionsExample,
  'hover-card-person': HoverCardPersonExample,
  'context-menu-file': ContextMenuFileExample,
  'tour-steps': TourStepsExample,
  'lightbox-photos': LightboxPhotosExample,
  'split-view-list-and-detail': SplitViewListAndDetailExample,
  'scroll-area-terms': ScrollAreaTermsExample,
  'pricing-card-plans': PricingCardPlansExample,
  'sign-in-form-providers': SignInFormProvidersExample,
  'settings-list-notifications': SettingsListNotificationsExample,
  'usage-card-plan': UsageCardPlanExample,
  'consent-banner-cookies': ConsentBannerCookiesExample,
}
