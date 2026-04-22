<template>
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
    <div class="bg-white/40 backdrop-blur-2xl rounded-[35px] border border-white/60 p-6 shadow-xl shadow-slate-200/30 flex flex-col justify-between">
      <div class="flex items-center gap-3 mb-4">
        <div class="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-[#94a3b8] text-[10px] font-black uppercase tracking-widest">ETH/USD</span>
          <span class="text-[#10B981] text-[10px] font-bold bg-[#ECFDF5] px-1.5 py-0.5 rounded-lg">▲ 1.39%</span>
        </div>
      </div>
      <div>
        <p class="text-[#1a1d1f] text-2xl font-black tracking-tight">$3,865.12</p>
        <div class="mt-2 h-8 w-full opacity-50">
          <svg viewBox="0 0 100 20" class="w-full h-full">
            <path d="M0 15 Q 25 5, 50 15 T 100 10" fill="none" stroke="#10B981" stroke-width="2" />
          </svg>
        </div>
      </div>
    </div>
    
    <div class="bg-white/40 backdrop-blur-2xl rounded-[35px] border border-white/60 p-6 shadow-xl shadow-slate-200/30 flex flex-col justify-between">
      <div class="flex items-center gap-3 mb-4">
        <div class="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center">
          <span class="text-white text-xs font-bold">S</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-[#94a3b8] text-[10px] font-black uppercase tracking-widest">SOL/USD</span>
          <span class="text-[#10B981] text-[10px] font-bold bg-[#ECFDF5] px-1.5 py-0.5 rounded-lg">▲ 2.81%</span>
        </div>
      </div>
      <div>
        <p class="text-[#1a1d1f] text-2xl font-black tracking-tight">$229.56</p>
        <div class="mt-2 h-8 w-full opacity-50">
          <svg viewBox="0 0 100 20" class="w-full h-full">
            <path d="M0 18 Q 20 2, 40 12 T 80 5 T 100 15" fill="none" stroke="#10B981" stroke-width="2" />
          </svg>
        </div>
      </div>
    </div>
    
    <div class="bg-white/40 backdrop-blur-2xl rounded-[35px] border border-white/60 p-6 shadow-xl shadow-slate-200/30 flex flex-col justify-between">
      <div class="flex items-center gap-3 mb-4">
        <div class="w-8 h-8 rounded-xl bg-purple-500 flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
            <path d="M7 7h10v10H7z" />
          </svg>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-[#94a3b8] text-[10px] font-black uppercase tracking-widest">MATIC/USD</span>
          <span class="text-[#EF4444] text-[10px] font-bold bg-red-50 px-1.5 py-0.5 rounded-lg">▼ 7.12%</span>
        </div>
      </div>
      <div>
        <p class="text-[#1a1d1f] text-2xl font-black tracking-tight">$0.72</p>
        <div class="mt-2 h-8 w-full opacity-50">
          <svg viewBox="0 0 100 20" class="w-full h-full">
            <path d="M0 5 Q 30 20, 60 5 T 100 15" fill="none" stroke="#EF4444" stroke-width="2" />
          </svg>
        </div>
      </div>
    </div>
    
    <div class="bg-white/40 backdrop-blur-2xl rounded-[35px] border border-white/60 p-6 shadow-xl shadow-slate-200/30 flex flex-col justify-between">
      <div class="flex items-center gap-3 mb-4">
        <div class="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center">
          <span class="text-white text-[10px] font-bold">T</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-[#94a3b8] text-[10px] font-black uppercase tracking-widest">TUSD/USD</span>
          <span class="text-[#10B981] text-[10px] font-bold bg-[#ECFDF5] px-1.5 py-0.5 rounded-lg">▲ 0.72%</span>
        </div>
      </div>
      <div>
        <p class="text-[#1a1d1f] text-2xl font-black tracking-tight">$1.02</p>
        <div class="mt-2 h-8 w-full opacity-50">
          <svg viewBox="0 0 100 20" class="w-full h-full">
            <path d="M0 10 H 100" fill="none" stroke="#10B981" stroke-width="2" />
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>