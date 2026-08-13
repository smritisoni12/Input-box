import { useRef, useState, useEffect } from 'react'


const OTP_DIGITS_COUNTS = 5;

function App() {

  const [inputArr, setInputArr] = useState(new Array(OTP_DIGITS_COUNTS).fill(" "));
  const refArr = useRef([]);

 useEffect(() => {
  refArr.current[0]?.focus();
 },[])

  const handleOnChange = (value, index) => {
    if(isNaN(value)) return;
    console.log(value);
    const newValue = value.trim();
     const newArr = [...inputArr];
      newArr[index] = newValue.slice(-1);
    setInputArr(newArr);

    newValue && refArr.current[index + 1]?.focus();
  }

  const handleOnKeyDown = (e, index) => {
    if(!e.target.value && e.key === "Backspace"){
      refArr.current[index-1]?.focus();
    }
  }
 
  return (
    <>
      <div> 
          <h1> OTP Input Box </h1>
          {inputArr.map((input, index) => {
            return <input  key={index} 
            className="otp-input"
            type="text"
            ref={(input) => (refArr.current[index] = input)}
            value={inputArr[index]}
            onChange={(e) => handleOnChange(e.target.value, index)}
            onKeyDown={(e) => handleOnKeyDown(e, index)}
          />
          })}
          
         </div>
         </>
  );
}

export default App;
