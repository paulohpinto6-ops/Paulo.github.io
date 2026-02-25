// Lógica da calculadora
(function(){
  const previousEl = document.getElementById('previous');
  const currentEl = document.getElementById('current');
  const keys = document.getElementById('keys');

  let current = '';
  let previous = '';
  let operator = null;

  function updateDisplay(){
    currentEl.textContent = current === '' ? '0' : current;
    previousEl.textContent = previous ? `${previous} ${operator || ''}` : '';
  }

  function clearAll(){ current=''; previous=''; operator=null; updateDisplay(); }
  function deleteLast(){ current = current.slice(0,-1); updateDisplay(); }

  function appendNumber(n){
    if(n === '.' && current.includes('.')) return;
    if(n === '0' && current === '0') return;
    current = (current === '0' && n !== '.') ? n : current + n;
    updateDisplay();
  }

  function chooseOp(op){
    if(current === '' && previous === '') return;
    if(previous !== '' && current !== ''){
      compute();
    }
    if(current !== ''){
      previous = current;
      current = '';
    }
    operator = op;
    updateDisplay();
  }

  function compute(){
    if(previous === '' || current === '' || !operator) return;
    const a = parseFloat(previous);
    const b = parseFloat(current);
    let result = 0;
    switch(operator){
      case '+': result = a + b; break;
      case '-': result = a - b; break;
      case '*': result = a * b; break;
      case '/': result = b === 0 ? 'Erro' : a / b; break;
      default: return;
    }
    current = (typeof result === 'number' && !Number.isInteger(result)) ? parseFloat(result.toFixed(10)).toString() : String(result);
    previous = '';
    operator = null;
    updateDisplay();
  }

  function percent(){
    if(current === '') return;
    current = String(parseFloat(current) / 100);
    updateDisplay();
  }

  keys.addEventListener('click', e => {
    const t = e.target;
    if(t.matches('[data-number]')){
      appendNumber(t.dataset.number);
      return;
    }
    if(t.matches('[data-operator]')){
      chooseOp(t.dataset.operator);
      return;
    }
    if(t.dataset.action === 'clear') { clearAll(); return; }
    if(t.dataset.action === 'delete') { deleteLast(); return; }
    if(t.dataset.action === 'equals') { compute(); return; }
    if(t.dataset.action === 'percent') { percent(); return; }
  });

  // Keyboard support
  window.addEventListener('keydown', e => {
    if((e.key >= '0' && e.key <= '9') || e.key === '.') appendNumber(e.key);
    if(e.key === '+'|| e.key === '-'|| e.key === '*'|| e.key === '/') chooseOp(e.key);
    if(e.key === 'Enter' || e.key === '=') { e.preventDefault(); compute(); }
    if(e.key === 'Backspace') deleteLast();
    if(e.key === 'Escape') clearAll();
    if(e.key === '%') percent();
  });

  // inicializa
  clearAll();
})();
