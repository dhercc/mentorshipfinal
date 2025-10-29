import { PhaseContainer } from "../PhaseContainer";

export const Phase4PreCall = () => {
  return (
    <PhaseContainer phaseNumber={4}>
      <div className="text-center space-y-10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/20 neon-border animate-neon-pulse">
            <span className="text-4xl">🎉</span>
            <span className="text-2xl font-bold uppercase tracking-wider text-glow">
              Parabéns!
            </span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black leading-tight">
            Você foi uma das{" "}
            <span className="text-primary text-glow animate-glow-text">poucas pessoas aceitas</span>
            {" "}para fazer uma call comigo.
          </h1>
        </div>

        <p className="text-xl md:text-2xl text-muted-foreground font-medium max-w-3xl mx-auto">
          Agora assista esse vídeo abaixo que é{" "}
          <span className="text-primary font-bold">MUITO importante</span>
          {" "}para entender como vai funcionar a call.
        </p>

        {/* Pre-call VSL */}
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
                  [VSL Pré-Call - Vídeo Final]
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 space-y-4">
          <div className="flex items-center justify-center gap-2 text-primary">
            <svg className="w-6 h-6 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="font-semibold">Tudo pronto para sua call!</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Você receberá um e-mail de confirmação com todos os detalhes.
          </p>
        </div>
      </div>
    </PhaseContainer>
  );
};
