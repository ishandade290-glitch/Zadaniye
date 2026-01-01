import { useState, useEffect } from 'react';

function RenderCounter() {
  const [renderCount, setRenderCount] = useState(0);

  useEffect(() => {
    setRenderCount(prev => prev + 1);
  }, []); 

  return <p>Компонент отрендерен {renderCount} раз</p>;
}

export default RenderCounter;
