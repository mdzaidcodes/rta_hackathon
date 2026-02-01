import { Intervention } from "@/data/mockData";

interface InterventionDetailsProps {
  intervention: Intervention;
}

export const InterventionDetails = ({ intervention }: InterventionDetailsProps) => {
  return (
    <div className="p-4 rounded-lg bg-white border border-border">
      <h4 className="font-semibold text-foreground mb-1">
        {intervention.title}
      </h4>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {intervention.description}
      </p>
    </div>
  );
};
