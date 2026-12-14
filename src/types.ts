export interface LoadPattern {
  id: number;
  pattern_name: string;
  pattern_code: string;
  status: string;
  expected_request_count: number | null;
  request_count_stddev?: number | null;
  requests_per_second: number | null;
  peak_multiplier: number | null;
  duration_hours: number | null;
  description: string | null;
  use_case: string | null;
  image_url: string | null;
  video_url: string | null;
  base_cpu_cores?: number | null;
  base_ram_gb?: number | null;
  created_at: string;
  likes_count?: number;
  is_owner?: number;
  is_liked?: number;
}

export interface PatternFilterValues {
  search: string;
  maxExpected: number;
  minRps: string;
  maxRps: string;
}
