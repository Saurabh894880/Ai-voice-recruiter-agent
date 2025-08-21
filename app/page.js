import Image from "next/image";
import { Button } from "@/components/ui/button";
import Provider from "./provider";

export default function Home() {
  return (
    <Provider>
      <h1>Welcome to the AI InterView Scheduler Voice Agent</h1>
      <Button>Get Started</Button>
    </Provider>
  );
}
