import React, { useState, useMemo } from 'react';
import { QUESTIONS } from './constants';
import { ScoreBoard } from './components/ScoreBoard';
import { ProgressBar } from './components/ProgressBar';
import { Question } from './types';
import { ArrowRight, RotateCcw, Check, X, HelpCircle, AlertCircle, RefreshCw, List, Play, ChevronRight } from 'lucide-react';

const BATCH_SIZE = 20;

const App: React.FC = () => {
  // Menu & Batch State
  const [isMenuOpen, setIsMenuOpen] = useState(true);
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [currentBatchLabel, setCurrentBatchLabel] = useState("");

  // Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  
  // Retry State
  const [incorrectQuestionIds, setIncorrectQuestionIds] = useState<number[]>([]);
  const [isRetryMode, setIsRetryMode] = useState(false);

  // Generate batches dynamically
  const batches = useMemo(() => {
    const chunks = [];
    const total = QUESTIONS.length;
    for (let i = 0; i < total; i += BATCH_SIZE) {
      const batchQuestions = QUESTIONS.slice(i, i + BATCH_SIZE);
      const startId = batchQuestions[0].id;
      const endId = batchQuestions[batchQuestions.length - 1].id;
      
      chunks.push({
        id: i,
        label: `問題 ${startId} - ${endId}`,
        questions: batchQuestions
      });
    }
    return chunks;
  }, []);

  // Start a specific batch
  const handleStartBatch = (batch: typeof batches[0]) => {
    setCurrentQuestions(batch.questions);
    setCurrentBatchLabel(batch.label);
    setIsMenuOpen(false);
    resetQuizState();
  };

  // Start all questions mode
  const handleStartAll = () => {
    setCurrentQuestions(QUESTIONS);
    const startId = QUESTIONS[0].id;
    const endId = QUESTIONS[QUESTIONS.length - 1].id;
    setCurrentBatchLabel(`全問 (${startId} - ${endId})`);
    setIsMenuOpen(false);
    resetQuizState();
  };

  // Reset quiz state for restart
  const resetQuizState = () => {
    setCurrentQuestionIndex(0);
    setSelectedOptions([]);
    setIsSubmitted(false);
    setScore(0);
    setTotalAnswered(0);
    setIncorrectQuestionIds([]);
    setIsRetryMode(false);
    window.scrollTo(0, 0);
  };

  // Return to menu
  const handleBackToMenu = () => {
    setIsMenuOpen(true);
    setCurrentQuestions([]);
    resetQuizState();
  };

  // Determine active questions (Normal vs Retry)
  const activeQuestions = useMemo(() => {
    if (isRetryMode) {
      // Retry mode: filter from GLOBAL questions to ensure we have the data
      // (Though incorrectQuestionIds are populated from current session)
      return QUESTIONS.filter(q => incorrectQuestionIds.includes(q.id));
    }
    return currentQuestions;
  }, [isRetryMode, incorrectQuestionIds, currentQuestions]);

  const currentQuestion = activeQuestions[currentQuestionIndex];
  
  // Quiz Completion Check
  const isQuizComplete = !isMenuOpen && activeQuestions.length > 0 && currentQuestionIndex >= activeQuestions.length;
  const isMultiSelect = currentQuestion?.correctAnswers.length > 1;

  // Handle option selection
  const handleOptionClick = (optionId: string) => {
    if (isSubmitted) return;

    if (isMultiSelect) {
      setSelectedOptions(prev => 
        prev.includes(optionId) 
          ? prev.filter(id => id !== optionId) 
          : [...prev, optionId]
      );
    } else {
      setSelectedOptions([optionId]);
    }
  };

  // Submit answer
  const handleSubmit = () => {
    if (selectedOptions.length === 0) return;

    const isCorrect = 
      selectedOptions.length === currentQuestion.correctAnswers.length &&
      selectedOptions.every(id => currentQuestion.correctAnswers.includes(id));

    if (isCorrect) {
      setScore(prev => prev + 1);
    } else {
      if (!isRetryMode) {
        setIncorrectQuestionIds(prev => 
          prev.includes(currentQuestion.id) ? prev : [...prev, currentQuestion.id]
        );
      }
    }
    setTotalAnswered(prev => prev + 1);
    setIsSubmitted(true);
  };

  // Next question
  const handleNext = () => {
    if (currentQuestionIndex < activeQuestions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOptions([]);
      setIsSubmitted(false);
      window.scrollTo(0, 0);
    }
  };

  // Retry only incorrect questions
  const handleRetryIncorrect = () => {
    if (incorrectQuestionIds.length === 0) return;
    
    setIsRetryMode(true);
    setCurrentQuestionIndex(0);
    setSelectedOptions([]);
    setIsSubmitted(false);
    setScore(0);
    setTotalAnswered(0);
    window.scrollTo(0, 0);
  };

  // Helper to determine option style
  const getOptionStyle = (optionId: string) => {
    const isSelected = selectedOptions.includes(optionId);
    const isCorrectAnswer = currentQuestion.correctAnswers.includes(optionId);

    if (isSubmitted) {
      if (isCorrectAnswer) return "bg-green-50 border-green-500 ring-1 ring-green-500";
      if (isSelected && !isCorrectAnswer) return "bg-red-50 border-red-500 ring-1 ring-red-500";
      return "bg-white border-gray-200 opacity-60";
    }

    if (isSelected) return "bg-blue-50 border-salesforce-blue ring-1 ring-salesforce-blue shadow-sm";
    return "bg-white border-gray-200 hover:border-salesforce-blue hover:bg-slate-50";
  };

  // --- MENU SCREEN ---
  if (isMenuOpen) {
    return (
      <div className="min-h-screen bg-salesforce-light flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-salesforce-dark mb-3">Experience Cloud Consultant</h1>
            <p className="text-gray-600">学習する問題セットを選択してください</p>
          </div>

          <div className="space-y-4">
            {batches.map((batch) => (
              <button
                key={batch.id}
                onClick={() => handleStartBatch(batch)}
                className="w-full bg-white hover:bg-blue-50 border border-gray-200 hover:border-salesforce-blue p-5 rounded-xl transition-all shadow-sm group flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 text-salesforce-blue rounded-full flex items-center justify-center font-bold group-hover:bg-salesforce-blue group-hover:text-white transition-colors">
                    {Math.floor(batch.id / BATCH_SIZE) + 1}
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-800">{batch.label}</div>
                    <div className="text-xs text-gray-500">{batch.questions.length} 問</div>
                  </div>
                </div>
                <ChevronRight className="text-gray-300 group-hover:text-salesforce-blue" />
              </button>
            ))}

            <div className="pt-4">
              <button
                onClick={handleStartAll}
                className="w-full bg-salesforce-dark hover:bg-blue-900 text-white p-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 font-semibold"
              >
                <Play size={18} />
                全問まとめて挑戦 ({QUESTIONS[0]?.id || 0} - {QUESTIONS[QUESTIONS.length - 1]?.id || 0})
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- SUMMARY SCREEN ---
  if (isQuizComplete) {
    const accuracy = totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0;
    
    return (
      <div className="min-h-screen bg-salesforce-light flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg max-w-lg w-full p-8 text-center border border-gray-200">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="text-salesforce-blue w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">学習完了！</h2>
          <p className="text-gray-500 mb-8">{currentBatchLabel}</p>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div className="text-3xl font-bold text-salesforce-blue mb-1">{score}</div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide">正解数</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div className="text-3xl font-bold text-gray-800 mb-1">{accuracy}%</div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide">正答率</div>
            </div>
          </div>

          <div className="space-y-3">
            {incorrectQuestionIds.length > 0 && !isRetryMode && (
              <button
                onClick={handleRetryIncorrect}
                className="w-full py-3.5 bg-salesforce-blue text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <RefreshCw size={18} />
                間違えた問題 ({incorrectQuestionIds.length}問) を解き直す
              </button>
            )}
            
            <button
              onClick={resetQuizState}
              className={`w-full py-3.5 font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 ${incorrectQuestionIds.length > 0 && !isRetryMode ? 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50' : 'bg-salesforce-blue text-white hover:bg-blue-600 shadow-sm'}`}
            >
              <RotateCcw size={18} />
              {isRetryMode ? '全問やり直す' : 'このセットをやり直す'}
            </button>

            <button
              onClick={handleBackToMenu}
              className="w-full py-3.5 text-gray-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
            >
              <List size={18} />
              メニュー（問題選択）に戻る
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- QUIZ SCREEN ---
  return (
    <div className="min-h-screen bg-salesforce-light pb-20 pt-20 font-sans">
      <ScoreBoard score={score} totalAnswered={totalAnswered} />

      <main className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header / Banner */}
        <div className="flex items-center justify-between mb-4">
           <button onClick={handleBackToMenu} className="text-sm text-gray-500 hover:text-salesforce-blue flex items-center gap-1">
             <List size={14} /> メニューに戻る
           </button>
           <span className="text-xs font-medium bg-gray-200 text-gray-600 px-2 py-1 rounded">
             {isRetryMode ? 'リトライモード' : currentBatchLabel}
           </span>
        </div>

        {isRetryMode && (
          <div className="bg-orange-50 border border-orange-200 text-orange-800 px-4 py-3 rounded-xl mb-6 flex items-center gap-2 text-sm font-medium">
            <AlertCircle size={16} />
            間違えた問題のリトライモード中 ({activeQuestions.length}問)
          </div>
        )}

        {/* Progress Section */}
        <div className="mb-6">
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-semibold text-gray-500">
              Question {currentQuestion.id} <span className="text-xs font-normal text-gray-400">({currentQuestionIndex + 1} / {activeQuestions.length})</span>
            </span>
            {isMultiSelect && (
              <span className="text-xs font-medium text-salesforce-blue bg-blue-100 px-2 py-1 rounded-full flex items-center gap-1">
                <AlertCircle size={12} />
                {currentQuestion.correctAnswers.length}つ選択
              </span>
            )}
          </div>
          <ProgressBar current={currentQuestionIndex + 1} total={activeQuestions.length} />
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8 mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-8 leading-relaxed">
            {currentQuestion.text}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleOptionClick(option.id)}
                disabled={isSubmitted}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-start gap-4 group ${getOptionStyle(option.id)}`}
              >
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border transition-colors ${
                  selectedOptions.includes(option.id) || (isSubmitted && currentQuestion.correctAnswers.includes(option.id))
                    ? 'border-transparent bg-salesforce-dark text-white' 
                    : 'border-gray-300 text-gray-500 group-hover:border-salesforce-blue group-hover:text-salesforce-blue'
                }`}>
                  {option.id}
                </div>
                <span className={`text-sm sm:text-base pt-1 ${isSubmitted && !currentQuestion.correctAnswers.includes(option.id) && !selectedOptions.includes(option.id) ? 'text-gray-400' : 'text-gray-700'}`}>
                  {option.text}
                </span>
                
                {isSubmitted && (
                  <div className="ml-auto flex-shrink-0">
                    {currentQuestion.correctAnswers.includes(option.id) && (
                      <Check className="text-green-500" size={20} />
                    )}
                    {selectedOptions.includes(option.id) && !currentQuestion.correctAnswers.includes(option.id) && (
                      <X className="text-red-500" size={20} />
                    )}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Explanation Card */}
        {isSubmitted && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8 mb-24 animate-fade-in-up">
            <div className="flex items-center gap-2 mb-4 text-salesforce-dark">
              <HelpCircle className="w-5 h-5" />
              <h3 className="font-bold text-lg">解説</h3>
            </div>
            <div className="prose prose-blue max-w-none">
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                {currentQuestion.explanation}
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer Actions */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="max-w-3xl mx-auto flex justify-center sm:justify-end">
          {!isSubmitted ? (
            <button
              onClick={handleSubmit}
              disabled={selectedOptions.length === 0}
              className="w-full sm:w-auto px-8 py-3 bg-salesforce-blue text-white font-semibold rounded-xl hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm active:scale-95 transform duration-100 flex items-center justify-center gap-2"
            >
              回答する
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="w-full sm:w-auto px-8 py-3 bg-salesforce-dark text-white font-semibold rounded-xl hover:bg-blue-900 transition-colors shadow-sm flex items-center justify-center gap-2 animate-bounce-short"
            >
              {currentQuestionIndex < activeQuestions.length - 1 ? '次へ' : '結果を見る'}
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};

export default App;