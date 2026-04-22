<template>
  <div class="bg-white/40 backdrop-blur-2xl rounded-[35px] border border-white/60 p-6 shadow-xl shadow-slate-200/40 font-sans">
    <div class="flex items-center justify-between mb-6">
      <h3 class="text-[#1a1d1f] font-bold text-lg tracking-tight">Recent Trades</h3>
      <div class="w-8 h-8 bg-white/80 rounded-xl flex items-center justify-center shadow-sm border border-white">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.5">
          <path d="M3 6h18M3 12h18M3 18h18" />
          <path d="M8 6v12M16 6v12" />
        </svg>
      </div>
    </div>
    
    <div v-if="trades.length === 0" class="text-center py-12 bg-white/20 rounded-3xl border border-dashed border-slate-200">
      <p class="text-[#1a1d1f] font-bold text-sm">No trades yet</p>
      <p class="text-[#94a3b8] text-xs mt-1 font-medium">Buy or sell to see your history</p>
    </div>
    
    <div v-else class="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
      <div v-for="trade in trades" :key="trade.id" class="flex justify-between items-center p-3 hover:bg-white/50 rounded-2xl transition-colors group">
        <div class="flex items-center gap-3">
          <div :class="['w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs shadow-sm transition-transform group-hover:scale-105', trade.side === 'buy' ? 'bg-[#ECFDF5] text-[#10B981]' : 'bg-[#FFFBEB] text-[#FACC15]']">
            {{ trade.side === 'buy' ? 'B' : 'S' }}
          </div>
          <div>
            <p class="text-[#1a1d1f] text-sm font-black">{{ trade.symbol }}</p>
            <p class="text-[#94a3b8] text-[10px] font-bold uppercase">{{ formatTime(trade.timestamp) }}</p>
          </div>
        </div>
        <div class="text-right">
          <p class="text-[#1a1d1f] text-sm font-black">{{ trade.amount }}</p>
          <p class="text-[#94a3b8] text-[10px] font-bold">${{ trade.price.toLocaleString(undefined, { minimumFractionDigits: 2 }) }}</p>
        </div>
      </div>
    </div>
  </div>
</template>



<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 10px;
}
</style>
<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const trades = computed(() => store.state.trades);

const formatTime = (timestamp) => {
  return new Date(timestamp).toLocaleTimeString();
};
</script>