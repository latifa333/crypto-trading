<template>
  <div class="bg-white/40 backdrop-blur-2xl rounded-[35px] border border-white/60 p-6 shadow-xl shadow-slate-200/40 font-sans">
    <div class="flex items-center justify-between mb-6">
      <h3 class="text-[#1a1d1f] font-bold text-lg tracking-tight">Your Portfolio</h3>
      <div class="w-8 h-8 bg-white/80 rounded-xl flex items-center justify-center shadow-sm border border-white">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.5">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      </div>
    </div>
    
    <div class="mb-8">
      <p class="text-[#94a3b8] text-[11px] font-bold uppercase tracking-widest mb-1">Total Value</p>
      <div class="flex items-baseline gap-2">
        <p class="text-[32px] font-black text-[#1a1d1f] leading-none tracking-tighter">
          ${{ totalPortfolio.toLocaleString() }}
        </p>
        <span class="text-[#10B981] text-xs font-bold bg-[#ECFDF5] px-2 py-0.5 rounded-lg">▲ 2.4%</span>
      </div>
    </div>
    
    <div class="space-y-5">
      <div class="flex justify-between items-center group cursor-pointer">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-sm border border-slate-100 transition-transform group-hover:scale-110">
            <span class="text-[#F7931A] text-lg font-black">₿</span>
          </div>
          <div>
            <p class="text-[#1a1d1f] text-sm font-bold">Bitcoin</p>
            <p class="text-[#94a3b8] text-[10px] font-bold uppercase">BTC</p>
          </div>
        </div>
        <div class="text-right">
          <p class="text-[#1a1d1f] text-sm font-black">{{ balance.BTC.toFixed(4) }}</p>
          <p class="text-[#94a3b8] text-[10px] font-bold">${{ (balance.BTC * btcPrice).toLocaleString() }}</p>
        </div>
      </div>
      
      <div class="flex justify-between items-center group cursor-pointer">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-sm border border-slate-100 transition-transform group-hover:scale-110">
            <span class="text-[#627EEA] text-lg font-black">Ξ</span>
          </div>
          <div>
            <p class="text-[#1a1d1f] text-sm font-bold">Ethereum</p>
            <p class="text-[#94a3b8] text-[10px] font-bold uppercase">ETH</p>
          </div>
        </div>
        <div class="text-right">
          <p class="text-[#1a1d1f] text-sm font-black">{{ balance.ETH.toFixed(3) }}</p>
          <p class="text-[#94a3b8] text-[10px] font-bold">${{ (balance.ETH * 3400).toLocaleString() }}</p>
        </div>
      </div>
      
      <div class="flex justify-between items-center group cursor-pointer">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-sm border border-slate-100 transition-transform group-hover:scale-110">
            <span class="text-[#26A17B] text-lg font-black">$</span>
          </div>
          <div>
            <p class="text-[#1a1d1f] text-sm font-bold">Tether</p>
            <p class="text-[#94a3b8] text-[10px] font-bold uppercase">USDT</p>
          </div>
        </div>
        <div class="text-right">
          <p class="text-[#1a1d1f] text-sm font-black">{{ balance.USDT.toLocaleString() }}</p>
          <p class="text-[#94a3b8] text-[10px] font-bold">STABLE</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const balance = computed(() => store.state.balance);
const btcPrice = computed(() => store.state.currentPrice);
const totalPortfolio = computed(() => store.getters.totalPortfolio);
</script>