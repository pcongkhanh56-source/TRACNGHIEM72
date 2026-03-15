import React from 'react';
import { motion } from 'framer-motion';
import { Question, MultipleChoiceQuestion, TrueFalseQuestion, ShortAnswerQuestion } from '../data/questions';
import { InlineMath } from 'react-katex';

interface ReviewProps {
  key?: React.Key;
  questions: Question[];
  answers: Record<string, any>;
  onRetry: () => void;
}

export function Review({ questions, answers, onRetry }: ReviewProps) {
  const renderMath = (text: string) => {
    const parts = text.split(/(\$.*?\$)/g);
    return parts.map((part, index) => {
      if (part.startsWith('$') && part.endsWith('$')) {
        return <InlineMath key={index} math={part.slice(1, -1)} />;
      }
      return <span key={index}>{part}</span>;
    });
  };

  const isCorrect = (question: Question, answer: any) => {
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl shadow-xl p-6 md:p-10 w-full max-w-4xl mx-auto"
    >
      <div className="flex justify-between items-center mb-8 border-b pb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Giải thích chi tiết</h2>
        <button
          onClick={onRetry}
          className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 font-semibold py-2 px-6 rounded-xl transition-colors"
        >
          Làm lại bài thi
        </button>
      </div>

      <div className="space-y-12">
        {questions.map((q, index) => {
          const answer = answers[q.id];
          const correct = isCorrect(q, answer);

          return (
            <div key={q.id} className={`p-6 rounded-2xl border-2 ${correct ? 'border-emerald-200 bg-emerald-50/30' : 'border-rose-200 bg-rose-50/30'}`}>
              <div className="flex items-start gap-4 mb-4">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${correct ? 'bg-emerald-500' : 'bg-rose-500'}`}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">{renderMath(q.content)}</h3>
                  {q.svg && (
                    <div className="mb-4 text-indigo-600 max-w-sm" dangerouslySetInnerHTML={{ __html: q.svg }} />
                  )}

                  {q.type === 'multiple_choice' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                      {(q as MultipleChoiceQuestion).options.map((opt, i) => {
                        const isSelected = answer === i;
                        const isCorrectOpt = (q as MultipleChoiceQuestion).correctAnswer === i;
                        let optClass = 'border-gray-200 text-gray-600';
                        if (isCorrectOpt) optClass = 'border-emerald-500 bg-emerald-100 text-emerald-800 font-medium';
                        else if (isSelected && !isCorrectOpt) optClass = 'border-rose-500 bg-rose-100 text-rose-800';

                        return (
                          <div key={i} className={`p-3 rounded-xl border-2 ${optClass}`}>
                            <span className="font-bold mr-2">{String.fromCharCode(65 + i)}.</span>
                            {renderMath(opt)}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {q.type === 'true_false' && (
                    <div className="space-y-3 mb-4">
                      {(q as TrueFalseQuestion).statements.map((stmt, i) => {
                        const studentAns = answer?.[i];
                        const isCorrectStmt = studentAns === stmt.isTrue;
                        return (
                          <div key={i} className={`p-4 rounded-xl border-2 ${isCorrectStmt ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-rose-50'}`}>
                            <div className="flex justify-between items-start mb-2">
                              <div className="text-gray-800 font-medium">{renderMath(stmt.text)}</div>
                              <div className="flex gap-2 shrink-0 ml-4">
                                <span className={`px-3 py-1 rounded-md text-sm font-bold ${studentAns === true ? (stmt.isTrue ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white') : 'bg-gray-200 text-gray-500'}`}>Đúng</span>
                                <span className={`px-3 py-1 rounded-md text-sm font-bold ${studentAns === false ? (!stmt.isTrue ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white') : 'bg-gray-200 text-gray-500'}`}>Sai</span>
                              </div>
                            </div>
                            <div className="text-sm text-gray-600 mt-2 p-3 bg-white rounded-lg border border-gray-100">
                              <span className="font-semibold text-indigo-600">Giải thích: </span>
                              {renderMath(stmt.explanation)}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {q.type === 'short_answer' && (
                    <div className="mb-4 space-y-3">
                      <div className="p-4 rounded-xl border-2 border-gray-200 bg-white">
                        <span className="text-gray-500 text-sm font-medium mr-2">Câu trả lời của bạn:</span>
                        <span className={`font-bold text-lg ${correct ? 'text-emerald-600' : 'text-rose-600'}`}>{answer || '(Trống)'}</span>
                      </div>
                      {!correct && (
                        <div className="p-4 rounded-xl border-2 border-emerald-200 bg-emerald-50">
                          <span className="text-emerald-700 text-sm font-medium mr-2">Đáp án đúng:</span>
                          <span className="font-bold text-lg text-emerald-800">{(q as ShortAnswerQuestion).correctAnswer}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {q.type !== 'true_false' && (
                    <div className="mt-4 p-5 bg-indigo-50 rounded-xl border border-indigo-100">
                      <h4 className="font-semibold text-indigo-800 mb-2 flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Giải thích chi tiết
                      </h4>
                      <p className="text-indigo-900 leading-relaxed">
                        {renderMath((q as MultipleChoiceQuestion | ShortAnswerQuestion).explanation)}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
