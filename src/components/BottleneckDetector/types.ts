import { Bottleneck } from "@/data/mockData";

export interface BottleneckDetectorProps {
  bottlenecks: Bottleneck[];
}

export interface BottleneckItemProps {
  bottleneck: Bottleneck;
  index: number;
}
