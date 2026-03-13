import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Smile, Zap, Target } from 'lucide-react';

export default function CheckIn() {
  const [step, setStep] = useState(1);
  const [hunger, setHunger] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [compliance, setCompliance] = useState(80);
  const [note, setNote] = useState('');

  const handleComplete = () => {
    setStep(2);
  };

  if (step === 2) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-zinc-900 p-8 rounded-3xl shadow-sm max-w-sm w-full border border-zinc-800"
        >
          <div className="w-20 h-20 bg-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-pink-500" />
          </div>
          <h2 className="text-2xl font-serif font-medium text-white mb-2">Tuyệt vời!</h2>
          <p className="text-zinc-400 mb-8">
            Bạn đã hoàn thành check-in hôm nay. Aura đã ghi nhận và sẽ điều chỉnh plan ngày mai cho phù hợp nhé.
          </p>
          <button 
            onClick={() => setStep(1)}
            className="w-full bg-pink-600 text-white py-4 rounded-2xl font-medium hover:bg-pink-700 transition-colors shadow-[0_0_15px_rgba(255,0,127,0.4)]"
          >
            Quay lại
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 pb-24">
      <div className="bg-zinc-900 p-6 rounded-b-3xl shadow-sm mb-6">
        <h1 className="text-2xl font-serif font-medium text-white flex items-center gap-2">
          <Target className="w-6 h-6 text-pink-500" />
          Check-in cuối ngày
        </h1>
        <p className="text-zinc-400 text-sm mt-2">Dành 30s để Aura hiểu bạn hơn nhé.</p>
      </div>

      <div className="p-6 space-y-8">
        {/* Hunger */}
        <div className="bg-zinc-900 p-6 rounded-2xl shadow-sm border border-zinc-800">
          <div className="flex items-center gap-2 mb-4">
            <Smile className="w-5 h-5 text-orange-500" />
            <h3 className="font-medium text-white">Mức độ no/đói hôm nay?</h3>
          </div>
          <input 
            type="range" min="1" max="5" value={hunger} 
            onChange={e => setHunger(Number(e.target.value))}
            className="w-full accent-orange-500 mb-2" 
          />
          <div className="flex justify-between text-xs text-zinc-500 font-medium">
            <span>Rất đói</span>
            <span>Vừa vặn</span>
            <span>Quá no</span>
          </div>
        </div>

        {/* Energy */}
        <div className="bg-zinc-900 p-6 rounded-2xl shadow-sm border border-zinc-800">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-blue-500" />
            <h3 className="font-medium text-white">Năng lượng của bạn?</h3>
          </div>
          <input 
            type="range" min="1" max="5" value={energy} 
            onChange={e => setEnergy(Number(e.target.value))}
            className="w-full accent-blue-500 mb-2" 
          />
          <div className="flex justify-between text-xs text-zinc-500 font-medium">
            <span>Mệt mỏi</span>
            <span>Bình thường</span>
            <span>Tràn trề</span>
          </div>
        </div>

        {/* Compliance */}
        <div className="bg-zinc-900 p-6 rounded-2xl shadow-sm border border-zinc-800">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-5 h-5 text-pink-500" />
            <h3 className="font-medium text-white">Mức độ bám sát Plan?</h3>
          </div>
          <div className="flex items-center gap-4">
            <input 
              type="range" min="0" max="100" step="10" value={compliance} 
              onChange={e => setCompliance(Number(e.target.value))}
              className="flex-1 accent-pink-500" 
            />
            <span className="text-xl font-medium text-pink-500 w-12 text-right">{compliance}%</span>
          </div>
        </div>

        {/* Note */}
        <div className="bg-zinc-900 p-6 rounded-2xl shadow-sm border border-zinc-800">
          <h3 className="font-medium text-white mb-3">Ghi chú thêm (nếu có)</h3>
          <textarea 
            rows={3}
            placeholder="VD: Hôm nay thèm ngọt quá..."
            value={note}
            onChange={e => setNote(e.target.value)}
            className="w-full p-4 rounded-xl border border-zinc-700 bg-zinc-950 text-sm text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>

        <button 
          onClick={handleComplete}
          className="w-full bg-pink-600 text-white py-4 rounded-2xl font-medium hover:bg-pink-700 transition-colors shadow-[0_0_15px_rgba(255,0,127,0.4)]"
        >
          Hoàn thành Check-in
        </button>
      </div>
    </div>
  );
}
