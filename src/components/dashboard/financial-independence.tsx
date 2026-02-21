import { Progress } from "@/components/ui/progress";
import { Separator } from "../ui/separator";

export function FinancialIndependence() {  
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="font-semibold text-card-foreground">Financial Independence</h3>
        <p className="text-sm text-muted-foreground mt-1">Your age of financial independence is the age you will be when you can live off your investments.</p>
      </div>
      <Separator />
      <div>
        <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-primary">45</p>
            <p className="text-sm text-muted-foreground">years old</p>
        </div>
        <Progress value={60} className="mt-4 h-2" />
        <p className="text-xs text-muted-foreground mt-1">You're 60% there!</p>
      </div>
    </div>
  );
}
