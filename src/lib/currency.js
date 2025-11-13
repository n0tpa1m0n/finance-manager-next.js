const CURRENCY_API = "https://api.exchangerate-api.com/v4/latest/RUB";

let exchangeRates = {
  RUB: 1,
  USD: 0.011,
  EUR: 0.01,
  BYN: 0.037,
};

export const fetchExchangeRates = async () => {
  try {
    const response = await fetch(CURRENCY_API);
    const data = await response.json();
    exchangeRates = data.rates;
  } catch (error) {
    console.error("Ошибка загрузки курсов:", error);
  }
};

export const convertCurrency = (amount, from, to) => {
  if (from === to) return amount;
  return (amount * exchangeRates[to]).toFixed(2);
};

export const getCurrencySymbol = (currency) => {
  return {
    RUB: "₽",
    USD: "$",
    EUR: "€",
    BYN: "Br",
  }[currency];
};
