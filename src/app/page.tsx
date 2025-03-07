import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main>
      <div className="space-y-4 p-4 mt-2 border-4 border-emerald-600 max-w-xl">
        <h2 className="text-lg font-semibold">Light Mode</h2>
        <div className="flex flex-wrap gap-2">
          <Button className="bg-primary text-foreground hover:bg-primary/80">
            Primary
          </Button>
          <Button className="bg-secondary text-foreground hover:bg-secondary/80">
            Secondary
          </Button>
          <Button className="bg-accent text-foreground hover:bg-accent/80">
            Accent
          </Button>
          <Button className="bg-success text-foreground hover:bg-success/80">
            Success
          </Button>
          <Button className="bg-warning text-foreground hover:bg-warning/80">
            Warning
          </Button>
          <Button className="bg-error text-foreground hover:bg-error/80">
            Error
          </Button>
        </div>
      </div>

      {/* add class "dark" to the parent div to enable dark mode */}
      <div className="dark space-y-4 p-4 mt-2 bg-background border-4 border-stone-400 max-w-xl">
        <h2 className="text-lg font-semibold text-foreground">Dark Mode</h2>
        <div className="flex flex-wrap gap-2">
          <Button className="bg-primary text-foreground hover:bg-primary/80">
            Primary
          </Button>
          <Button className="bg-secondary text-foreground hover:bg-secondary/80">
            Secondary
          </Button>
          <Button className="bg-accent text-foreground hover:bg-accent/80">
            Accent
          </Button>
          <Button className="bg-success text-foreground hover:bg-success/80">
            Success
          </Button>
          <Button className="bg-warning text-foreground hover:bg-warning/80">
            Warning
          </Button>
          <Button className="bg-error text-foreground hover:bg-error/80">
            Error
          </Button>
        </div>
      </div>
    </main>
  );
}
