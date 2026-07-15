import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ServiceCard({ title, description, icon: Icon, link, iconColor = 'text-primary' }) {
  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-all duration-300">
      <CardContent className="pt-6 flex-grow">
        <div className={`w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 ${iconColor}`}>
          <Icon size={28} />
        </div>
        <h3 className="text-xl font-semibold mb-3">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
      <CardFooter>
        <Button asChild variant="ghost" className="group p-0 h-auto font-medium">
          <Link to={link} className="flex items-center gap-2">
            Learn more
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}