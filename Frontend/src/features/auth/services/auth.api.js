import axios from 'axios';

const api = axios.create({
          baseURL: 'http://localhost:3000',
          withCredentials : true
})

export async function register({username, email, password}){

        const response = await api.post('/auth/api/register',{
          username, email, password
        })
        return response.data
}

export async function login({email, password}){
          const response = await api.post('/auth/api/login', {
                    email, password
          })

          return response.data
}

export async function logout(){
          const response = await api.get('/auth/api/logout')
          return response.data          
}

export async function getme(){
          const response  = await api.get('/auth/api/getme')
          return response.data
}

          