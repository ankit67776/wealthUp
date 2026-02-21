'use client';
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function FinancialIndependence() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="font-semibold text-card-foreground">Financial Independence Age</h3>
        <p className="text-sm text-muted-foreground mt-1">This is the age you can retire with your current savings and investments.</p>
      </div>
      <Tabs defaultValue="potential" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="trajectory">Current Trajectory</TabsTrigger>
          <TabsTrigger value="potential">Your Potential</TabsTrigger>
        </TabsList>
        <TabsContent value="trajectory" className="mt-4">
            <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-primary">65</p>
                <p className="text-sm text-muted-foreground">years old</p>
            </div>
            <Progress value={25} className="mt-4 h-2" />
        </TabsContent>
        <TabsContent value="potential" className="mt-4">
            <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-bold text-primary">38</p>
                    <p className="text-sm text-muted-foreground">years old</p>
                </div>
                <Badge className="bg-green-100 text-green-800 border-green-200">27 years sooner!</Badge>
            </div>
            <Progress value={80} className="mt-4 h-2 bg-gradient-to-r from-purple-400 to-pink-500" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
