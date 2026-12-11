const exchange = (sumUAH, currencyValues, exchangeCurrency) => {
    const currency = currencyValues.find(item => item.currency === exchangeCurrency);
    return sumUAH / currency.value;
};

console.log(exchange(10000, [
    {currency: 'USD', value: 40},
    {currency: 'EUR', value: 42}
], 'USD')); // 250
