document.addEventListener("DOMContentLoaded", () => {
    const amountInput = document.getElementById("amount");
    const fromSelect = document.getElementById("from");
    const toSelect = document.getElementById("to");
    const resultInput = document.getElementById("result");
    const status = document.getElementById("status");
    const swapBtn = document.getElementById("swap");

    const currencies = ["USD", "EUR", "UZS", "RUB", "GBP", "JPY", "CNY"];

    currencies.forEach(cur => {
        fromSelect.innerHTML += `<option value="${cur}">${cur}</option>`;
        toSelect.innerHTML += `<option value="${cur}">${cur}</option>`;
    });

    fromSelect.value = "USD";
    toSelect.value = "UZS";

    amountInput.addEventListener("input", convert);
    fromSelect.addEventListener("change", convert);
    toSelect.addEventListener("change", convert);

    swapBtn.addEventListener("click", () => {
        [fromSelect.value, toSelect.value] = [toSelect.value, fromSelect.value];
        convert();
    });

    async function convert() {
        const amount = amountInput.value;
        if (!amount) return;

        status.textContent = "⏳ Hisoblanmoqda...";
        resultInput.value = "";

        try {
            const res = await fetch(
                `https://open.er-api.com/v6/latest/${fromSelect.value}`
            );
            const data = await res.json();

            if (data.result !== "success") {
                throw new Error("API error");
            }

            const rate = data.rates[toSelect.value];
            resultInput.value = (amount * rate).toFixed(2);
            status.textContent = `1 ${fromSelect.value} = ${rate.toFixed(4)} ${toSelect.value}`;

        } catch (err) {
            status.textContent = "❌ Xatolik yuz berdi";
            console.error(err);
        }
    }

    convert();
});
