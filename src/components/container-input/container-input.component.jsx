import { useContext } from 'react';
import './container-input.styles.css'
import { FaUser } from "react-icons/fa";
import { MdPassword } from "react-icons/md";
import {LoginContext} from './../../contexts/login.context'

function ContainerInput(){
    const {handleChangeEmail, handleChangePassword, error} = useContext(LoginContext)

    const handleSetEmail = (ev) => {
        handleChangeEmail(ev.target.value)
    }

    const handleSetPassword = (ev) => {
        handleChangePassword(ev.target.value)
    }

    return (
        <>
            <div className="container-inputs">
                <span>{error != 0 && <p style={{color: 'red', fontWeight: '600'}}>{error}</p>}</span>
                <div className="container-email">
                    <FaUser style={{position: 'absolute', top: '25px', left: '20px', color: '#ccc'}}/>
                    <input type="text" name="email" id="email" placeholder="Email" onChange={handleSetEmail}/>
                </div>
                <div className="container-password">
                    <MdPassword style={{position: 'absolute', top: '25px', left: '20px', color: '#ccc'}}/>
                    <input type="password" name="senha" id="senha" placeholder="Senha" onChange={handleSetPassword}/>
                </div>
            </div>
        </>
    )
}

export default ContainerInput