import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Login } from './components/Login';
import { Quiz } from './components/Quiz';
import { Result } from './components/Result';
import { Review } from './components/Review';
import { questions as initialQuestions, Question, MultipleChoiceQuestion, TrueFalseQuestion, ShortAnswerQuestion } from './data/questions';
import { useAudio } from './hooks/use-audio';

type GameState = 'login' | 'playing' | 'result' | 'review';

interface Student {
  name: string;
  className: string;
}

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('login');
  const [student, setStudent] = useState<Student | null>(null);
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [score, setScore] = useState(0);

  const { playCorrect, playIncorrect } = useAudio();

  useEffect(() => {
    const savedStudent = localStorage.getItem('quiz_student');
    if (savedStudent) {
      setStudent(JSON.parse(savedStudent));
    }
  }, []);

  const handleStart = (studentData: Student) => {
    setStudent(studentData);
    localStorage.setItem('quiz_student', JSON.stringify(studentData));
    startQuiz();
  };

  const startQuiz = () => {
    setQuestions(shuffleArray(initialQuestions));
    setCurrentQuestionIndex(0);
    setAnswers({});
    setScore(0);
    setGameState('playing');
  };

  const checkAnswer = (question: Question, answer: any): boolean => {
    if (question.type === 'multiple_choice') {
      return answer === (question as MultipleChoiceQuestion).correctAnswer;
    }
    if (question.type === 'true_false') {
      const q = question as TrueFalseQuestion;
      return Array.isArray(answer) && answer.every((a, i) => a === q.statements[i].isTrue);
    }
    if (question.type === 'short_answer') {
      return String(answer).trim().toLowerCase() === (question as ShortAnswerQuestion).correctAnswer.toLowerCase();
    }
    return false;
  };

  const handleAnswer = (answer: any) => {
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = checkAnswer(currentQuestion, answer);
    
    let newScore = score;
    if (isCorrect) {
      playCorrect();
      newScore = score + 1;
      setScore(newScore);
    } else {
      playIncorrect();
    }

    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: answer }));

    if (currentQuestionIndex < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex((prev) => prev + 1);
      }, 500);
    } else {
      setTimeout(() => {
        saveResult(newScore);
        setGameState('result');
      }, 500);
    }
  };

  const saveResult = (finalScore: number) => {
    if (!student) return;
    const results = JSON.parse(localStorage.getItem('quiz_results') || '[]');
    results.push({
      student,
      score: finalScore,
      total: questions.length,
      date: new Date().toISOString(),
    });
    localStorage.setItem('quiz_results', JSON.stringify(results));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <AnimatePresence mode="wait">
        {gameState === 'login' && (
          <Login key="login" onStart={handleStart} />
        )}
        
        {gameState === 'playing' && (
          <Quiz
            key="quiz"
            question={questions[currentQuestionIndex]}
            questionIndex={currentQuestionIndex}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
          />
        )}

        {gameState === 'result' && student && (
          <Result
            key="result"
            score={score}
            totalQuestions={questions.length}
            student={student}
            onReview={() => setGameState('review')}
            onRetry={startQuiz}
          />
        )}

        {gameState === 'review' && (
          <Review
            key="review"
            questions={questions}
            answers={answers}
            onRetry={startQuiz}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
