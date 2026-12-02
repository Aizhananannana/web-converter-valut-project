
const API_URL = "https://api.frankfurter.dev/v2";

const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const result = document.getElementById("result");
const rateText = document.getElementById("rateText");
const dateText = document.getElementById("dateText");
const errorMessage = document.getElementById("errorMessage");
const convertButton = document.getElementById("convertButton");
const swapButton = document.getElementById("swapButton");
const form = document.getElementById("converterForm");

let currencyNames = {};

async function loadCurrencies() {
    try {
        const response = await fetch(`${API_URL}/currencies`);

        if (!response.ok) {
            throw new Error("Не удалось загрузить валюты");
        }

        const currencies = await response.json();

        currencyNames = {};

        currencies
            .filter(currency => currency.type === "currency")
            .forEach(currency => {
                currencyNames[currency.iso_code] = currency.name;
            });

        const currencyCodes = Object.keys(currencyNames).sort();

        [fromCurrency, toCurrency].forEach(select => {
            select.innerHTML = "";

            currencyCodes.forEach(code => {
                const option = document.createElement("option");
                option.value = code;
                option.textContent = `${code} — ${currencyNames[code]}`;
                select.appendChild(option);
            });
        });

        fromCurrency.value = "USD";
        toCurrency.value = "EUR";

        await convertCurrency();

    } catch (error) {
        errorMessage.textContent =
            "Ошибка загрузки списка валют. Проверьте интернет.";
        result.textContent = "—";
    }
}

async function convertCurrency(event) {
    if (event) event.preventDefault();

    const amount = Number(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    errorMessage.textContent = "";

    if (!Number.isFinite(amount) || amount < 0) {
        errorMessage.textContent = "Введите корректную сумму.";
        return;
    }

    if (!from || !to) {
        errorMessage.textContent = "Выберите обе валюты.";
        return;
    }

    if (amount === 0) {
        result.textContent = "0.00";
        rateText.textContent = `1 ${from} = — ${to}`;
        dateText.textContent = "Введите сумму больше нуля для расчёта.";
        return;
    }

    convertButton.disabled = true;
    convertButton.textContent = "Загрузка курса...";

    try {
        let rate = 1;
        let date = new Date().toISOString().slice(0, 10);

        if (from !== to) {
            const response = await fetch(
                `${API_URL}/rate/${from}/${to}`
            );

            if (!response.ok) {
                throw new Error("Не удалось получить курс валют");
            }

            const data = await response.json();

            rate = data.rate;
            date = data.date;

            if (!Number.isFinite(rate)) {
                throw new Error("Некорректный курс валют");
            }
        }

        const convertedAmount = amount * rate;

        result.textContent = new Intl.NumberFormat("ru-RU", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(convertedAmount);

        rateText.textContent =
            `1 ${from} = ${rate.toFixed(4)} ${to}`;

        dateText.textContent = `Дата курса: ${date}`;

    } catch (error) {
        result.textContent = "—";
        rateText.textContent = "Курс недоступен";
        dateText.textContent = "Попробуйте ещё раз позже.";
        errorMessage.textContent =
            "Ошибка соединения с API. Проверьте интернет.";
    } finally {
        convertButton.disabled = false;
        convertButton.innerHTML =
            'Конвертировать <span>→</span>';
    }
}

swapButton.addEventListener("click", () => {
    const previousFrom = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = previousFrom;

    convertCurrency();
});

form.addEventListener("submit", convertCurrency);

loadCurrencies();
