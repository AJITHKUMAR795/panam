export type AccountType = "bank" | "cash" | "card" | "investment" | "wallet";

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  initialBalance: number;
  icon: string;
  color: string;
}

export interface Category {
  id: string;
  name: string;
  brand?: string;
  icon: string;
  color: string;
  kind: "expense" | "income";
}

export type EntryType = "expense" | "income" | "transfer";

export interface Entry {
  id: string;
  type: EntryType;
  amount: number;
  /** For shared group bills, personal ledger only counts your share. */
  myShare?: number;
  title: string;
  categoryId: string;
  merchant?: string;
  accountId: string;
  toAccountId?: string;
  date: string; // YYYY-MM-DD
  note?: string;
  groupId?: string;
  createdAt: string;
}

export interface GroupMember {
  id: string;
  name: string;
  isMe?: boolean;
  upiId?: string;
  avatarEmoji: string;
  avatarColor: string;
}

export type SplitMode = "equal" | "exact" | "percent" | "shares";

export interface GroupExpense {
  id: string;
  title: string;
  amount: number;
  paidById: string;
  splitMode: SplitMode;
  splits: Record<string, number>; // memberId -> exact rupee share
  date: string;
  categoryId: string;
}

export interface GroupSettlement {
  id: string;
  fromId: string;
  toId: string;
  amount: number;
  date: string;
  method: "upi" | "cash" | "bank";
}

export interface Group {
  id: string;
  name: string;
  subtitle: string;
  emoji: string;
  members: GroupMember[];
  expenses: GroupExpense[];
  settlements: GroupSettlement[];
}

export interface RecurringBill {
  id: string;
  title: string;
  amount: number;
  categoryId: string;
  merchant?: string;
  accountId: string;
  dueDay: number; // 1-31
  frequency: "monthly" | "yearly";
  isSubscription?: boolean;
  lastPaidCycleKey?: string;
}

export interface GoalContribution {
  id: string;
  monthLabel: string;
  amount: number;
  planned: number;
  date: string;
}

export interface Goal {
  id: string;
  title: string;
  targetAmount: number;
  savedAmount: number;
  targetDate: string; // YYYY-MM-DD
  emoji: string;
  contributions: GoalContribution[];
  completed?: boolean;
}

export interface McpActivity {
  id: string;
  assistant: "Claude" | "ChatGPT" | "Gemini" | "Grok" | "Claude Code";
  action: string;
  summary: string;
  timestamp: string;
  status: "approved" | "completed" | "blocked";
}

export interface McpSettings {
  enabled: boolean;
  endpoint: string;
  requireApproval: boolean;
  permissions: {
    read: boolean;
    add: boolean;
    edit: boolean;
    delete: boolean;
  };
  connectedAssistants: string[];
  activityLog: McpActivity[];
}

export interface UserProfile {
  name: string;
  email: string;
  salaryDay: number; // 1-31
  theme: "dark" | "light";
  upiId: string;
  isAuthenticated: boolean;
}

export interface PanamState {
  profile: UserProfile;
  accounts: Account[];
  categories: Category[];
  entries: Entry[];
  groups: Group[];
  recurring: RecurringBill[];
  goals: Goal[];
  mcp: McpSettings;
}
