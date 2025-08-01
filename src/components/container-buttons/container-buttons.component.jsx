import './container-buttons.styles.css'
import { LoginContext } from '../../contexts/login.context'
import { useContext } from 'react'

function ContainerButtons(){
    const {makeLogin} = useContext(LoginContext)

    return (
        <>
            <button className="btn-entrar" onClick={makeLogin}>Entrar</button>
        </>
    )
}

export default ContainerButtons