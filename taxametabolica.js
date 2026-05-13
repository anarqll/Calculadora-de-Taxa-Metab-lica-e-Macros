function calcularMetabolismoEMacros() {
    const sexo    = document.getElementById('sexo').value;
    const idade   = parseInt(document.getElementById('idade').value, 10);
    const peso    = parseFloat(document.getElementById('peso').value);
    const altura  = parseFloat(document.getElementById('altura').value);
    const fator   = parseFloat(document.getElementById('atividade').value);
    const objetivo = document.getElementById('objetivo').value;

    if (!idade || !peso || !altura) {
        alert("Por favor, preencha todos os campos numéricos corretamente.");
        return;
    }

    // 1. TMB — Harris-Benedict revisada
    let tmb;
    if (sexo === 'M') {
        tmb = 66.5 + (13.75 * peso) + (5.0 * altura) - (6.75 * idade);
    } else {
        tmb = 655.1 + (9.56 * peso) + (1.85 * altura) - (4.68 * idade);
    }

    // 2. TDEE — Gasto Energético Total Diário
    const tdee = tmb * fator;

    // 3. Calorias-alvo e macros por kg de peso corporal
    let metaCalorica, gProteina, gGordura, gCarboidrato, objetivoLabel;

    if (objetivo === 'emagrecer') {
        // Cut: déficit de ~400 kcal (meio da faixa 300–500)
        metaCalorica = tdee - 400;

        // Proteínas: 2,0 g/kg  |  Gorduras: 0,8 g/kg
        gProteina = peso * 2.0;
        gGordura  = peso * 0.8;

        objetivoLabel = '🥗 Emagrecimento — déficit de 400 kcal';
    } else {
        // Bulk: superávit de ~300 kcal (meio da faixa 200–400)
        metaCalorica = tdee + 300;

        // Proteínas: 2,2 g/kg  |  Gorduras: 1,0 g/kg
        gProteina = peso * 2.2;
        gGordura  = peso * 1.0;

        objetivoLabel = '💪 Ganho de massa — superávit de 300 kcal';
    }

    // Carboidratos: calorias restantes após proteína e gordura
    const calProteina = gProteina * 4;
    const calGordura  = gGordura  * 9;
    const calRestantes = metaCalorica - calProteina - calGordura;
    gCarboidrato = calRestantes > 0 ? calRestantes / 4 : 0;

    // 4. Água diária: 35 ml por kg de peso corporal
    const aguaLitros = (peso * 35 / 1000).toFixed(1);

    // 5. Renderização
    document.getElementById('result-objetivo-label').innerText = objetivoLabel;

    document.getElementById('tmb-val').innerText   = tmb.toFixed(0);
    document.getElementById('gasto-val').innerText = tdee.toFixed(0);
    document.getElementById('meta-val').innerText  = metaCalorica.toFixed(0);
    document.getElementById('agua-val').innerText  = aguaLitros;

    document.getElementById('prot-val').innerText  = gProteina.toFixed(0) + 'g';
    document.getElementById('gord-val').innerText  = gGordura.toFixed(0) + 'g';
    document.getElementById('carb-val').innerText  = gCarboidrato.toFixed(0) + 'g';

    const resultBox = document.getElementById('resultado');
    resultBox.style.display = 'block';
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
