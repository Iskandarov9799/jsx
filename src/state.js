import { useState } from "react";

function Counter() {
  const [son, setSon] = useState(0);

  return (
    <div>
      <h2>Hozirgi son: {son}</h2>
      <button onClick={() => setSon(son + 1)}>➕ Oshirish</button>
      <button onClick={() => setSon(son - 1)}>➖ Kamaytirish</button>
    </div>
  );
}

export default Counter;
