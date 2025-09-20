import { CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ThankYou() {
  return (
    <div className="w-full max-w-lg animate-in fade-in-50 duration-500">
      <Card className="shadow-lg">
        <CardHeader className="items-center text-center p-8">
          <CheckCircle2 className="h-16 w-16 text-green-500" />
          <CardTitle className="text-3xl font-bold pt-4">Thank You!</CardTitle>
          <CardDescription>
            Your feedback has been successfully submitted. We appreciate you taking the time to help us improve.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center text-sm text-muted-foreground">
            You can now safely close this window.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
