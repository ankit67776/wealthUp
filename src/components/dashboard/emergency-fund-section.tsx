'use client';

import { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { InvestmentPlanner } from './investment-planner';

const savingOptions = [500, 1000, 5000, 6000];

export function EmergencyFundSection() {
  const [target, setTarget] = useState(20000);
  const [monthlySaving, setMonthlySaving] = useState<number | string>(1000);
  const [customAmount, setCustomAmount] = useState('');
  const [showInvestmentPlanner, setShowInvestmentPlanner] = useState(false);

  const handleSavingChange = (value: string) => {
    setCustomAmount('');
    setMonthlySaving(Number(value));
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomAmount(value);
    const numValue = Number(value);
    if (!isNaN(numValue) && numValue > 0) {
      setMonthlySaving(numValue);
    } else {
      setMonthlySaving('custom');
    }
  };
  
  const currentMonthlySaving = typeof monthlySaving === 'number' ? monthlySaving : 0;
  const monthsToGoal = currentMonthlySaving > 0 ? Math.ceil(target / currentMonthlySaving) : 0;
  const years = Math.floor(monthsToGoal / 12);
  const months = monthsToGoal % 12;

  return (
    <div className="space-y-6 p-1 sm:p-4">
      <div>
        <Label htmlFor="target-amount" className="font-semibold">Your target emergency fund</Label>
        <div className="flex items-center gap-4 mt-2">
          <Slider
            id="target-amount"
            value={[target]}
            onValueChange={(value) => setTarget(value[0])}
            max={50000}
            step={1000}
          />
          <span className="font-bold text-primary w-24 text-right">
            ${target.toLocaleString()}
          </span>
        </div>
      </div>

      <div>
        <Label className="font-semibold">How much can you save per month?</Label>
        <RadioGroup
          value={typeof monthlySaving === 'number' && savingOptions.includes(monthlySaving) ? String(monthlySaving) : 'custom'}
          onValueChange={handleSavingChange}
          className="mt-2 grid grid-cols-2 gap-4"
        >
          {savingOptions.map((amount) => (
            <div key={amount} className="flex items-center space-x-2">
              <RadioGroupItem value={String(amount)} id={`r-${amount}`} />
              <Label htmlFor={`r-${amount}`} className="font-normal">
                ${amount.toLocaleString()}
              </Label>
            </div>
          ))}
          <div className="flex items-center space-x-2">
             <RadioGroupItem value="custom" id="r-custom" checked={typeof monthlySaving !== 'number' || !savingOptions.includes(monthlySaving)}/>
            <Input
              type="number"
              placeholder="Enter amount"
              value={customAmount}
              onChange={handleCustomAmountChange}
              className="h-9"
            />
          </div>
        </RadioGroup>
      </div>
      
      {monthsToGoal > 0 && (
        <div className="rounded-lg bg-secondary p-4 text-center">
          <p className="font-semibold text-secondary-foreground">
            You will reach your goal in
          </p>
          <p className="text-2xl font-bold text-primary">
            {years > 0 && `${years} year${years > 1 ? 's' : ''}`} {months > 0 && `${months} month${months > 1 ? 's' : ''}`}
          </p>
        </div>
      )}

      <Button className="w-full bg-accent hover:bg-accent/90" onClick={() => setShowInvestmentPlanner(true)}>
        See Investment Options
      </Button>

      <InvestmentPlanner open={showInvestmentPlanner} onOpenChange={setShowInvestmentPlanner} />
    </div>
  );
}
