import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { placeholderImages } from '@/lib/placeholder-images';

export function FinancialIndependence() {
  const image = placeholderImages['financial-independence-hero'];
  
  return (
    <Card className="relative overflow-hidden bg-card">
      <CardHeader>
        <CardTitle>Financial Independence</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-lg mb-2">You will be financially independent by the age of <span className="font-bold text-primary">45</span>.</p>
        <a href="#" className="text-sm text-accent-foreground/80 hover:text-accent-foreground underline">How we calculate this?</a>
      </CardContent>
      {image && (
        <Image 
          src={image.imageUrl}
          alt={image.description}
          width={150}
          height={100}
          data-ai-hint={image.imageHint}
          className="absolute bottom-0 right-0 opacity-10"
        />
      )}
    </Card>
  );
}
