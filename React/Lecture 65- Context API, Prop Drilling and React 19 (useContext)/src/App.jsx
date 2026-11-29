import React, { useContext } from 'react'
import { UserContext } from './main'
import ChangeThemeContext from './components/ChangeTheme'
import ChangeTheme from './components/ChangeTheme'
import Navbar from './components/Navbar'



// function GrandChild() {
//   const value =  useContext(UserContext)
//   return (
//     <div style={{backgroundColor:"plum" , padding:"20px"}}>
//       <h1>GrandChild - {value}  </h1>
//     </div>
//   )
// }

// function Child() {
//   return (
//     <div style={{backgroundColor:"brown" , padding:"20px"}}>
//       <h1>Child</h1>
//       <GrandChild />
//     </div>
//   )
  
// }

// function Parent() {
//   return (
//     <div style={{backgroundColor:"seagreen" , padding:"20px"}}>
//       <h1>Parent</h1>
//       <Child />
//     </div>
    
//   )
  
  
// }

function App() {
  return (
    <div>
      <Navbar/>
      <ChangeTheme/>
    </div>
    
  )
}

export default App