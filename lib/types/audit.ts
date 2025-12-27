export interface AuditIssue {
  id: string;
  title: string;
  description: string;
  severity: "low" | "medium" | "high";
}

export interface AuditRecommendation {
  id: string;
  text: string;
}

export interface AuditModule {
  id: string;
  name: string;
  score: number; // 0 - 100
  summary: string;
  issues: AuditIssue[];
  recommendations: AuditRecommendation[];
}
