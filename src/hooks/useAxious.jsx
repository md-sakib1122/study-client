import React from 'react'
import axios from 'axios';
const axiousInstance = axios.create({
    baseURL: 'https://study-server.vercel.app',
});
import useAuth from './useAuth';

function useAxious() {
    const { currentUser } = useAuth();
    axiousInstance.interceptors.request.use(function (config) {
        config.headers['Authorization'] = `Bearer ${currentUser?.accessToken}`;
        return config;
    }, function (error) {

        return Promise.reject(error);
    });

    return axiousInstance;
}

export default useAxious