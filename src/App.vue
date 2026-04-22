<template>
  <div class="min-h-screen bg-gradient-to-br from-[#E0DDE9] via-[#F3E9E1] to-[#CED5F0]">
    <Navbar />
    
    <main class="max-w-7xl mx-auto px-6 py-8">
      <div class="flex flex-col lg:flex-row gap-6">
        <div class="flex-1 lg:w-2/3">
          <CandlestickChart />
          <div class="mt-5">
            <StatsCards />
          </div>
        </div>
        
        <div class="lg:w-1/3 space-y-5">
          <TradingPanel />
          <PortfolioCard />
          <RecentTrades />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useStore } from 'vuex';
import Navbar from './components/Navbar.vue';
import CandlestickChart from './components/CandlestickChart.vue';
import StatsCards from './components/StatsCards.vue';
import TradingPanel from './components/TradingPanel.vue';
import PortfolioCard from './components/PortfolioCard.vue';
import RecentTrades from './components/RecentTrades.vue';

const store = useStore();

onMounted(() => {
  store.commit('LOAD_FROM_STORAGE');
  store.dispatch('generateChartData');
  store.dispatch('startPriceSimulation');
});
</script>