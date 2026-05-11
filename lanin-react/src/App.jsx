import React from 'react'
import DarkMode from './componets/DarkMode'
import { Home } from './componets/Home'
import UseEffectExample from './componets/UseEffectExample'
import Headder from './componets/Headder'
import ChangeTheme from './componets/ChangeTheme'


const App = () => {
  return (
    <div>
       <Home></Home>
       <UseEffectExample></UseEffectExample>
       <DarkMode></DarkMode>
       <Headder></Headder>
       <ChangeTheme></ChangeTheme>
    
    </div>
  )
}

export default App