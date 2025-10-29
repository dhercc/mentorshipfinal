import { PhaseContainer } from "../PhaseContainer";
import { NeonButton } from "../NeonButton";

interface Phase3CalendarProps {
  onNext: () => void;
}

export const Phase3Calendar = ({ onNext }: Phase3CalendarProps) => {
  return (
    <PhaseContainer phaseNumber={3}>
      <div className="text-center space-y-8">
        <h1 className="text-4xl md:text-5xl font-black animate-glow-text">
          Agende sua call comigo para que eu possa entender melhor o seu caso{" "}
          <span className="text-primary text-glow">(é 100% gratuito, sem compromisso)</span>
        </h1>

        {/* Calendar Placeholder - Integrate Calendly or Cal.com here */}
        <div className="my-12 mx-auto max-w-4xl">
          <div className="relative min-h-[600px] rounded-xl overflow-hidden neon-border panel-glass">
            <div className="absolute inset-0 flex items-center justify-center bg-secondary/30">
              <div className="text-center space-y-6 p-8">
                <div className="w-24 h-24 mx-auto rounded-full bg-primary/20 flex items-center justify-center neon-border">
                  <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="space-y-2">
                  <p className="text-muted-foreground text-lg">
                    [Integração com Calendly/Cal.com]
                  </p>
                  <p className="text-sm text-muted-foreground/70">
                    Adicione seu link de agendamento aqui
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <NeonButton onClick={onNext}>
          Avançar
        </NeonButton>
      </div>
    </PhaseContainer>
  );
};
