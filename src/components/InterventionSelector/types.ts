import { InterventionOption } from "@/data/mockData";

export interface InterventionSelectorProps {
  options: InterventionOption[];
  selectedId: string | null;
  onSelect: (option: InterventionOption) => void;
  onExecute: () => void;
  isExecuting: boolean;
  showSelector: boolean;
}

export interface InterventionOptionCardProps {
  option: InterventionOption;
  isSelected: boolean;
  onSelect: (option: InterventionOption) => void;
}

export interface SelectedInterventionDetailProps {
  option: InterventionOption;
  isExecuting: boolean;
  onExecute: () => void;
}
