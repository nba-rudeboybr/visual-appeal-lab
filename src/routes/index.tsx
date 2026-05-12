import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { ProblemSolution } from "@/components/landing/ProblemSolution";
import { Features } from "@/components/landing/Features";
import { Mockups } from "@/components/landing/Mockups";
import { Differentials } from "@/components/landing/Differentials";
import { Audience } from "@/components/landing/Audience";
import { TechStack } from "@/components/landing/TechStack";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "DailyQuest — Sua rotina virou jogo" },
      {
        name: "description",
        content:
          "DailyQuest transforma hábitos diários em quests com XP, moedas, streaks e ranking entre amigos. Projeto acadêmico de Programação Mobile do UNASP.",
      },
      { property: "og:title", content: "DailyQuest — Sua rotina virou jogo" },
      {
        property: "og:description",
        content:
          "Um desafio por dia, XP, moedas e ranking com os amigos. Vire rotina, vire jogo.",
      },
    ],
  }),
});

function Index() {
  return (
    <main id="top" className="relative">
      <Nav />
      <Hero />
      <section id="features"><Features /></section>
      <ProblemSolution />
      <Mockups />
      <Differentials />
      <Audience />
      <section id="stack"><TechStack /></section>
      <Footer />
    </main>
  );
}
