import { useState, useEffect } from "react";
import { Phase1VSL } from "@/components/phases/Phase1VSL";
import { Phase2Questions, FormData } from "@/components/phases/Phase2Questions";
import { Phase3Calendar } from "@/components/phases/Phase3Calendar";
import { Phase4PreCall } from "@/components/phases/Phase4PreCall";

const STORAGE_KEY = "trading-funnel-progress";

const Index = () => {
  const [currentPhase, setCurrentPhase] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    hasTime: '',
    longTermGoal: '',
    mainDifficulty: '',
    name: '',
    phone: '',
    email: '',
    investmentCapacity: ''
  });

  // Load saved progress
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const { phase, data } = JSON.parse(saved);
      setCurrentPhase(phase);
      setFormData(data);
    }
  }, []);

  // Save progress
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      phase: currentPhase,
      data: formData
    }));
  }, [currentPhase, formData]);

  // Scroll to top when phase changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPhase]);

  // Play level up sound
  const playLevelUpSound = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
    oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
    oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.4);
  };

  const goToNextPhase = () => {
    playLevelUpSound();
    setCurrentPhase(prev => prev + 1);
  };

  return (
    <div className="relative w-full h-screen">
      {currentPhase === 1 && <Phase1VSL onNext={goToNextPhase} />}
      {currentPhase === 2 && (
        <Phase2Questions 
          onNext={goToNextPhase} 
          formData={formData}
          setFormData={setFormData}
        />
      )}
      {currentPhase === 3 && <Phase3Calendar onNext={goToNextPhase} />}
      {currentPhase === 4 && <Phase4PreCall />}
    </div>
  );
};

export default Index;
