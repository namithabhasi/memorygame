
import { Box } from '@mui/material'
import './App.css'
import GameBoard from './COMPONENT/GameBoard'

function App() {
  

  return (
    <>
 <Box sx={{backgroundImage:`url('https://i.pinimg.com/originals/d4/3c/11/d43c11d76c7db33af616426597e88833.gif')`,height:'100vh', backgroundRepeat:'no-repeat',backgroundPosition:'center',backgroundSize:'cover',width:'100%'}}>

<GameBoard/>


 </Box>
    </>
  )
}

export default App
