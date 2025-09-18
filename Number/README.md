# 🔢 Number em JavaScript - Demonstração Interativa

Este projeto oferece uma demonstração completa e interativa dos conceitos de Number em JavaScript, incluindo tipos, operações, conversões e formatações.

## 📁 Estrutura do Projeto

```
Number/
├── index.js          # Código JavaScript com demonstrações
├── index.html        # Interface interativa
└── README.md         # Este arquivo
```

## 🚀 Como Usar

### Opção 1: Interface Web Interativa
1. Abra o arquivo `index.html` em seu navegador
2. Explore as diferentes seções:
   - **Tipos Básicos**: Visualize diferentes tipos de números
   - **Constantes Especiais**: Infinity, NaN, valores máximos
   - **Calculadora**: Faça operações matemáticas
   - **Conversões**: Converta strings para números
   - **Formatação**: Formate números de diferentes formas
   - **Verificações**: Verifique propriedades dos números

### Opção 2: Console/Node.js
1. Execute o arquivo `index.js`:
   ```bash
   node index.js
   ```
2. Veja a saída completa no console

## 📚 Conceitos Demonstrados

### 1. Tipos Básicos de Números
- **Inteiros**: `42`, `-17`, `0`
- **Decimais**: `3.14159`, `2.71828`
- **Notação científica**: `1.5e6`
- **Hexadecimal**: `0xFF`
- **Binário**: `0b1010`
- **Octal**: `0o755`

### 2. Constantes Especiais
- `Infinity` e `-Infinity`
- `NaN` (Not a Number)
- `Number.MAX_VALUE`
- `Number.MIN_VALUE`
- `Number.MAX_SAFE_INTEGER`
- `Number.MIN_SAFE_INTEGER`

### 3. Operações Matemáticas
- Soma (`+`)
- Subtração (`-`)
- Multiplicação (`*`)
- Divisão (`/`)
- Módulo (`%`)
- Exponenciação (`**`)

### 4. Conversões
- `Number()` - Converte para número
- `parseInt()` - Converte para inteiro
- `parseFloat()` - Converte para decimal
- Operador unário `+`

### 5. Métodos do Number
- `toFixed()` - Formata com casas decimais
- `toPrecision()` - Formata com precisão
- `toString()` - Converte para string
- `toLocaleString()` - Formatação localizada

### 6. Verificações
- `isNaN()` - Verifica se é NaN
- `Number.isNaN()` - Verificação mais rigorosa
- `Number.isInteger()` - Verifica se é inteiro
- `Number.isFinite()` - Verifica se é finito

### 7. Formatação
- Formatação brasileira
- Formatação de moeda (BRL)
- Formatação de porcentagem
- Conversão para diferentes bases

## 🎯 Exemplos Práticos

### Cálculo de Área do Círculo
```javascript
const raio = 5;
const area = Math.PI * raio ** 2;
console.log(area.toFixed(2)); // 78.54
```

### Formatação de Moeda
```javascript
const preco = 1234.56;
const formatado = preco.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
});
console.log(formatado); // R$ 1.234,56
```

### Geração de Números Aleatórios
```javascript
const aleatorio = Math.random(); // 0-1
const inteiro = Math.floor(Math.random() * 100) + 1; // 1-100
```

## 🔧 Funcionalidades da Interface

### Calculadora Interativa
- Digite dois números
- Escolha a operação
- Veja o resultado em tempo real

### Conversor de Tipos
- Digite uma string
- Veja como diferentes métodos a convertem

### Formatador de Números
- Digite um número
- Veja diferentes formatos de saída

### Verificador de Números
- Digite um valor
- Veja todas as propriedades e verificações

### Console Virtual
- Execute a demonstração completa
- Veja a saída formatada na interface

## 🎨 Características da Interface

- **Design Responsivo**: Funciona em desktop e mobile
- **Interface Moderna**: Gradientes e animações
- **Cores Intuitivas**: Verde para sucesso, vermelho para erro
- **Feedback Visual**: Hover effects e transições
- **Organização Clara**: Seções bem definidas

## 📖 Aprendizado

Este projeto é ideal para:
- Estudantes de JavaScript
- Desenvolvedores iniciantes
- Revisão de conceitos
- Demonstração em aulas
- Referência rápida

## 🔄 Executando o Projeto

### Via Navegador (Recomendado)
```bash
# Abra o arquivo index.html no navegador
open index.html
# ou
start index.html
```

### Via Node.js
```bash
node index.js
```

### Via Live Server (VS Code)
1. Instale a extensão "Live Server"
2. Clique com botão direito no `index.html`
3. Selecione "Open with Live Server"

## 📝 Contribuições

Sinta-se à vontade para:
- Adicionar novos exemplos
- Melhorar a interface
- Corrigir bugs
- Adicionar mais funcionalidades

## 📄 Licença

Este projeto é de uso livre para fins educacionais.

---

**Divirta-se explorando os números em JavaScript! 🎉**

