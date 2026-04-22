<template>
  <div class="bg-white/40 backdrop-blur-2xl rounded-[35px] border border-white/60 p-6 shadow-xl shadow-slate-200/40 font-sans">
    <div class="flex bg-[#f1f5f9] p-1.5 rounded-[22px] mb-8">
      <button
        @click="activeTab = 'buy'"
        :class="[
          'flex-1 py-3 rounded-2xl font-black text-sm transition-all duration-300',
          activeTab === 'buy' ? 'bg-black text-white shadow-lg' : 'text-[#94a3b8] hover:text-[#64748b]'
        ]"
      >
        BUY
      </button>
      <button
        @click="activeTab = 'sell'"
        :class="[
          'flex-1 py-3 rounded-2xl font-black text-sm transition-all duration-300',
          activeTab === 'sell' ? 'bg-black text-white shadow-lg' : 'text-[#94a3b8] hover:text-[#64748b]'
        ]"
      >
        SELL
      </button>
    </div>
    
    <div class="space-y-7">
      <div>
        <div class="flex justify-between items-center mb-3">
          <label class="text-[#1a1d1f] text-[11px] font-black uppercase tracking-widest">Amount</label>
          <span class="text-[#64748b] text-[11px] font-bold">BTC ▾</span>
        </div>
        <div class="relative">
          <input
            v-model.number="amount"
            type="number"
            class="w-full px-0 py-2 bg-transparent border-b-2 border-slate-100 text-[#1a1d1f] text-4xl font-black focus:border-black focus:outline-none transition-colors placeholder:text-slate-200"
            placeholder="0.000"
          />
        </div>
        <div class="flex gap-2 mt-4">
          <button 
            v-for="percent in [25, 50, 75, 100]" 
            :key="percent"
            @click="setPercentage(percent)" 
            class="flex-1 py-2 text-[10px] font-black border border-slate-100 rounded-xl text-[#64748b] hover:bg-white hover:border-slate-200 hover:text-black transition-all"
          >
            {{ percent }}%
          </button>
        </div>
      </div>
      
      <div>
        <div class="flex justify-between items-center mb-3">
          <label class="text-[#1a1d1f] text-[11px] font-black uppercase tracking-widest">Execution Price</label>
          <span class="text-[#10B981] text-[10px] font-bold">Market</span>
        </div>
        <div class="text-2xl font-black text-[#1a1d1f] opacity-40">
          ${{ currentPrice.toLocaleString() }}
        </div>
      </div>
      
      <div class="pt-6 border-t border-slate-100 space-y-3">
        <div class="flex justify-between items-center">
          <span class="text-[#94a3b8] text-[11px] font-bold">Total Notional</span>
          <span class="text-[#1a1d1f] font-black text-sm">${{ total.toLocaleString(undefined, { minimumFractionDigits: 2 }) }}</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-[#94a3b8] text-[11px] font-bold">Available Balance</span>
          <span class="text-[#1a1d1f] font-black text-sm">{{ balance.toLocaleString() }} {{ activeTab === 'buy' ? 'USDT' : 'BTC' }}</span>
        </div>
      </div>
      
      <button
        @click="executeTrade"
        :disabled="!amount || amount <= 0"
        class="w-full py-5 rounded-[24px] font-black text-sm text-white bg-[#1a1d1f] shadow-xl shadow-slate-200 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-20 disabled:scale-100"
      >
        Place {{ activeTab === 'buy' ? 'Buy' : 'Sell' }} Order
      </button>

      <div class="grid grid-cols-2 gap-y-2 pt-2">
        <div class="text-[10px] font-bold text-[#94a3b8]">Fee (0.02%)</div>
        <div class="text-[10px] font-bold text-[#1a1d1f] text-right">${{ (total * 0.0002).toFixed(2) }}</div>
        <div class="text-[10px] font-bold text-[#94a3b8]">Slippage</div>
        <div class="text-[10px] font-bold text-[#1a1d1f] text-right">0.05%</div>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const activeTab = ref('buy');
const amount = ref(0);

const currentPrice = computed(() => store.state.currentPrice);
const balance = computed(() => {
  if (activeTab.value === 'buy') {
    return store.state.balance.USDT.toFixed(2);
  }
  return store.state.balance.BTC.toFixed(6);
});

const total = computed(() => amount.value * currentPrice.value);

const setPercentage = (percent) => {
  const maxBalance = activeTab.value === 'buy' ? store.state.balance.USDT : store.state.balance.BTC * currentPrice.value;
  amount.value = (maxBalance * (percent / 100)) / currentPrice.value;
};

const executeTrade = () => {
  if (amount.value > 0) {
    const success = store.dispatch('executeTrade', {
      side: activeTab.value,
      amount: amount.value,
    });
    if (success) {
      amount.value = 0;
    }
  }
};
</script>