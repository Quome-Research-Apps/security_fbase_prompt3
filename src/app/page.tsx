import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, BarChart, FlaskConical, Leaf, BrainCircuit } from 'lucide-react';
import { AppLogo } from '@/components/app-logo';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <AppLogo />
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/dashboard">Log In</Link>
            </Button>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/dashboard">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-20 md:py-32">
          <div className="container text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Gain Insight, Regain Control
            </h1>
            <p className="mx-auto mt-6 max-w-[700px] text-lg text-foreground/80 md:text-xl">
              ChroniCare Insights helps you track symptoms, treatments, and lifestyle factors to uncover patterns and better manage your chronic condition.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/dashboard">Start Your Health Journey</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32 bg-card">
          <div className="container">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <h2 className="font-headline text-3xl font-bold sm:text-4xl">A Smarter Way to Manage Your Health</h2>
              <p className="mt-4 text-foreground/80">
                All the tools you need to understand your body's signals and make informed decisions.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <FeatureCard
                icon={<CheckCircle className="h-8 w-8 text-primary" />}
                title="Unified Data Logging"
                description="Effortlessly log symptoms, treatments, and lifestyle factors in one place. All entries are timestamped for precise tracking."
              />
              <FeatureCard
                icon={<BarChart className="h-8 w-8 text-primary" />}
                title="Visualization Dashboard"
                description="Interactive charts bring your data to life. Overlay symptoms with lifestyle or environmental data to spot connections."
              />
              <FeatureCard
                icon={<BrainCircuit className="h-8 w-8 text-primary" />}
                title="AI-Powered Correlations"
                description="Our GenAI tool analyzes your data to surface potential correlations with environmental factors like weather and air quality."
              />
              <FeatureCard
                icon={<Leaf className="h-8 w-8 text-primary" />}
                title="Environmental Insights"
                description="Automatically fetches local weather and air quality data to provide a more holistic view of potential triggers."
              />
              <FeatureCard
                icon={<FlaskConical className="h-8 w-8 text-primary" />}
                title="Track Treatment Efficacy"
                description="Monitor how your treatments affect your symptoms over time, helping you and your doctor optimize your care plan."
              />
              <FeatureCard
                icon={<CheckCircle className="h-8 w-8 text-primary" />}
                title="Data Export"
                description="You own your data. Export your complete health history to CSV anytime to share with your healthcare providers."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-card">
        <div className="container flex h-16 items-center justify-between">
          <p className="text-sm text-foreground/60">&copy; {new Date().getFullYear()} ChroniCare Insights. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-sm hover:underline">Privacy Policy</Link>
            <Link href="#" className="text-sm hover:underline">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Card className="bg-background border-border/50 shadow-lg hover:shadow-xl transition-shadow">
      <CardHeader className="flex flex-row items-center gap-4">
        {icon}
        <CardTitle className="font-headline text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-foreground/80">{description}</p>
      </CardContent>
    </Card>
  );
}
