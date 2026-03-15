import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface LoginProps {
  key?: React.Key;
  onStart: (student: { name: string; className: string }) => void;
}

export function Login({ onStart }: LoginProps) {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('7.1');
  const [results, setResults] = useState<any[]>([]);
  const [showStats, setShowStats] = useState(false);

  useEffect(() => {
    const savedResults = localStorage.getItem('quiz_results');
    if (savedResults) {
      setResults(JSON.parse(savedResults));
    }
    const savedStudent = localStorage.getItem('quiz_student');
    if (savedStudent) {
      const parsed = JSON.parse(savedStudent);
      setName(parsed.name);
      setClassName(parsed.className);
    }
  }, []);

  const classes = Array.from({ length: 10 }, (_, i) => `7.${i + 1}`);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onStart({ name: name.trim(), className });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 w-full max-w-md mx-auto text-center"
    >
      <div className="mb-8">
        <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Toán Học Vui Nhộn</h1>
        <p className="text-gray-500">Đăng nhập để bắt đầu thử thách</p>
      </div>

      {!showStats ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-left">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Họ và tên
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nhập tên của bạn"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
              required
            />
          </div>

          <div className="text-left">
            <label htmlFor="className" className="block text-sm font-medium text-gray-700 mb-2">
              Lớp
            </label>
            <select
              id="className"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none bg-white"
            >
              {classes.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-colors shadow-md hover:shadow-lg"
          >
            Bắt đầu ngay
          </button>
          
          {results.length > 0 && (
            <button
              type="button"
              onClick={() => setShowStats(true)}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl transition-colors"
            >
              Xem thống kê
            </button>
          )}
        </form>
      ) : (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Lịch sử làm bài</h3>
          <div className="max-h-60 overflow-y-auto space-y-3 text-left">
            {results.slice().reverse().map((res, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold text-gray-800">{res.student.name} ({res.student.className})</span>
                  <span className="font-bold text-indigo-600">{res.score}/{res.total}</span>
                </div>
                <div className="text-xs text-gray-500">
                  {new Date(res.date).toLocaleString('vi-VN')}
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => setShowStats(false)}
            className="w-full mt-4 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 rounded-xl transition-colors"
          >
            Quay lại
          </button>
        </div>
      )}
    </motion.div>
  );
}
