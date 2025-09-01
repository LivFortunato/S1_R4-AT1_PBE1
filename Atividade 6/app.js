const express = require('express');
const app = express();
const PORT = 8081;

app.get('/imc', (req, res) => {
  try {
    const { peso, altura } = req.query;

    if (!peso || !altura) {
      return res.status(400).send('Peso e altura são obrigatórios.');
    }

    const pesoNum = parseFloat(peso);
    const alturaNum = parseFloat(altura);

    if (isNaN(pesoNum) || isNaN(alturaNum) || pesoNum <= 0 || alturaNum <= 0) {
      return res.status(400).send('Peso e altura devem ser números positivos válidos.');
    }

    const imc = pesoNum / (alturaNum * alturaNum);
    let classificacao;

    switch (true) {
      case (imc < 18.5):
        classificacao = 'Abaixo do peso';
        break;
      case (imc >= 18.5 && imc <= 24.9):
        classificacao = 'Peso normal';
        break;
      case (imc >= 25.0 && imc <= 29.9):
        classificacao = 'Sobrepeso';
        break;
      default:
        classificacao = 'Obesidade';
    }
  res.send(resultado);
    } catch (erro) {
        console.error('Erro:', erro.message);
        res.status(400).send(erro.message);
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});