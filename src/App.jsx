import { twMerge } from "tailwind-merge"; 
import { useState } from "react";
function CalculatorBtn({ children, className = '', ...rest }) {
  return (
    <button
      className={twMerge(`bg-gray-100 py-5 aspect-square
        rounded-3xl shadow-sm text-gray-600 hover:brightness-95
        hover:cursor-pointer active:brightness-90 transition-all
        duration-100 text-3xl ${className}`)} {...rest}
    >
      {children}
    </button>
  );
}

function Calculator() { 
  const [currentValue, setCurrentValue] = useState('');
  const [previousValue, setPreviousValue] = useState('');
  const [operation, setOperation] = useState('');


  function handleButtonClick(value) {
    setCurrentValue((prev)=> prev + value);
  }
  function handleOperationClick(operation) {
    setOperation(operation);
    setPreviousValue(currentValue);
    setCurrentValue('');
  }

  function handleClear() {
    setCurrentValue('');
    setPreviousValue('');
    setOperation('');
  }
  
  function handleDecimal() {
    setCurrentValue(currentValue + '.');
  }
    function handleEquals() {
    if (operation === '+') {
      setCurrentValue(parseFloat(previousValue) + parseFloat(currentValue));
      setPreviousValue('');
      setOperation('');
    }
    else if (operation === '-') {
      setCurrentValue(parseFloat(previousValue) - parseFloat(currentValue));
      setPreviousValue('');
      setOperation('');
    }
    else if (operation === 'x') {
      setCurrentValue(parseFloat(previousValue) * parseFloat(currentValue));
      setPreviousValue('');
      setOperation('');
    }
    else if (operation === '÷') {
      setCurrentValue(parseFloat(previousValue) / parseFloat(currentValue));
      setPreviousValue('');
      setOperation('');
    }
    else if (operation === '√') {
      setCurrentValue(Math.sqrt(parseFloat(currentValue)));
      setPreviousValue('');
      setOperation('');
    }
    else if (operation === '%') {
      setCurrentValue(parseFloat(currentValue) / 100);
      setPreviousValue('');
      setOperation('');
      
    }

  }
  function handleDisplay() {
    if (currentValue.length === 0 ){
      return '0';
    }else  if ((currentValue === '.') ) {
    return '0.';
    }else {
      return parseFloat(currentValue).toLocaleString();
    }
  }
 



  return( 
  <div className="bg-white p-5 rounded-2xl truncate">
    <div className="bg-gray-100 p-3 rounded-xl text-right mb-6 shadow-sm text-[clamp(2rem,5vw,4rem)] overflow-auto">
      {handleDisplay()}
    </div>
    <div className="grid grid-cols-4 gap-4 " >
    <CalculatorBtn className='bg-red-100 text-red-400' onClick={handleClear}>C</CalculatorBtn>
    <CalculatorBtn onClick={() => handleOperationClick('%')}>%</CalculatorBtn>
    <CalculatorBtn onClick={() => handleOperationClick('√')}>√</CalculatorBtn>
    <CalculatorBtn className='bg-orange-400 text-white' onClick={() => handleOperationClick('÷')}>÷</CalculatorBtn>
    <CalculatorBtn onClick= {() => handleButtonClick('1')}>1</CalculatorBtn>
    <CalculatorBtn onClick={() => handleButtonClick('2')}>2</CalculatorBtn>
    <CalculatorBtn onClick={() => handleButtonClick('3')}>3</CalculatorBtn>
    <CalculatorBtn className='bg-orange-400 text-white' onClick={() => handleOperationClick('x')}>×</CalculatorBtn>
    <CalculatorBtn onClick={() => handleButtonClick('4')}>4</CalculatorBtn>
    <CalculatorBtn onClick={() => handleButtonClick('5')}>5</CalculatorBtn>
    <CalculatorBtn onClick={() => handleButtonClick('6')}>6</CalculatorBtn>
    <CalculatorBtn className='bg-orange-400 text-white' onClick={() => handleOperationClick('-')}>−</CalculatorBtn>
    <CalculatorBtn onClick={() => handleButtonClick('7')}>7</CalculatorBtn>
    <CalculatorBtn onClick={() => handleButtonClick('8')}>8</CalculatorBtn>
    <CalculatorBtn onClick={() => handleButtonClick('9')}>9</CalculatorBtn>
    <CalculatorBtn className='bg-orange-400 text-white' onClick={() => handleOperationClick('+')}>+</CalculatorBtn>
    <CalculatorBtn className="col-span-2 aspect-auto " onClick={() => handleButtonClick('0')}>0</CalculatorBtn>
    <CalculatorBtn  onClick={() => handleDecimal()}>.</CalculatorBtn>
    <CalculatorBtn className='bg-green-400 text-white' onClick={() => handleEquals()}>=</CalculatorBtn>
    </div>
    
  </div>)
}

function App() {
  return (
    <div className="bg-linear-to-br from-slate-800 to-slate-950  h-dvh w-full flex items-center justify-center relative overflow-clip">
      <Calculator />
    </div>
  );
}

export default App;
