import { useState } from "react";
import { PhaseContainer } from "../PhaseContainer";
import { NeonButton } from "../NeonButton";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface Phase2QuestionsProps {
  onNext: () => void;
  formData: FormData;
  setFormData: (data: FormData) => void;
}

export interface FormData {
  hasTime: string;
  longTermGoal: string;
  mainDifficulty: string;
  name: string;
  phone: string;
  email: string;
  investmentCapacity: string;
}

const questions = [
  {
    id: 'hasTime',
    question: 'Você tem de 1 a 2 horas por dia para operar?',
    type: 'choice' as const,
    options: ['Sim', 'Não', 'Depende do dia']
  },
  {
    id: 'longTermGoal',
    question: 'Qual seu objetivo no longo prazo com o mercado?',
    type: 'choice' as const,
    options: [
      'Viver 100% de trading',
      'Ter uma renda extra',
      'Aumentar meu patrimônio',
      'Ainda estou definindo'
    ]
  },
  {
    id: 'mainDifficulty',
    question: 'Qual sua maior dificuldade HOJE no mercado? E no que eu poderia te ajudar?',
    type: 'text' as const,
    warning: '⚠️ 70% dos candidatos são descartados por estarem incompletos. Seja o mais sincero possível.'
  },
  {
    id: 'contact',
    question: 'Informe seu nome e número de telefone',
    type: 'contact' as const
  },
  {
    id: 'email',
    question: 'Informe seu e-mail',
    type: 'email' as const
  },
  {
    id: 'investmentCapacity',
    question: 'Óbvio que pra fazer dinheiro com trade quanto mais capital você tiver melhor. Quanto você tem disponível agora para investir em você e no seu patrimônio?',
    type: 'choice' as const,
    options: [
      'Menos de R$500',
      'Entre R$500 e R$2.000',
      'Entre R$2.000 e R$5.000',
      'Acima de R$5.000'
    ]
  }
];

export const Phase2Questions = ({ onNext, formData, setFormData }: Phase2QuestionsProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const question = questions[currentQuestion];

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      onNext();
    }
  };

  const canProceed = () => {
    const q = questions[currentQuestion];
    if (q.type === 'choice') {
      return formData[q.id as keyof FormData] !== '';
    }
    if (q.type === 'text') {
      return formData.mainDifficulty.trim() !== '';
    }
    if (q.type === 'contact') {
      return formData.name.trim() !== '' && formData.phone.trim() !== '';
    }
    if (q.type === 'email') {
      return formData.email.trim() !== '' && formData.email.includes('@');
    }
    return false;
  };

  return (
    <PhaseContainer phaseNumber={2}>
      <div className="text-center space-y-12 max-w-3xl mx-auto">
        {/* Progress bar */}
        <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500"
            style={{ 
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              boxShadow: '0 0 10px hsl(var(--neon-glow))'
            }}
          />
        </div>

        <div className="animate-fade-in-up" key={currentQuestion}>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-glow">
            {question.question}
          </h2>

          {question.type === 'choice' && (
            <div className="space-y-4">
              {question.options!.map((option) => (
                <button
                  key={option}
                  onClick={() => setFormData({ ...formData, [question.id]: option })}
                  className={`w-full p-6 rounded-lg border-2 transition-all duration-300 text-left font-semibold text-lg ${
                    formData[question.id as keyof FormData] === option
                      ? 'border-primary bg-primary/20 neon-border'
                      : 'border-border bg-card hover:border-primary/50 hover:bg-card/80'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {question.type === 'text' && (
            <div className="space-y-4">
              <Textarea
                value={formData.mainDifficulty}
                onChange={(e) => setFormData({ ...formData, mainDifficulty: e.target.value })}
                placeholder="Seja detalhado e sincero..."
                className="min-h-[200px] text-lg panel-glass border-2"
              />
              {question.warning && (
                <p className="text-destructive text-sm font-semibold bg-destructive/10 p-4 rounded-lg border border-destructive/30">
                  {question.warning}
                </p>
              )}
            </div>
          )}

          {question.type === 'contact' && (
            <div className="space-y-6">
              <div className="space-y-2 text-left">
                <Label htmlFor="name" className="text-lg font-semibold">Nome completo</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Seu nome"
                  className="text-lg p-6 panel-glass border-2"
                />
              </div>
              <div className="space-y-2 text-left">
                <Label htmlFor="phone" className="text-lg font-semibold">Telefone (WhatsApp)</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="(00) 00000-0000"
                  className="text-lg p-6 panel-glass border-2"
                />
              </div>
            </div>
          )}

          {question.type === 'email' && (
            <div className="space-y-2 text-left">
              <Label htmlFor="email" className="text-lg font-semibold">E-mail</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="seu@email.com"
                className="text-lg p-6 panel-glass border-2"
              />
            </div>
          )}
        </div>

        <NeonButton onClick={handleNext} disabled={!canProceed()} pulse={canProceed()}>
          {currentQuestion < questions.length - 1 ? 'Continuar' : 'Próxima Etapa'}
        </NeonButton>
      </div>
    </PhaseContainer>
  );
};
