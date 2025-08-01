import { createContext, FunctionComponent, ReactNode, useRef, useState } from "react"

export const ConfigLinkCodingContext = createContext({
    base64Img: '',
    handleUpdateBase64Img: () => {},
    closeConnectionWebSocket: () => {},
    handleLinksNovos: () => {}
})

const ConfigLinkCodingContextProvider  = ({children}) => {
    const [base64Img, setBase64Img] = useState([])
    const [linksNovos, setLinksNovos] = useState([])

    const socketRef = useRef(null)

    function handleUpdateBase64Img(idImg){
        try{
            socketRef.current = new WebSocket('ws://localhost:3000')

            let token = localStorage.getItem('token')

            socketRef.current.onopen = () => {
                socketRef.current.send(JSON.stringify({
                    "type": "screenLinksCoding",
                    "token": token,
                    "payload": {
                        "idImg": idImg
                    }
                }))
            }

            socketRef.current.onmessage = (event) =>{
                const instancias = event.data
                
                setBase64Img(instancias)
            }
            
        }catch(err){
            console.log(err)
        }
    }

    function handleLinksNovos(url){
        try{
            socketRef.current = new WebSocket('ws://localhost:3000')

            let token = localStorage.getItem('token')

            socketRef.current.onopen = () => {
                socketRef.current.send(JSON.stringify({
                    "type": "linksNovos",
                    "token": token,
                    "payload": {
                        "url": url
                    }
                }))
            }

            socketRef.current.onmessage = (event) =>{
                const linksArr = event.data
                
                setLinksNovos(JSON.parse(linksArr))
            }
        }catch(err){
            console.log(err)
        }
    }

    function closeConnectionWebSocket() {
        socketRef.current.close()
    }

    return (
        <ConfigLinkCodingContext.Provider value={{
            base64Img,
            handleUpdateBase64Img,
            closeConnectionWebSocket,
            handleLinksNovos
        }}>{children}</ConfigLinkCodingContext.Provider>
    )
}

export default ConfigLinkCodingContextProvider 