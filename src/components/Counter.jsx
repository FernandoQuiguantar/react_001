import { useState } from 'react'

function Counter() {
  const [index, setIndex] = useState(0)

  // Función para calcular Fibonacci
  const Fibonacci = (n) => {
    if (n <= 0) return 0; 
    if (n === 1) return 1;
    
    let a = 0, b = 1, temp;
    for (let i = 2; i <= n; i++) {
      temp = a + b;
      a = b;
      b = temp;
    }
    return b;
  }

  const numeroFib = Fibonacci(index);

  return (
    <div className='counter'>
      <h2>Counter: {numeroFib}</h2>
      <div className='buttons'>
        <button onClick={() => setIndex(0)}>Reset</button>
        <button onClick={() => setIndex(index + 1)}>+</button>
      </div>
    </div>
  )
}

export default Counter