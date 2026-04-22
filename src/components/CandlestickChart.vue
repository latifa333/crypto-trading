<template>
  <div class="bg-white/40 backdrop-blur-3xl rounded-[40px] border border-white/60 p-10 shadow-xl shadow-slate-200/50 font-sans">
    <div class="flex items-center justify-between mb-8">
      <div class="flex items-center gap-4">
        <div class="bg-[#F7931A] w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg shadow-orange-200">
          <span class="font-bold text-2xl">₿</span>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h2 class="text-[#64748b] text-sm font-bold uppercase tracking-widest">BTC/USDT</h2>
            <span class="bg-[#ECFDF5] text-[#10B981] px-2 py-0.5 rounded-lg text-[10px] font-black">
              ▲ 8.74%
            </span>
          </div>
          <p class="text-[56px] font-bold text-[#1a1d1f] leading-none tracking-tighter mt-1">
            {{ currentPrice.toLocaleString() }}
          </p>
        </div>
      </div>
      
      <div class="flex bg-[#E2E8F0]/50 p-1 rounded-2xl gap-1">
        <button 
          v-for="period in periods" 
          :key="period.value"
          @click="setPeriod(period.value)"
          :class="[
            'px-5 py-2 text-xs font-bold rounded-xl transition-all duration-300',
            selectedPeriod === period.value 
              ? 'bg-black text-white shadow-lg' 
              : 'text-[#94a3b8] hover:text-[#64748b] hover:bg-white/50'
          ]"
        >
          {{ period.label }}
        </button>
      </div>
    </div>
    
    <div ref="chartContainer" class="h-[450px] w-full"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { createChart, CandlestickSeries } from 'lightweight-charts';
import { useStore } from 'vuex';

const store = useStore();
const chartContainer = ref(null);
let chart = null;
let candlestickSeries = null;
let interval = null;

const currentPrice = computed(() => store.state.currentPrice);
const priceChange24h = computed(() => store.state.priceChange24h);

const periods = [
  { label: '5m', value: '5m' },
  { label: '1h', value: '1h' },
  { label: '8h', value: '8h' },
  { label: '1D', value: '1d' },
  { label: '1W', value: '1w' },
];

const selectedPeriod = ref('8h');

const generateCandlestickData = () => {
  const data = [];
  let price = currentPrice.value || 97417;
  const now = new Date();
  
  for (let i = 100; i >= 0; i--) {
    const date = new Date(now);
    date.setMinutes(date.getMinutes() - i * 30);
    
    const open = price;
    const close = price + (Math.random() - 0.5) * 500;
    const high = Math.max(open, close) + Math.random() * 200;
    const low = Math.min(open, close) - Math.random() * 200;
    
    data.push({
      time: Math.floor(date.getTime() / 1000),
      open: open,
      high: high,
      low: low,
      close: close,
    });
    
    price = close;
  }
  return data;
};

const initChart = () => {
  if (!chartContainer.value) return;
  
  chart = createChart(chartContainer.value, {
    layout: {
      background: { color: 'transparent' },
      textColor: '#94a3b8',
      fontSize: 11,
      fontFamily: 'Inter, sans-serif',
    },
    grid: {
      vertLines: { visible: false },
      horzLines: { color: 'rgba(226, 232, 240, 0.5)', style: 2 },
    },
    rightPriceScale: {
      borderVisible: false,
    },
    timeScale: {
      borderVisible: false,
      timeVisible: true,
    },
    handleScroll: false,
    handleScale: false,
  });
  
candlestickSeries = chart.addSeries(CandlestickSeries, {
  upColor: '#4ADE80',
  downColor: '#FACC15',
  borderVisible: false,
  wickUpColor: '#4ADE80',
  wickDownColor: '#FACC15',
  priceLineWidth: 3,
  priceFormat: {
    type: 'price',
    precision: 2,
    minMove: 0.01,
  },
});
  const data = generateCandlestickData();
  candlestickSeries.setData(data);
  chart.timeScale().fitContent();
  
  window.addEventListener('resize', handleResize);
};

const handleResize = () => {
  if (chart && chartContainer.value) {
    chart.applyOptions({ width: chartContainer.value.clientWidth });
  }
};

const updateChart = () => {
  if (candlestickSeries) {
    const lastCandle = generateCandlestickData().pop();
    if (lastCandle) {
      candlestickSeries.update(lastCandle);
    }
  }
};

const setPeriod = (period) => {
  selectedPeriod.value = period;
  if (candlestickSeries) {
    const newData = generateCandlestickData();
    candlestickSeries.setData(newData);
    chart.timeScale().fitContent();
  }
};

onMounted(() => {
  setTimeout(() => {
    initChart();
  }, 100);
  
  interval = setInterval(() => {
    updateChart();
  }, 10000);
});

onUnmounted(() => {
  if (interval) clearInterval(interval);
  if (chart) {
    window.removeEventListener('resize', handleResize);
    chart.remove();
  }
});
</script>