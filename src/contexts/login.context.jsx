import { createContext, FunctionComponent, ReactNode, useEffect, useMemo, useState } from "react"

export const LoginContext = createContext({
    isLogged: false,
    error: 0,
    makeLogin: () => {},
    handleChangeEmail: () => {},
    handleChangePassword: () => {},
    setError: () => {}
})

const LoginContextProvider  = ({children}) => {
    const [isLogged, setIsLogged] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(0)
    
    function makeLogin(){
        let ws = new WebSocket('ws://localhost:3000')

        ws.onopen = () => {
            ws.send(JSON.stringify({
                "type": "login",
                "token": null,
                "payload": { email, password }
            }))
        }

        ws.onmessage = (event) =>{
            if(JSON.parse(event.data).response === "Usuário ou senha invalidos"){
                setError('Usuário ou senha invalidos')
            }else{
                console.log(event.data)
                localStorage.setItem('token', JSON.parse(event.data).token)
                location.href = '/buy-plan'
                setIsLogged(true)
                ws.close()
            }

            // console.log(JSON.parse(event.data))
        }
    }

    function handleChangeEmail(email) {
        setEmail(email)
    }

    function handleChangePassword(password) {
        setPassword(password)
    }

    return (
        <LoginContext.Provider value={{
            isLogged,
            error,
            makeLogin,
            handleChangeEmail,
            handleChangePassword,
            setError
        }}>{children}</LoginContext.Provider>
    )
}

export default LoginContextProvider 