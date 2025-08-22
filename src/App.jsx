import "./index.css";
import { useState, useCallback, useEffect, useRef } from "react";
function App() {
  const [length, setLength] = useState(6); // for length slider

  const [numbersAllowed, setNumbersAllowed] = useState(false); // for setting whether to all numbers or not

  const [charactersAllowed, setCharactersAllowed] = useState(false); // for setting whether to all numbers or not

  const [password, setPassword] = useState(""); // for changing password in input field

  const [copyMessage, setCopyMessage] = useState(false); // helps in generating copy message box

  const passwordReferrence = useRef(null); //helps in selecting the password , it refers to the input box of password

  //console.log(passwordReferrence); passwordReferrence will return an object , it has 'current' object which has information about referenced tag

  //copy password method
  const copyPasswordMethod = async () => {
    passwordReferrence.current.select();
    let copiedValue = passwordReferrence.current.value;
    await navigator.clipboard.writeText(copiedValue);
    setCopyMessage(true);
    setTimeout(() => {
      setCopyMessage(false);
    }, 2000);
  };

  // useCallback hook helps in caching all the methods of its dependecies array it just optimise our code
  let passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (charactersAllowed) {
      str += "!@#$%^&*()_+={}[]|?.<>,";
    }
    if (numbersAllowed) {
      str += "1234567890";
    }
    for (let i = 0; i < length; i++) {
      let k = Math.floor(Math.random() * str.length + 1);
      pass += str[k];
    }
    setPassword(pass);
  }, [length, numbersAllowed, charactersAllowed]);

  // useEffect hook runs the code whenever any changes happen in any of the state/methods of its dependencies array
  useEffect(() => {
    passwordGenerator();
  }, [length, numbersAllowed, charactersAllowed]);
  return (
    <div className="box h-screen justify-centers align-middle bg-black">
      <div className="bg-[#2c2c2c] rounded-2xl p-6 w-[600px] text-center">
        <h2 className="text-orange-500 text-xl font-semibold mb-4">
          password generator
        </h2>
        <div className="flex">
          <input
            readOnly
            placeholder="password"
            className="bg-gray-300 h-10 rounded-full w-full"
            value={password}
            ref={passwordReferrence} //this ref attribute is important , now 'current' will have information about this input box
          ></input>
          <button
            className="bg-blue-300 hover:bg-blue-500 w-17 mx-1 p-1 h-10 rounded-lg"
            onClick={copyPasswordMethod}
          >
            copy
          </button>
        </div>
        <div className="flex">
          <input
            type="range"
            onChange={(evt) => {
              setLength(evt.target.value);
            }}
            min={6}
            max={50}
            value={length}
            className="bg-yellow-300"
          ></input>
          <span className="text-amber-200">length:{length}</span>

          <input
            type="checkbox"
            className="ml-5"
            defaultChecked={charactersAllowed}
            onChange={() => {
              setCharactersAllowed((prev) => !prev); //this is the best way to flip the values
            }}
          ></input>
          <span className="text-amber-200">characters</span>

          <input
            type="checkbox"
            className="ml-5"
            defaultChecked={numbersAllowed}
            onChange={() => {
              setNumbersAllowed((prev) => !prev);
            }}
          ></input>
          <span className="text-amber-200">Numbers</span>
        </div>
      </div>
      {copyMessage && (
        <span className="bg-amber-500 rounded-lg p-2 m-4">
          copied to clipboard
        </span>
      )}
    </div>
  );
}

export default App;
