import { Button } from "@/components/ui/button";
import { env } from "@/env";

export default function Home() {
  return (
    <main>
      <h1>{env.API_URL}</h1>

      <div className="text-lg text-indigo-500 font-bold">Hello world!</div>
      <Button className="bg-blue-500 hover:bg-blue-700 text-white">
        Click me
      </Button>
    </main>
  );
}
