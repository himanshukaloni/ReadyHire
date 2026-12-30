import { createBrowserRouter } from 'react-router-dom';

import { Home } from './features/auth/pages/Home.jsx';
import { Login } from './features/auth/pages/Login.jsx';
import { Register } from './features/auth/pages/Register.jsx';
import { Protected } from './features/auth/components/Protected.jsx';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Protected><Home /></Protected> 
    },
    {
        path: '/login',
        element: <Login />
    },
    {
        path: '/register',
        element: <Register />
    }
]);