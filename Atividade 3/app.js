const express = require("express");
const app = express();
const PORT = 8081;

app.get('/operacao/:tipo,', (req, res) => {
    try {
        const { tipo} = req.params;
        const {numUm, numDois } = req.query;

        if (!tipo || !numUm || !numDois) {
            return res.status(400).send("Dados obrigatorios não preeenchidos")
        }

        const primeiroNumero = parseFloat(numUm);
        const segundoNumero = parseFloat(numDois);

        if (numUm == undefined || isNaN(numUm) || isNaN(numDois) || numDois == undefined)
            return res.status(400).send('Os números são inválidos')
    
        let result = 0;

        switch (tipo) {
            case "adicao":
                result = primeiroNumero + segundoNumero;
                break;

            case "subtracao":
                result = primeiroNumero - segundoNumero;
                break;

            case "multiplicacao":
                result = primeiroNumero * segundoNumero;
                break;
            case "divisao":
                result = primeiroNumero / segundoNumero;
            default:
                return res.status(400).send(`Operação inválida!`);
        }

        res.status(200).send(`O resultado é igual: ${resultado}`);

    } catch (error) {
        console.error(`Erro ao realizar operação:${error}`)
        res.send("Erro interno no servidor!")
    }

});
app.listen(PORT, () => {
    console.log(`O servidor rodando na porta ${PORT}`);
});

