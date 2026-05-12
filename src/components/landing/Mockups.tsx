import { PhoneFrame } from "./PhoneFrame";
import { HomeScreen } from "./screens/HomeScreen";
import { RankScreen } from "./screens/RankScreen";
import { ProfileScreen } from "./screens/ProfileScreen";
import { StoreScreen } from "./screens/StoreScreen";
import { SectionTag } from "./ProblemSolution";

export function Mockups() {
  const phones = [
    { screen: <HomeScreen />, label: "Home", rotate: -6, delay: 0 },
    { screen: <RankScreen />, label: "Ranking", rotate: 3, delay: 0.1 },
    { screen: <ProfileScreen />, label: "Perfil", rotate: -3, delay: 0.2 },
    { screen: <StoreScreen />, label: "Loja", rotate: 6, delay: 0.3 },
  ];

  return (
    <section id="mockups" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-accent/15 blur-[160px] rounded-full" />
      </div>

      <div className="container mx-auto px-6">
        <SectionTag>As telas</SectionTag>

        <div className="mt-8 mb-16 max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Quatro telas. <span className="text-gradient">Uma experiência</span>.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Cada tela do DailyQuest foi pensada para reforçar o ciclo de motivação:
            propor, completar, comparar e recompensar.
          </p>
        </div>

        {/* Phones - staggered */}
        <div className="relative flex flex-wrap justify-center items-end gap-x-2 gap-y-16 lg:gap-x-6">
          {phones.map((p, i) => (
            <div key={p.label} className="relative" style={{ zIndex: i % 2 === 0 ? 1 : 2 }}>
              <PhoneFrame label={p.label} rotate={p.rotate} delay={p.delay}>
                {p.screen}
              </PhoneFrame>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
