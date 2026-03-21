import { create } from "zustand";
import { persist } from "zustand/middleware";
import { type SalaryInput, getDefaultInput } from "@/lib/tax-calculator";

// ---------------------------------------------------------------------------
// UI-only state that doesn't affect tax calculation but should persist
// ---------------------------------------------------------------------------

export interface UIPreferences {
  /** Per-field annual/monthly toggle for salary inputs */
  salaryInputModes: Record<string, "annual" | "monthly">;
}

// ---------------------------------------------------------------------------
// Combined store shape
// ---------------------------------------------------------------------------

export interface TaxStore {
  /** All inputs that feed the tax calculator */
  input: SalaryInput;

  /** UI preferences (input modes, etc.) */
  ui: UIPreferences;

  /** Partial-update the tax input */
  updateInput: (partial: Partial<SalaryInput>) => void;

  /** Replace the entire input (e.g. loading a preset) */
  setInput: (input: SalaryInput) => void;

  /** Reset to defaults */
  resetInput: () => void;

  /** Set annual/monthly mode for a specific salary field */
  setSalaryInputMode: (field: string, mode: "annual" | "monthly") => void;
}

// ---------------------------------------------------------------------------
// Store with localStorage persistence
// ---------------------------------------------------------------------------

export const useTaxStore = create<TaxStore>()(
  persist(
    (set) => ({
      input: getDefaultInput(),

      ui: {
        salaryInputModes: {},
      },

      updateInput: (partial) =>
        set((state) => ({ input: { ...state.input, ...partial } })),

      setInput: (input) => set({ input }),

      resetInput: () => set({ input: getDefaultInput() }),

      setSalaryInputMode: (field, mode) =>
        set((state) => ({
          ui: {
            ...state.ui,
            salaryInputModes: {
              ...state.ui.salaryInputModes,
              [field]: mode,
            },
          },
        })),
    }),
    {
      name: "tax-calculator-store",
      version: 1,
    }
  )
);
