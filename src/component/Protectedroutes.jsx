import { useContext } from 'react'
import { Authcontext } from '../context/Authcontext';
import { Navigate } from 'react-router-dom';
const Protectedroutes = ({children}) => {
    const {user} =useContext(Authcontext);
    if(!user){
        return <Navigate to ="/login" replace/>
    }
  return children;
}

export default Protectedroutes;