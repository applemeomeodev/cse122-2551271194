"use strict";
let expression = '';
let justCalculated = false;
const expressionView = document.querySelector('#expression');
const resultView = document.querySelector('#result');
// Phân tích biểu thức đệ quy, không dùng eval/Function; ưu tiên × ÷ trước + −.
function calculate(source) {
  const input = source.replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-');
  // Kết quả rất nhỏ/lớn có thể được Number viết thành 1e-9 hoặc 1e+24.
  const tokens = input.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[()+*/%\-]/gi) || [];
  if (tokens.join('') !== input || !tokens.length) throw new Error('Biểu thức không hợp lệ');
  let position = 0;
  function primary() {
    let value;
    if (tokens[position] === '+' || tokens[position] === '-') {
      const sign = tokens[position++] === '-' ? -1 : 1;
      value = sign * primary();
    } else if (tokens[position] === '(') {
      position++; value = sum();
      if (tokens[position++] !== ')') throw new Error('Thiếu dấu ngoặc đóng');
    } else {
      const token = tokens[position++];
      if (!token || !/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(token)) throw new Error('Thiếu số');
      value = Number(token);
    }
    while (tokens[position] === '%') { position++; value /= 100; }
    return value;
  }
  function product() {
    let value = primary();
    while (tokens[position] === '*' || tokens[position] === '/') {
      const op = tokens[position++], right = primary();
      if (op === '/' && right === 0) throw new Error('Không thể chia cho 0');
      value = op === '*' ? value * right : value / right;
    }
    return value;
  }
  function sum() {
    let value = product();
    while (tokens[position] === '+' || tokens[position] === '-') {
      const op = tokens[position++], right = product();
      value = op === '+' ? value + right : value - right;
    }
    return value;
  }
  const value = sum();
  if (position !== tokens.length || !Number.isFinite(value)) throw new Error('Biểu thức không hợp lệ');
  return Number(value.toPrecision(12));
}
function press(key) {
  if (key === 'clear') { expression = ''; resultView.textContent = '0'; justCalculated = false; }
  else if (key === 'backspace') { expression = expression.slice(0,-1); justCalculated = false; }
  else if (key === '=') {
    try { resultView.textContent = calculate(expression); justCalculated = true; }
    catch(error) { resultView.textContent = error.message; }
  } else {
    if (justCalculated) {
      expression = /^[0-9.(]$/.test(key) || key === 'parentheses' ? '' : resultView.textContent;
      justCalculated = false;
    }
    if (key === 'parentheses') {
      const balance = [...expression].reduce((n,c) => n + (c === '(' ? 1 : c === ')' ? -1 : 0),0);
      key = balance > 0 && /[0-9)%]$/.test(expression) ? ')' : '(';
    }
    if (expression.length < 120) expression += key;
  }
  expressionView.textContent = expression || '0';
}
document.querySelector('.keyboard').addEventListener('click', event => {
  const button = event.target.closest('[data-key]');
  if (button) press(button.dataset.key);
});
document.addEventListener('keydown', event => {
  const aliases = {Enter:'=',Escape:'clear',Backspace:'backspace','*':'×','/':'÷','-':'−'};
  const key = aliases[event.key] || event.key;
  if (/^[0-9.+×÷−()%]$/.test(key) || ['=','clear','backspace'].includes(key)) { event.preventDefault(); press(key); }
});
