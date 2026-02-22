'use client';
import { Card } from '@/components/ui/card';

const SparkleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
        <path d="M22 2L20 7" />
        <path d="M2 22L7 20" />
    </svg>
);

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <Card className="rounded-lg p-12 shadow-sm w-full max-w-sm border-primary">
         <div className="flex items-center justify-center">
            <div className="relative">
                <h1 className="text-5xl font-bold text-primary tracking-tight">
                    wealthup
                </h1>
                <div className="absolute -top-4 -right-4 text-accent">
                    <SparkleIcon className="w-8 h-8" />
                </div>
            </div>
        </div>
      </Card>
    </div>
  );
}
