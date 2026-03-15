import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Question } from '../data/questions';

interface ResultProps {
  key?: React.Key;
  score: number;
  totalQuestions: number;
  student: { name: string; className: string };
  onReview: () => void;
  onRetry: () => void;
}

export function Result({ score, totalQuestions, student, onReview, onRetry }: ResultProps) {
  React.useEffect(() => {
    if (score / totalQuestions > 0.5) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#4f46e5', '#10b981', '#f59e0b']
      });
    }
  }, [score, totalQuestions]);

  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 w-full max-w-lg mx-auto text-center"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Chúc mừng!</h2>
        <p className="text-gray-600 text-lg">
          Bạn <span className="font-semibold text-indigo-600">{student.name}</span> (Lớp {student.className}) đã hoàn thành bài thi.
        </p>
      </div>

      <div className="relative w-48 h-48 mx-auto mb-8">
        <svg className="w-full h-full" viewBox="0 0 36 36">
          <path
            className="text-gray-200"
            strokeWidth="3"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path
            className={`${percentage >= 50 ? 'text-emerald-500' : 'text-rose-500'}`}
            strokeDasharray={`${percentage}, 100`}
            strokeWidth="3"
            strokeLinecap="round"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-gray-900">{score}</span>
          <span className="text-sm text-gray-500">/ {totalQuestions}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
          <div className="text-emerald-600 text-sm font-semibold mb-1">Số câu đúng</div>
          <div className="text-2xl font-bold text-emerald-700">{score}</div>
        </div>
        <div className="bg-rose-50 rounded-2xl p-4 border border-rose-100">
          <div className="text-rose-600 text-sm font-semibold mb-1">Số câu sai</div>
          <div className="text-2xl font-bold text-rose-700">{totalQuestions - score}</div>
        </div>
      </div>

      <div className="space-y-4">
        <button
          onClick={onReview}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-colors shadow-md"
        >
          Xem giải thích chi tiết
        </button>
        <button
          onClick={onRetry}
          className="w-full bg-white hover:bg-gray-50 text-indigo-600 border-2 border-indigo-100 font-bold py-4 rounded-xl transition-colors"
        >
          Làm lại bài thi
        </button>
      </div>
    </motion.div>
  );
}
