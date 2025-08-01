import Logo from './../../assets/Logo.png';
import './Header.styles.css'

function Header(){
    return (
        <>
            <header className="container-header">
                <img src={Logo} alt="Logo"/>
            </header>
        </>
    )
}

export default Header