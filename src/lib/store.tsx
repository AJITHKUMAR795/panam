"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type {
  Account,
  Entry,
  Goal,
  Group,
  GroupExpense,
  GroupSettlement,
  McpSettings,
  PanamState,
  RecurringBill,
  UserProfile,
} from "./types";
import { createSeedState } from "./seed";
import { getSalaryCycle, toIsoDate } from "./format";

const STORAGE_KEY = "panam_app_state_v1";

interface PanamContextValue {
  state: PanamState;
  hydrated: boolean;
  addEntry: (entry: Omit<Entry, "id" | "createdAt">) => void;
  addEntriesBatch: (entries: Array<Omit<Entry, "id" | "createdAt">>) => void;
  deleteEntry: (id: string) => void;
  markRecurringPaid: (billId: string) => void;
  addRecurringBill: (bill: Omit<RecurringBill, "id">) => void;
  deleteRecurringBill: (id: string) => void;
  addGroup: (group: Omit<Group, "id" | "expenses" | "settlements">) => void;
  addGroupExpense: (groupId: string, expense: Omit<GroupExpense, "id">) => void;
  recordGroupSettlement: (groupId: string, settlement: Omit<GroupSettlement, "id">) => void;
  contributeGoal: (goalId: string, amount: number) => void;
  completeGoal: (goalId: string) => void;
  addGoal: (goal: Omit<Goal, "id" | "contributions" | "completed">) => void;
  addAccount: (account: Omit<Account, "id">) => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  updateMcp: (patch: Partial<McpSettings>) => void;
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
  resetDemoData: () => void;
  getAccountBalance: (accountId: string) => number;
}

const PanamContext = createContext<PanamContextValue | null>(null);

export function PanamProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PanamState>(() => createSeedState());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PanamState;
        if (parsed && parsed.accounts && parsed.entries) {
          setState(parsed);
        }
      }
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state, hydrated]);

  const addEntry: PanamContextValue["addEntry"] = (entry) => {
    const newEntry: Entry = {
      ...entry,
      id: `e-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      entries: [newEntry, ...prev.entries],
    }));
  };

  const addEntriesBatch: PanamContextValue["addEntriesBatch"] = (items) => {
    const now = Date.now();
    const created: Entry[] = items.map((item, i) => ({
      ...item,
      id: `e-${now}-${i}-${Math.random().toString(36).slice(2, 5)}`,
      createdAt: new Date().toISOString(),
    }));
    setState((prev) => ({
      ...prev,
      entries: [...created, ...prev.entries],
    }));
  };

  const deleteEntry = (id: string) => {
    setState((prev) => ({
      ...prev,
      entries: prev.entries.filter((e) => e.id !== id),
    }));
  };

  const markRecurringPaid = (billId: string) => {
    setState((prev) => {
      const bill = prev.recurring.find((b) => b.id === billId);
      if (!bill) return prev;
      const cycle = getSalaryCycle(new Date(), prev.profile.salaryDay);
      const entry: Entry = {
        id: `e-rec-${Date.now()}`,
        type: "expense",
        amount: bill.amount,
        title: bill.title,
        categoryId: bill.categoryId,
        merchant: bill.merchant,
        accountId: bill.accountId,
        date: toIsoDate(new Date()),
        note: "Recurring payment",
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        entries: [entry, ...prev.entries],
        recurring: prev.recurring.map((r) =>
          r.id === billId ? { ...r, lastPaidCycleKey: cycle.key } : r
        ),
      };
    });
  };

  const addRecurringBill: PanamContextValue["addRecurringBill"] = (bill) => {
    setState((prev) => ({
      ...prev,
      recurring: [
        ...prev.recurring,
        { ...bill, id: `rec-${Date.now()}` },
      ],
    }));
  };

  const deleteRecurringBill = (id: string) => {
    setState((prev) => ({
      ...prev,
      recurring: prev.recurring.filter((r) => r.id !== id),
    }));
  };

  const addGroup: PanamContextValue["addGroup"] = (group) => {
    setState((prev) => ({
      ...prev,
      groups: [
        ...prev.groups,
        {
          ...group,
          id: `grp-${Date.now()}`,
          expenses: [],
          settlements: [],
        },
      ],
    }));
  };

  const addGroupExpense: PanamContextValue["addGroupExpense"] = (groupId, expense) => {
    setState((prev) => {
      const grp = prev.groups.find((g) => g.id === groupId);
      if (!grp) return prev;
      const me = grp.members.find((m) => m.isMe) ?? grp.members[0];
      const myShare = me ? expense.splits[me.id] ?? 0 : 0;
      const iPaid = me && expense.paidById === me.id;

      const newGroupExp: GroupExpense = {
        ...expense,
        id: `ge-${Date.now()}`,
      };

      // Also reflect your own share in your personal ledger
      const personalEntry: Entry | null =
        myShare > 0 || iPaid
          ? {
              id: `e-grp-${Date.now()}`,
              type: "expense",
              amount: iPaid ? expense.amount : myShare,
              myShare,
              title: expense.title,
              categoryId: expense.categoryId,
              merchant: grp.name,
              accountId: prev.accounts[0]?.id ?? "everyday",
              date: expense.date,
              note: iPaid
                ? `₹${myShare.toLocaleString("en-IN")} yours · ₹${Math.max(0, expense.amount - myShare).toLocaleString("en-IN")} lent`
                : `Split in ${grp.name}`,
              groupId,
              createdAt: new Date().toISOString(),
            }
          : null;

      return {
        ...prev,
        groups: prev.groups.map((g) =>
          g.id === groupId ? { ...g, expenses: [newGroupExp, ...g.expenses] } : g
        ),
        entries: personalEntry ? [personalEntry, ...prev.entries] : prev.entries,
      };
    });
  };

  const recordGroupSettlement: PanamContextValue["recordGroupSettlement"] = (
    groupId,
    settlement
  ) => {
    setState((prev) => ({
      ...prev,
      groups: prev.groups.map((g) =>
        g.id === groupId
          ? {
              ...g,
              settlements: [
                { ...settlement, id: `set-${Date.now()}` },
                ...g.settlements,
              ],
            }
          : g
      ),
    }));
  };

  const contributeGoal = (goalId: string, amount: number) => {
    if (amount <= 0) return;
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => {
        if (g.id !== goalId) return g;
        const monthLabel = new Date().toLocaleDateString("en-IN", { month: "short" });
        return {
          ...g,
          savedAmount: g.savedAmount + amount,
          contributions: [
            {
              id: `gc-${Date.now()}`,
              monthLabel,
              amount,
              planned: Math.round(g.targetAmount / 8),
              date: toIsoDate(new Date()),
            },
            ...g.contributions,
          ],
        };
      }),
    }));
  };

  const completeGoal = (goalId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === goalId ? { ...g, completed: true, savedAmount: Math.max(g.savedAmount, g.targetAmount) } : g
      ),
    }));
  };

  const addGoal: PanamContextValue["addGoal"] = (goal) => {
    setState((prev) => ({
      ...prev,
      goals: [
        ...prev.goals,
        {
          ...goal,
          id: `goal-${Date.now()}`,
          contributions: [],
          completed: false,
        },
      ],
    }));
  };

  const addAccount: PanamContextValue["addAccount"] = (account) => {
    setState((prev) => ({
      ...prev,
      accounts: [...prev.accounts, { ...account, id: `acc-${Date.now()}` }],
    }));
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const updateMcp = (patch: Partial<McpSettings>) => {
    setState((prev) => ({
      ...prev,
      mcp: { ...prev.mcp, ...patch },
    }));
  };

  const signIn = (email: string, name?: string) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        email,
        name: name || prev.profile.name,
        isAuthenticated: true,
      },
    }));
  };

  const signOut = () => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, isAuthenticated: false },
    }));
  };

  const resetDemoData = () => {
    const fresh = createSeedState();
    setState(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
  };

  const getAccountBalance = (accountId: string) => {
    const acc = state.accounts.find((a) => a.id === accountId);
    if (!acc) return 0;
    let bal = acc.initialBalance;
    for (const e of state.entries) {
      if (e.type === "income" && e.accountId === accountId) {
        bal += e.amount;
      } else if (e.type === "expense" && e.accountId === accountId) {
        bal -= e.amount;
      } else if (e.type === "transfer") {
        if (e.accountId === accountId) bal -= e.amount;
        if (e.toAccountId === accountId) bal += e.amount;
      }
    }
    return bal;
  };

  return (
    <PanamContext.Provider
      value={{
        state,
        hydrated,
        addEntry,
        addEntriesBatch,
        deleteEntry,
        markRecurringPaid,
        addRecurringBill,
        deleteRecurringBill,
        addGroup,
        addGroupExpense,
        recordGroupSettlement,
        contributeGoal,
        completeGoal,
        addGoal,
        addAccount,
        updateProfile,
        updateMcp,
        signIn,
        signOut,
        resetDemoData,
        getAccountBalance,
      }}
    >
      {children}
    </PanamContext.Provider>
  );
}

export function usePanam() {
  const ctx = useContext(PanamContext);
  if (!ctx) throw new Error("usePanam must be used inside PanamProvider");
  return ctx;
}
