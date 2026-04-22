<template>
  <nav class="sticky top-0 z-50 bg-transparent py-4 px-8">
    <div class="max-w-[1440px] mx-auto flex items-center justify-between">
      
      <div class="flex items-center gap-10">
        <div class="flex items-center gap-2 cursor-pointer">
          <div class="w-8 h-8 flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L20.6603 7V17L12 22L3.33975 17V7L12 2Z" stroke="#f97316" stroke-width="2.5" stroke-linejoin="round"/>
              <path d="M12 8V16M8 12H16" stroke="#f97316" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
          </div>
          <span class="text-[#1a1d1f] font-bold text-xl tracking-tight">Nexus<span class="text-[#f97316]">Hub</span></span>
        </div>
        
        <div class="hidden md:flex items-center gap-1">
          <a href="#" class="px-5 py-2 bg-white text-[#1a1d1f] rounded-full text-sm font-bold shadow-sm border border-white flex items-center gap-2">
            <span class="text-[#f97316] text-[10px]">🔥</span> Trade
          </a>
          <a href="#" class="px-5 py-2 text-[#6f767e] hover:text-[#1a1d1f] text-sm font-bold transition">Vault</a>
          <a href="#" class="px-5 py-2 text-[#6f767e] hover:text-[#1a1d1f] text-sm font-bold transition">Compete</a>
          <a href="#" class="px-5 py-2 text-[#6f767e] hover:text-[#1a1d1f] text-sm font-bold transition">Activity</a>
          <a href="#" class="px-5 py-2 text-[#6f767e] hover:text-[#1a1d1f] text-sm font-bold transition">Referrals</a>
        </div>
      </div>
      
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-3 bg-white/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/80 shadow-sm">
          <div class="w-5 h-5 rounded-md bg-[#f1f5f9] flex items-center justify-center border border-[#e2e8f0]">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="3">
              <path d="M20 7h-9m3 4h-3m6 4h-9m3 4h-3" />
            </svg>
          </div>
          <span class="text-[#1a1d1f] text-sm font-bold">0xBwqw...1248</span>
        </div>

        <div class="flex items-center gap-1 bg-white/60 backdrop-blur-md px-3 py-2 rounded-2xl border border-white/80 shadow-sm cursor-pointer">
          <span class="text-[#f97316] text-sm font-bold">₿</span>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="3">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>

        <div class="w-10 h-10 rounded-2xl bg-white/60 backdrop-blur-md border border-white/80 flex items-center justify-center cursor-pointer shadow-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>
      </div>

    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const totalPortfolio = computed(() => store.getters.totalPortfolio);
</script>