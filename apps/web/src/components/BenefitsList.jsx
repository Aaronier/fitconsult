import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function BenefitsList({ benefits }) {
  return (
    <div className="space-y-4">
      {benefits.map((benefit, index) => (
        <div key={index} className="flex items-start gap-3">
          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
            <CheckCircle2 size={16} className="text-primary" />
          </div>
          <div>
            <h4 className="font-semibold mb-1">{benefit.title}</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}