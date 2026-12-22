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
}
