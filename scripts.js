const convertButton = document.querySelector('.convert-button')
const currencySelect = document.querySelector('.currency-select')

function convertValues() {
    const inputCurrencyValue = document.querySelector('.input-currency').value
    const dolarToday = 5.2
    const euroToday = 6.2
    const libraToday = 7.2


    const valueCurrencyToConverter = document.querySelector('.valorMoedaConverter')
    const valueCurrencyToConvertido = document.querySelector('.valorMoeda')


    if (currencySelect.value == 'dolar') {

        valueCurrencyToConvertido.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'

        }).format(inputCurrencyValue / dolarToday)
    }

    if (currencySelect.value == 'euro') {

        valueCurrencyToConvertido.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'

        }).format(inputCurrencyValue / euroToday)

    }


    if (currencySelect.value == 'libra') {

        valueCurrencyToConvertido.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(inputCurrencyValue / libraToday)
    }



    valueCurrencyToConverter.innerHTML = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(inputCurrencyValue)

}





function changeCurrency() {
    const currencyNome = document.getElementById('nomeDolar')
    const currencyImage = document.querySelector('.currency-img')


    if (currencySelect.value == 'dolar') {

        currencyNome.innerHTML = 'Dolar Americano'
        currencyImage.src = './assets/usa.png'

    }

    if (currencySelect.value == 'euro') {

        currencyNome.innerHTML = 'Euro'
        currencyImage.src = './assets/euro.png'
    }

    if (currencySelect.value == 'libra') {

        currencyNome.innerHTML = 'Libra'
        currencyImage.src = './assets/libra.png'
    }

    convertValues()

}


currencySelect.addEventListener('change', changeCurrency)
convertButton.addEventListener('click', convertValues)