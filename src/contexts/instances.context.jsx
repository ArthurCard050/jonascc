import { createContext, FunctionComponent, ReactNode, useRef, useState } from "react"

export const InstancesContext = createContext({
    instances: [],
    handleViewInstances: () => {},
    closeConnectionWebSocket: () => {}
})

const InstancesContextProvider  = ({children}) => {
    const [instances, setInstances] = useState([])

    const socketRef = useRef(null)

    function handleViewInstances(){
        try{
            socketRef.current = new WebSocket('ws://localhost:3000')

            let token = localStorage.getItem('token')

            socketRef.current.onopen = () => {
                socketRef.current.send(JSON.stringify({
                    "type": "instancias",
                    "token": token,
                    "payload": {}
                }))
            }

            socketRef.current.onmessage = (event) =>{
                const instancias = JSON.parse(event.data).instancias
                
                setInstances(instancias)
            }
            
        }catch(err){
            console.log(err)
        }
    }

    function closeConnectionWebSocket() {
        socketRef.current.close()
    }

    return (
        <InstancesContext.Provider value={{
            instances,
            handleViewInstances,
            closeConnectionWebSocket
        }}>{children}</InstancesContext.Provider>
    )
}

export default InstancesContextProvider 