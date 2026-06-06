import { ReacLanding } from "@/components/reac/ReacLanding";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Marketing, tecnologia y automatizacion para negocios",
  description:
    "Reac Studio crea sistemas digitales con web, campanas, automatizacion, inteligencia artificial y datos para negocios que quieren vender mejor.",
  path: "/"
});

export default function Home() {
  return <ReacLanding />;
}
