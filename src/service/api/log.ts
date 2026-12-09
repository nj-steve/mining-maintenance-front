import { request } from '../request';

export interface OperationLogSiteDailyReport {
  site_id: number;
  site_name: string;
  down_date: string;
  before_off_shelf_count: number | null;
  after_off_shelf_count: number | null;
}

export interface OperationLog {
  id: number;
  user_id: number;
  user_name: string;
  module: string;
  operation_type: string;
  target_table: string;
  target_id: string;
  request_method: string;
  request_url: string;
  request_params: string;
  before_data: string;
  after_data: string;
  ip_address: string;
  user_agent: string;
  status: number;
  error_message: string;
  create_time: string;
  site_daily_report?: OperationLogSiteDailyReport;
}

interface OperationLogFilters {
  user_id?: number | null;
  status?: number | null;
  module?: string | null;
  operation_type?: string | null;
  start_time?: string;
  end_time?: string;
}

export function fetchOperationLogs(params: OperationLogFilters & { page?: number; page_size?: number }) {
  return request<{ list: OperationLog[]; pagination: { total: number } }>({
    url: '/api/operation_logs',
    method: 'get',
    params
  });
}

export function exportOperationLogs(params: OperationLogFilters) {
  return request<never, 'blob'>({
    url: '/api/operation_logs/export',
    method: 'get',
    responseType: 'blob',
    params
  });
}
