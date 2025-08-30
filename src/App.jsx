import { useCallback, useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { use } from 'react'

function App() {
  const [count, setCount] = useState(0)

  const [length, setLength] = useState(8)
  const [allowNumber, setAllowNumber] = useState(false)
  const [allowCharacter, setAllowCharacter] = useState(false)
  const [password, setPassword] = useState("")

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {

    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTabcdefghijklmnopq"

    if (allowNumber) str += "0123456789"
    if (allowCharacter) str += "*/{}()+-|@#$%^&_-=!`~"


    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length + 1)
      // print(char)

      pass += str.charAt(char)
    }

    setPassword(pass)

  }, [length, allowNumber, allowCharacter, setPassword])

const copyToClipboard = useCallback(()=>{
  passwordRef.current?.select()
  passwordRef.current?.setSelectionRange(0,99)
window.navigator.clipboard.writeText(password)
},[password])

  useEffect(() => {
    passwordGenerator()
  }, [length, allowNumber, allowCharacter, passwordGenerator])



  return (
    <div className='bg-black w-full h-screen flex flex-col justify-center items-center '>
      <h1 className='text-3xl font-sans text-center  h-fit  bg-purple-800 text-purple-400 rounded-4xl w-fit p-3 m-3'>Password Generator</h1>
      <div className='h-fit w-fit text-teal-500 bg-purple-800  rounded-4xl p-3 m-3 flex flex-col  items-center'>
        <div className='flex'>
          <input type="text"
            value={password}
            className='bg-amber-50 rounded-4xl p-2 m-1 outline-none w-90 flex-glow'
            placeholder='Password'
            readOnly
            ref={passwordRef}
          />
          <button 
          onClick={copyToClipboard}
          className='bg-white rounded-4xl p-2 m-1 h-fit w-fit'>Copy</button>
        </div>
        <div className='m-3'>
          <input
            type="range"
            min={6}
            max={20}
            value={length}
            className='cursor-pointer m-2'
            onChange={(e) => {
              setLength(e.target.value)
            }}
          />
          <label className='text-orange-400 m-2 '> length : {length}</label>
          <input
            type="checkbox"
            defaultChecked={allowNumber}
            id="numberInput"
            onChange={() => setAllowNumber((prev) => !prev)}
          />
          <label className='text-orange-400 m-2'> Number</label>
          <input
            type="checkbox"
            defaultChecked={allowCharacter}
            id="characterInput"
            onChange={() => setAllowCharacter((prev) => !prev)}
          />
          <label className='text-orange-400 m-2'> Character</label>
        </div>

      </div>
    </div>
  )
}

export default App
