import { createStore } from 'vuex';

function generateId() {
  return Date.now().toString() + Math.random().toString(36).substring(2, 6);
}

export default createStore({
  state: {
    selectedSymbol: 'BTC',
    currentPrice: 65432.10,
    priceChange24h: 2.45,
    high24h: 66200,
    low24h: 64800,
    volume24h: 28.5,
    marketCap: 1280000000000,
    chartData: [],
    balance: {
      USDT: 12500,
      BTC: 0.085,
      ETH: 2.4,
    },
    trades: [],
    isLoading: false,
  },

  getters: {
    formattedPrice: (state) => {
      return `$${state.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    },
    priceColor: (state) => {
      return state.priceChange24h >= 0 ? 'text-emerald-500' : 'text-red-500';
    },
    priceIcon: (state) => {
      return state.priceChange24h >= 0 ? '▲' : '▼';
    },
    totalPortfolio: (state) => {
      const btcValue = state.balance.BTC * state.currentPrice;
      const ethValue = state.balance.ETH * 3400;
      return state.balance.USDT + btcValue + ethValue;
    },
  },

  mutations: {
    SET_CHART_DATA(state, data) {
      state.chartData = data;
    },
    UPDATE_PRICE(state, price) {
      state.currentPrice = price;
    },
    ADD_TRADE(state, trade) {
      state.trades.unshift(trade);
      if (state.trades.length > 10) state.trades.pop();
      localStorage.setItem('crypto-trades', JSON.stringify(state.trades));
    },
    UPDATE_BALANCE(state, { asset, amount, usdtChange }) {
      state.balance[asset] += amount;
      state.balance.USDT += usdtChange;
      localStorage.setItem('crypto-balance', JSON.stringify(state.balance));
    },
    LOAD_FROM_STORAGE(state) {
      const savedBalance = localStorage.getItem('crypto-balance');
      if (savedBalance) {
        state.balance = JSON.parse(savedBalance);
      }
      const savedTrades = localStorage.getItem('crypto-trades');
      if (savedTrades) {
        state.trades = JSON.parse(savedTrades);
      }
    },
  },

  actions: {
    generateChartData({ commit }) {
      const data = [];
      let price = 65000;
      for (let i = 0; i < 100; i++) {
        const change = (Math.random() - 0.5) * 300;
        price += change;
        data.push({
          time: i,
          open: price,
          high: price + Math.random() * 200,
          low: price - Math.random() * 200,
          close: price + (Math.random() - 0.5) * 100,
        });
      }
      commit('SET_CHART_DATA', data);
    },

    startPriceSimulation({ commit, state }) {
      setInterval(() => {
        const change = (Math.random() - 0.5) * 150;
        let newPrice = state.currentPrice + change;
        newPrice = Math.max(30000, Math.min(100000, newPrice));
        commit('UPDATE_PRICE', newPrice);
      }, 3000);
    },

    executeTrade({ commit, state }, { side, amount }) {
      const total = state.currentPrice * amount;
      
      if (side === 'buy') {
        if (state.balance.USDT < total) {
          alert('Insufficient USDT balance');
          return false;
        }
        commit('UPDATE_BALANCE', { asset: state.selectedSymbol, amount, usdtChange: -total });
      } else {
        if (state.balance[state.selectedSymbol] < amount) {
          alert(`Insufficient ${state.selectedSymbol} balance`);
          return false;
        }
        commit('UPDATE_BALANCE', { asset: state.selectedSymbol, amount: -amount, usdtChange: total });
      }
      
      const trade = {
        id: generateId(),
        symbol: state.selectedSymbol,
        side,
        price: state.currentPrice,
        amount,
        total,
        timestamp: Date.now(),
      };
      
      commit('ADD_TRADE', trade);
      return true;
    },
  },
});