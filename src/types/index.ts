export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  topic?: string;
}

export interface LogEntry {
  query: string;
  flags: {
    blocked: boolean;
    offtopic: boolean;
    pii_in: boolean;
    no_data: boolean;
  };
  ms: number;
  timestamp: Date;
}

export interface AgentResponse {
  topic: string | null;
  text: string;
  flags: LogEntry['flags'];
  executionTime: number;
}</parameter>