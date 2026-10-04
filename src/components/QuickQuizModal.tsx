import React, { useState } from 'react';
import { X, HelpCircle, CheckCircle2, AlertCircle, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { useLanguage } from '../i18n/LanguageContext';

interface QuickQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickQuizModal: React.FC<QuickQuizModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const qz = t.quiz || {
    title: 'Ancient Metrology Quick Quiz',
    subtitle: 'Test your knowledge of finger widths, seed weights, and water clocks!',
    questionOf: 'Question',
    score: 'Score',
    hint: 'Hint',
    correct: 'That’s Right!',
    goodTry: 'Good try! Here’s the answer:',
    funFact: 'Fun Fact',
    nextQuestion: 'Next Question →',
    seeFinalScore: 'See My Final Score 🏆',
    quizComplete: 'Quiz Complete!',
    youScored: 'You scored',
    outOf: 'out of',
    perfectScoreMsg: '🌟 Perfect Score! You are a master of Ancient Indian Metrology!',
    greatJobMsg: '👏 Great job! You understand how ancient people measured the world using hands, seeds, and water.',
    nicePracticeMsg: '🌱 Nice practice! Explore the converter and instruments pages to learn even more fun comparisons.',
    tryAgain: 'Try Again',
    backToExplorer: 'Back to Explorer',
  };

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!isOpen) return null;

  const currentQ = QUIZ_QUESTIONS[currentIndex];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D231E]/60 backdrop-blur-xs animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="quiz-modal-title">
      <div 
        className="relative w-full max-w-xl bg-white border-2 border-[#B5651D]/40 rounded-xl shadow-2xl p-6 sm:p-7 text-[#333333]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#E2D7C3]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-[#F7F3E8] text-[#B5651D] border border-[#C9A227]/40">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 id="quiz-modal-title" className="text-xl font-serif font-bold text-[#5B2333]">
                {qz.title}
              </h2>
              <p className="text-xs text-[#555555]">
                {qz.subtitle}
              </p>
            </div>
          </div>
          <button
            id="close-quiz-btn"
            onClick={onClose}
            className="p-1.5 text-[#555555] hover:text-[#5B2333] hover:bg-[#F7F3E8] rounded-lg transition-colors cursor-pointer"
            aria-label="Close quiz dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quiz Body */}
        {!isFinished ? (
          <div className="mt-5 space-y-5">
            {/* Progress Bar & Counter */}
            <div className="flex items-center justify-between text-xs text-[#555555] mb-1">
              <span>{qz.questionOf} {currentIndex + 1} {qz.outOf} {QUIZ_QUESTIONS.length}</span>
              <span className="font-bold text-[#B5651D]">{qz.score}: {score}</span>
            </div>
            <div className="w-full h-2 bg-[#E2D7C3] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#B5651D] transition-all duration-300 rounded-full"
                style={{ width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
              />
            </div>

            {/* Question Card */}
            <div className="p-4 rounded-lg bg-[#F7F3E8] border border-[#C9A227]/40">
              <h3 className="text-base font-bold text-[#5B2333] leading-snug">
                {currentQ.question}
              </h3>
              <p className="text-xs text-[#B5651D] mt-1 font-semibold italic">
                {qz.hint}: {currentQ.plainHint}
              </p>
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {currentQ.options.map((option, idx) => {
                let btnStyle = "bg-white border-[#E2D7C3] hover:border-[#B5651D] hover:bg-[#F7F3E8] text-[#333333]";
                if (isAnswered) {
                  if (idx === currentQ.correctIndex) {
                    btnStyle = "bg-[#7E9A4B]/20 border-[#7E9A4B] text-[#2F5210] font-bold";
                  } else if (idx === selectedOption) {
                    btnStyle = "bg-[#D94E34]/15 border-[#D94E34] text-[#8C1D0D]";
                  } else {
                    btnStyle = "bg-white border-[#E2D7C3] text-[#555555] opacity-50";
                  }
                }

                return (
                  <button
                    key={idx}
                    id={`quiz-option-${idx}`}
                    onClick={() => handleSelectOption(idx)}
                    disabled={isAnswered}
                    className={`w-full text-left p-3.5 rounded-lg border-l-4 text-sm transition-all duration-150 flex items-start gap-3 cursor-pointer ${
                      isAnswered && idx === currentQ.correctIndex ? 'border-l-[#7E9A4B]' : isAnswered && idx === selectedOption ? 'border-l-[#D94E34]' : 'border-l-[#C9A227]'
                    } ${btnStyle}`}
                  >
                    <span className="w-6 h-6 rounded-full border border-current shrink-0 flex items-center justify-center text-xs font-bold mt-0.5">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="leading-relaxed font-medium">{option}</span>
                  </button>
                );
              })}
            </div>

            {/* Explanation box on answer */}
            {isAnswered && (
              <div className="p-4 rounded-lg bg-[#F7F3E8] border border-[#B5651D]/40 animate-fade-in text-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  {selectedOption === currentQ.correctIndex ? (
                    <span className="text-[#38761D] flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> {qz.correct}
                    </span>
                  ) : (
                    <span className="text-[#B5651D] flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4" /> {qz.goodTry}
                    </span>
                  )}
                </div>
                <p className="text-[#333333] leading-relaxed font-medium">
                  {currentQ.explanation}
                </p>
                <div className="p-2 rounded bg-white border border-[#E2D7C3] text-[#555555] flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#C9A227] shrink-0 mt-0.5" />
                  <span><strong>{qz.funFact}:</strong> {currentQ.funFact}</span>
                </div>
              </div>
            )}

            {/* Next Button */}
            {isAnswered && (
              <div className="pt-2 flex justify-end">
                <button
                  id="quiz-next-btn"
                  onClick={handleNext}
                  className="px-5 py-2 rounded-lg bg-[#B5651D] hover:bg-[#8C3F0D] text-white font-bold text-sm transition-colors cursor-pointer shadow-xs"
                >
                  {currentIndex + 1 < QUIZ_QUESTIONS.length ? qz.nextQuestion : qz.seeFinalScore}
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Finished Screen */
          <div className="mt-6 py-6 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#F7F3E8] border border-[#C9A227]/40 flex items-center justify-center text-[#B5651D]">
              <Trophy className="w-9 h-9 text-[#C9A227]" />
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold text-[#5B2333]">
                {qz.quizComplete}
              </h3>
              <p className="text-sm text-[#555555] mt-1">
                {qz.youScored} <strong className="text-[#B5651D] text-lg">{score}</strong> {qz.outOf} <strong className="text-lg text-[#5B2333]">{QUIZ_QUESTIONS.length}</strong>!
              </p>
            </div>

            <div className="p-4 max-w-sm mx-auto rounded-lg bg-[#F7F3E8] border border-[#C9A227]/40 text-xs text-[#333333]">
              {score === QUIZ_QUESTIONS.length ? (
                <span className="font-bold text-[#5B2333]">{qz.perfectScoreMsg}</span>
              ) : score >= 4 ? (
                <span className="font-medium text-[#333333]">{qz.greatJobMsg}</span>
              ) : (
                <span className="font-medium text-[#333333]">{qz.nicePracticeMsg}</span>
              )}
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                id="quiz-restart-btn"
                onClick={handleRestart}
                className="px-4 py-2 rounded-lg border border-[#B5651D] text-[#B5651D] hover:bg-[#F7F3E8] font-bold text-sm transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> {qz.tryAgain}
              </button>
              <button
                id="quiz-done-btn"
                onClick={onClose}
                className="px-5 py-2 rounded-lg bg-[#B5651D] hover:bg-[#8C3F0D] text-white font-bold text-sm transition-colors cursor-pointer shadow-xs"
              >
                {qz.backToExplorer}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
