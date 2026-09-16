import axios from 'axios'



const Base_url='http://localhost:8080/api/dashboard';
export const getDashboard = () => {
  return (axios.get(Base_url))
}


