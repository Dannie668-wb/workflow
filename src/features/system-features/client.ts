import { queryOptions } from '@tanstack/react-query'

export type SystemFeatures = {
  enable_web_sso_switch_component: boolean
  enable_workflow_file_upload: boolean
  enable_email_code_login: boolean
  enable_email_password_login: boolean
  enable_social_oauth_login: boolean
  is_allow_register: boolean
  is_allow_create_workspace: boolean
  enable_marketplace: boolean
  enable_marketplace_email_login: boolean
  enable_marketplace_plugin_verify: boolean
  marketplace_sign_auth: boolean
  enable_ai_agent_official_page: boolean
  hide_invitation_code: boolean
  is_email_setup: boolean
  enable_log_level: string
  enable_billing: boolean
  enable_pending_session_member_count: number
  model_load_balancing_enabled: boolean
  multi_modal_enabled: boolean
  sso_enforced_for_signin: boolean
  sso_enforced_for_web: boolean
  collaboration_workspace_limit: number
  collaboration_enabled: boolean
  is_new_workspace: boolean
  enable_education_plan: boolean
  plugin_daemon_alive: boolean
  allow_change_workspace: boolean
  login_require_email_code_auth_enabled: boolean
  workspace_member_count_limit_enabled: boolean
  workspace_member_count_limit: number
  is_allow_transfer_workspace: boolean
  is_allow_publish_as_custom_knowledge_pipeline_template: boolean
  human_input_email_delivery_enabled: boolean
}

export const defaultSystemFeatures: SystemFeatures = {
  enable_web_sso_switch_component: false,
  enable_workflow_file_upload: true,
  enable_email_code_login: false,
  enable_email_password_login: true,
  enable_social_oauth_login: false,
  is_allow_register: true,
  is_allow_create_workspace: true,
  enable_marketplace: false,
  enable_marketplace_email_login: false,
  enable_marketplace_plugin_verify: false,
  marketplace_sign_auth: false,
  enable_ai_agent_official_page: false,
  hide_invitation_code: false,
  is_email_setup: false,
  enable_log_level: 'WARNING',
  enable_billing: false,
  enable_pending_session_member_count: 0,
  model_load_balancing_enabled: false,
  multi_modal_enabled: true,
  sso_enforced_for_signin: false,
  sso_enforced_for_web: false,
  collaboration_workspace_limit: 5,
  collaboration_enabled: false,
  is_new_workspace: false,
  enable_education_plan: false,
  plugin_daemon_alive: true,
  allow_change_workspace: true,
  login_require_email_code_auth_enabled: false,
  workspace_member_count_limit_enabled: false,
  workspace_member_count_limit: 100,
  is_allow_transfer_workspace: false,
  is_allow_publish_as_custom_knowledge_pipeline_template: false,
  human_input_email_delivery_enabled: false,
}

export const systemFeaturesQueryOptions = () => queryOptions({
  queryKey: ['system-features'],
  queryFn: () => defaultSystemFeatures,
  staleTime: Infinity,
})

export const systemFeaturesOptions = queryOptions({
  queryKey: ['system-features'],
  queryFn: () => defaultSystemFeatures,
  staleTime: Infinity,
})

export const useSystemFeatures = () => ({ data: defaultSystemFeatures, isLoading: false })
