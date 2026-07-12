export interface Task {
  id: number;
  title: string;
  time: string;
  status: string;
  count: string;
}

export interface NotionNode {
  id: number;
  name: string;
  rate: string;
  active: boolean;
}

export interface LeadReportItem {
  id: number;
  source: string;
  pv: string;
  uv: string;
  leads: string;
  cvr: string;
  trend: string;
  status: "高成长" | "稳定" | "爆发" | "平稳";
}

export interface ChatMessage {
  id: string;
  sender: "user" | "kathy";
  text: string;
  timestamp: string;
}
