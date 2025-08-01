import { useState } from "react";

function InputForm() {
  const [ism, setIsm] = useState("");

  return (
    <div>
      <input 
        type="text" 
        onChange={(e) => setIsm(e.target.value)} 
        placeholder="Ismingizni yozing"
      />
      <p>Salom, {ism}!</p>
    </div>
  );
}

export default InputForm;