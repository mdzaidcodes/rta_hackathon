import { useState } from "react";
import { Header } from "@/components/Header";
import { LivePulseMap } from "@/components/LivePulseMap";
import { Zone, initialZones } from "@/data/mockData";

const Index = () => {
  const [zones] = useState<Zone[]>(initialZones);

  return (
    <div className="min-h-screen bg-background">
      <Header systemStatus="online" />

      <main className="p-6 max-w-[1600px] mx-auto">
        <LivePulseMap
          zones={zones}
          activeBottleneck={null}
        />
      </main>
    </div>
  );
};

export default Index;
