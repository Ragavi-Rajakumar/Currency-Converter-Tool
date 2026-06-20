const apiKey = "a14e0d2f0a1bcb8715b6f877";

async function convertCurrency() {

    let amount = document.getElementById("amount").value;

    let from = document.getElementById("from").value;

    let to = document.getElementById("to").value;

    let result = document.getElementById("result");

    if (amount === "" || amount <= 0) {

        result.innerHTML = "⚠️ Please enter a valid amount";

        return;
    }

    let url = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${from}`;

    try {

        let response = await fetch(url);

        let data = await response.json();

        if (data.result === "success") {

            let rate = data.conversion_rates[to];

            let converted = (amount * rate).toFixed(2);


            result.innerHTML = `

            💱 ${amount} ${from}
            <br><br>
            =
            <br><br>
            <b>${converted} ${to}</b>

            `;

        }

        else {

            result.innerHTML =

            "❌ Conversion failed";

        }

    }

    catch (error) {

        result.innerHTML =

        "⚠️ Check your internet connection";

    }

}