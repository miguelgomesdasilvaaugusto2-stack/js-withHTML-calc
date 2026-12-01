const adicao = () => {
    const firstNumber = document.getElementById('firstNumber').value;
    const secondNumber = document.getElementById('secondNumber').value;

    const result = Number(firstNumber) + Number(secondNumber);

    document.getElementById('result').innerHTML = `O resultado é: ${result}`;
    console.log(result);
}


const subtracao = () => {
    const firstNumber = document.getElementById('firstNumber').value;
    const secondNumber = document.getElementById('secondNumber').value;

    const result = Number(firstNumber) - Number(secondNumber);

    document.getElementById('result').innerHTML = `O resultado é: ${result}`;
    console.log(result);
}


const multiplicacao = () => {
    const firstNumber = document.getElementById('firstNumber').value;
    const secondNumber = document.getElementById('secondNumber').value;

    const result = Number(firstNumber) * Number(secondNumber);

    document.getElementById('result').innerHTML = `O resultado é: ${result}`;
    console.log(result);
}


const divisao = () => {
    const firstNumber = document.getElementById('firstNumber').value;
    const secondNumber = document.getElementById('secondNumber').value;

    if (firstNumber !== 0 && secondNumber !== 0) {
        const result = Number(firstNumber) / Number(secondNumber);

        document.getElementById('result').innerHTML = `O resultado é: ${result}`;
        console.log(result);
    } else {
        document.getElementById('result').innerHTML = 'Não se calcula quando é igual a 0.';
        console.log('Não se calcula quando é igual a 0.')
    }

}

const modulo = () => {
    const firstNumber = document.getElementById('firstNumber').value;
    const secondNumber = document.getElementById('secondNumber').value;

    const result = Number(firstNumber) % Number(secondNumber);

    document.getElementById('result').innerHTML = `O resultado é: ${result}`;
    console.log(result);
}