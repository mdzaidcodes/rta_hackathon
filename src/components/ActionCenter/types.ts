import { Intervention } from "@/data/mockData";

export interface ActionCenterProps {
  intervention: Intervention | null;
  onExecute: () => void;
  isExecuting: boolean;
}
