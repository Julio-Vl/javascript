// ===== EXEMPLO INTERATIVO DE NUMBER EM JAVASCRIPT =====

// Função para demonstrar diferentes tipos de números
function demonstrarNumbers() {
    console.log("=== DEMONSTRAÇÃO DE NUMBERS EM JAVASCRIPT ===\n");
    
    // 1. Tipos básicos de números
    console.log("1. TIPOS BÁSICOS:");
    console.log("Inteiro positivo:", 42, "| Tipo:", typeof 42);
    console.log("Inteiro negativo:", -17, "| Tipo:", typeof -17);
    console.log("Decimal:", 3.14159, "| Tipo:", typeof 3.14159);
    console.log("Notação científica:", 1.5e6, "| Tipo:", typeof 1.5e6);
    console.log("Hexadecimal:", 0xFF, "| Tipo:", typeof 0xFF);
    console.log("Binário:", 0b1010, "| Tipo:", typeof 0b1010);
    console.log("Octal:", 0o755, "| Tipo:", typeof 0o755);
    
    // 2. Constantes especiais
    console.log("\n2. CONSTANTES ESPECIAIS:");
    console.log("Infinity:", Infinity, "| Tipo:", typeof Infinity);
    console.log("-Infinity:", -Infinity, "| Tipo:", typeof -Infinity);
    console.log("NaN:", NaN, "| Tipo:", typeof NaN);
    console.log("Number.MAX_VALUE:", Number.MAX_VALUE);
    console.log("Number.MIN_VALUE:", Number.MIN_VALUE);
    console.log("Number.MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);
    console.log("Number.MIN_SAFE_INTEGER:", Number.MIN_SAFE_INTEGER);
    
    // 3. Conversões
    console.log("\n3. CONVERSÕES:");
    console.log("String para Number:", Number("123"), "| Tipo:", typeof Number("123"));
    console.log("String decimal:", Number("3.14"), "| Tipo:", typeof Number("3.14"));
    console.log("String inválida:", Number("abc"), "| Tipo:", typeof Number("abc"));
    console.log("parseInt:", parseInt("123.45"), "| Tipo:", typeof parseInt("123.45"));
    console.log("parseFloat:", parseFloat("123.45"), "| Tipo:", typeof parseFloat("123.45"));
    
    // 4. Operações matemáticas
    console.log("\n4. OPERAÇÕES MATEMÁTICAS:");
    const a = 10;
    const b = 3;
    console.log(`${a} + ${b} =`, a + b);
    console.log(`${a} - ${b} =`, a - b);
    console.log(`${a} * ${b} =`, a * b);
    console.log(`${a} / ${b} =`, a / b);
    console.log(`${a} % ${b} =`, a % b);
    console.log(`${a} ** ${b} =`, a ** b);
    
    // 5. Métodos do Number
    console.log("\n5. MÉTODOS DO NUMBER:");
    const num = 3.14159;
    console.log("Número original:", num);
    console.log("toFixed(2):", num.toFixed(2));
    console.log("toPrecision(3):", num.toPrecision(3));
    console.log("toString():", num.toString(), "| Tipo:", typeof num.toString());
    console.log("toString(16):", num.toString(16));
    
    // 6. Verificações
    console.log("\n6. VERIFICAÇÕES:");
    console.log("isNaN(NaN):", isNaN(NaN));
    console.log("isNaN(42):", isNaN(42));
    console.log("isNaN('abc'):", isNaN('abc'));
    console.log("Number.isNaN(NaN):", Number.isNaN(NaN));
    console.log("Number.isNaN('abc'):", Number.isNaN('abc'));
    console.log("Number.isInteger(42):", Number.isInteger(42));
    console.log("Number.isInteger(3.14):", Number.isInteger(3.14));
    console.log("Number.isFinite(42):", Number.isFinite(42));
    console.log("Number.isFinite(Infinity):", Number.isFinite(Infinity));
    
    // 7. Exemplos práticos
    console.log("\n7. EXEMPLOS PRÁTICOS:");
    
    // Cálculo de área do círculo
    const raio = 5;
    const area = Math.PI * raio ** 2;
    console.log(`Área do círculo (raio ${raio}):`, area.toFixed(2));
    
    // Formatação de moeda
    const preco = 1234.56;
    console.log("Preço formatado:", preco.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }));
    
    // Geração de números aleatórios
    const aleatorio = Math.random();
    const aleatorioInteiro = Math.floor(Math.random() * 100) + 1;
    console.log("Número aleatório (0-1):", aleatorio.toFixed(4));
    console.log("Número aleatório (1-100):", aleatorioInteiro);
    
    // Arredondamento
    const numeroParaArredondar = 3.7;
    console.log("Número:", numeroParaArredondar);
    console.log("Math.round():", Math.round(numeroParaArredondar));
    console.log("Math.floor():", Math.floor(numeroParaArredondar));
    console.log("Math.ceil():", Math.ceil(numeroParaArredondar));
    
    return {
        tipos: {
            inteiro: 42,
            decimal: 3.14159,
            cientifico: 1.5e6,
            hexadecimal: 0xFF,
            binario: 0b1010,
            octal: 0o755
        },
        constantes: {
            infinity: Infinity,
            negInfinity: -Infinity,
            nan: NaN,
            maxValue: Number.MAX_VALUE,
            minValue: Number.MIN_VALUE
        },
        operacoes: {
            soma: a + b,
            subtracao: a - b,
            multiplicacao: a * b,
            divisao: a / b,
            modulo: a % b,
            exponenciacao: a ** b
        }
    };
}

// Função para demonstração interativa
function demonstracaoInterativa() {
    console.log("🚀 INICIANDO DEMONSTRAÇÃO INTERATIVA...\n");
    
    // Simular entrada do usuário
    const numeros = [15, 7.5, -23, 1000000, 0.0001];
    
    numeros.forEach((num, index) => {
        console.log(`\n--- Número ${index + 1}: ${num} ---`);
        console.log(`Tipo: ${typeof num}`);
        console.log(`É inteiro? ${Number.isInteger(num)}`);
        console.log(`É finito? ${Number.isFinite(num)}`);
        console.log(`Formato brasileiro: ${num.toLocaleString('pt-BR')}`);
        console.log(`Com 2 casas decimais: ${num.toFixed(2)}`);
        console.log(`Raiz quadrada: ${Math.sqrt(Math.abs(num)).toFixed(4)}`);
        console.log(`Ao quadrado: ${(num ** 2).toLocaleString('pt-BR')}`);
    });
    
    console.log("\n✨ DEMONSTRAÇÃO CONCLUÍDA!");
}

// Executar demonstrações
if (typeof window === 'undefined') {
    // Ambiente Node.js
    const resultado = demonstrarNumbers();
    console.log("\n" + "=".repeat(50));
    demonstracaoInterativa();
    
    // Exportar para uso em outros módulos
    module.exports = {
        demonstrarNumbers,
        demonstracaoInterativa,
        resultado
    };
} else {
    // Ambiente browser
    window.NumberDemo = {
        demonstrarNumbers,
        demonstracaoInterativa
    };
}



