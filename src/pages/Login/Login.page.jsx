import ContainerButtons from "../../components/container-buttons/container-buttons.component"
import ContainerInput from "../../components/container-input/container-input.component"
import Header from "../../components/header/Header.component"
import './Login.styles.css'
import Logo from './../../assets/logo-only-text.png'
import { useEffect } from "react"

function Login(){
    useEffect(() => {
        let token = localStorage.getItem('token')
        if(token != null){
            location.href = './buy-plan'
        }
    }, [])

    return (
        <>
        <div className="container-central">
            <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'start', alignItems: 'start', width: '400px', margin: '40px'}}>
                <img class="logo-header" src={Logo} alt="Logo"/>
                <h1>Faça login e tenha a melhor experiência de hoje</h1>
            </div>
            <div className="container-login">
                <div className="container-inputs-and-buttons">
                    <p>Faça login para continuar</p>
                    <ContainerInput/>
                    <ContainerButtons/>
                    <div style={{margin: '30px 0px', width: '500px', backgroundColor: '#c4c4c4', height: '1px'}}></div>
                    <button className="btn-cadastrar">Criar uma nova conta</button>
                </div>
            </div>
        </div>
        <footer style={{width: '100%', height: '30px', position: 'fixed', bottom: '0', textAlign: 'center'}}>Binneiros GG © 2025</footer>
        </>
    )
}

export default Login