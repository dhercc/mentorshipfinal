import { PhaseContainer } from "../PhaseContainer";
import { NeonButton } from "../NeonButton";

interface Phase1VSLProps {
  onNext: () => void;
}

export const Phase1VSL = ({ onNext }: Phase1VSLProps) => {
  return (
    <PhaseContainer phaseNumber={1}>
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-black leading-tight animate-glow-text">
            Se torne um trader financiado e lucre seus primeiros{" "}
            <span className="text-primary text-glow">10k</span> com o mercado em{" "}
            <span className="text-primary text-glow">4 meses garantido</span>.
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            E caso você não obtenha o resultado esperado eu mesmo devolvo seu dinheiro.
          </p>
        </div>

        {/* VSL Placeholder */}
        <div className="my-12 mx-auto max-w-4xl">
          <div className="relative aspect-video rounded-xl overflow-hidden neon-border panel-glass">
            <div className="absolute inset-0 flex items-center justify-center bg-secondary/50">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 mx-auto rounded-full bg-primary/20 flex items-center justify-center neon-border">
                  <svg className="w-10 h-10 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </div>
                <p className="text-muted-foreground">
                  [VSL Principal - Vídeo de Apresentação]
                </p>
              </div>
            </div>
          </div>
        </div>

        <NeonButton onClick={onNext}>
          Próxima Etapa
        </NeonButton>
      </div>
    </PhaseContainer>
  );
};
