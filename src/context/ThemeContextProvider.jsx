import React, { useEffect } from 'react'
import ThemeContext from './ThemeContext'
import { useState } from 'react'
import getLocalStorage from '../utilities/getLocalStorage'
import setLocalStorage from '../utilities/setLocalStorage'

function ThemeContextProvider({ children }) {
    const [dirk, setDirk] = useState(false)

    useEffect(() => {
        const theme = getLocalStorage();
        setDirk(theme);
    }, [])

    const value = {
        dirk,
        setDirk
    }
    return (
        <ThemeContext value={value}>
            {
                children
            }
        </ThemeContext>
    )
}

export default ThemeContextProvider