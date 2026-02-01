export interface SimulationControlProps {
  onSimulate: () => void;
  onReset: () => void;
  isSimulating: boolean;
  hasActiveSimulation: boolean;
  fleetAvailable: boolean;
  onToggleFleet: () => void;
}
