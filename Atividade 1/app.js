const express = require('express');
const app = express();
const PORT = 8081;

app.get("/adicao/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const result = parseFloat(numUm) + parseFloat(numDois);
        res.send(`${result}`)
    } catch (error) {
        console.error(`Erro ao realizar operação de adição:${error}`)
        res.send("Erro interno no servidor!")
    }
});

app.get("/subtracao/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const result = parseFloat(numUm) - parseFloat(numDois);
        res.send(`${result}`);
    } catch (error) {
        console.error(`Erro ao realizar operação de subtração: ${error}`)
        res.send("Erro interno no servidor!")
    }
});

app.get("/multiplicacao/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const result = parseFloat(numUm) * parseFloat(numDois);
        res.send(`${result}`);
    } catch (error) {
        console.error(`Erro ao realizar operação de multiplicação: ${error}`)
        res.send("Erro interno no servidor!")
    }

});

app.get("/divisao/:numUm/:numDois", (req, res) => {
    try {
        const { numUm, numDois } = req.params;
        const result = parseFloat(numUm) / parseFloat(numDois);
        res.send(`${result}`)
    } catch (error) {
        console.error(`Erro ao realizar operação de divisão: ${error}`)
        res.send("Erro insterno no servidor!")
    }
});

app.listen(PORT, () => {
    console.log(`O servidor rodando na porta ${PORT}`);
});

