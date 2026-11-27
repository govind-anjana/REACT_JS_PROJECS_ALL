import Login from './commponect/Login'
import Profile from './commponect/Profile'
import UseContextProvider from './context/UserContextprocider'
function App() {

  return (
    <UseContextProvider >
    <h1 className='w-full text-3xl bg-orange-400'>React govind</h1>
    <Login/>
    <Profile/>
    </UseContextProvider>
  )
}

export default App
