import Header from "../../components/header/Header.component"
import './Config.styles.css'
import { FaEdit } from "react-icons/fa";
import { RiInstanceLine } from "react-icons/ri";
import { GrConfigure } from "react-icons/gr";
import { MdAttachMoney } from "react-icons/md";
import { useEffect, useState, useContext } from "react";
import ContainerLinksConfig from "../../components/container-links-config/container-links-config.component";
import ContainerInstancias from "../../components/container-instancias/container-instancias.component";
import { InstancesContext } from "../../contexts/instances.context";
import ContainerLinksConfigCoding from "../../components/container-links-config-coding/container-links-config-coding.component";

function Config(){
    const [viewConfigLinks, setViewConfigLinks] = useState(false)
    const [viewInstances, setViewInstances] = useState(false)
    const [viewConfigLinksCoding, setViewConfigLinksCoding] = useState(false)
    const {handleViewInstances, closeConnectionWebSocket} = useContext(InstancesContext)
    const [visibleContainer, setVisibleContainer] = useState(false)

    useEffect(() => {
        const token = localStorage.getItem('token')

        if(token === null){
            location.href = './login'
        }
    }, [])

    function handleCloseConfigLinks() {
        setViewConfigLinks(false)
    }

    function handleOpenModalConfigLinks() {
        setViewConfigLinks(true)
    }
    
    function handleCloseInstances() {
        setViewInstances(false)
        closeConnectionWebSocket()
    }
    
    function handleOpenInstances() {
        setViewInstances(true)
        handleViewInstances() //pega todas as instancias
    }

    function handleCloseContainerConfigLinksCoding(){
        setViewConfigLinksCoding(false)
    }

    function handleOpenConfigLinksCoding(){
        setViewConfigLinksCoding(true)
        // alert('ola')
    }

    useEffect(() => {
        setTimeout(() => {
            setVisibleContainer(true)
        }, 3000)
    }, [])

    return (
        <>
            <Header />
            <div className="container-config">
                
                <ContainerLinksConfig viewConfigLinks={viewConfigLinks} handleCloseConfigLinks={handleCloseConfigLinks}/>
                <ContainerInstancias viewInstances={viewInstances} handleCloseInstances={handleCloseInstances}/>
                <ContainerLinksConfigCoding viewConfigLinksCoding={viewConfigLinksCoding} handleCloseContainerConfigLinksCoding={handleCloseContainerConfigLinksCoding}/>
                <div className="container-configs" style={{display: visibleContainer ? 'flex' : 'none'}}>
                    <div className="container-input-number-of-links">
                        <label htmlFor="number_of_check_in_each_link">Número de vezes que será testado por hora em cada link</label>
                        <input type="number" name="number_of_check_in_each_link" id="number_of_check_in_each_link" value={3} disabled/>
                        <button style={{position: 'absolute', top: '50px', left: '110px'}}>
                            <div style={{margin: '2px', backgroundColor: '#fff', width: '25px', height: '25px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px'}}>
                                <FaEdit />
                            </div>
                        </button>
                    </div>
                    <div className="container-input-number-of-threads">
                        <label htmlFor="number_of_threads_in_puppeteer">Número de threads no puppeteer</label>
                        <input type="number" name="number_of_threads_in_puppeteer" id="number_of_threads_in_puppeteer" value={10} disabled/>
                        <button style={{position: 'absolute', top: '50px', left: '110px'}}>
                            <div style={{margin: '2px', backgroundColor: '#fff', width: '25px', height: '25px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px'}}>
                                <FaEdit />
                            </div>
                        </button>
                    </div>
                    <div className="container-checkboxs">
                        <p>Tipo de check: </p>
                        <div className="checkbox">
                            <input type="checkbox" name="AVS" id="AVS"/>
                            <label htmlFor="AVS">AVS</label>
                        </div>
                        <div className="checkbox">
                            <input type="checkbox" name="Debitando" id="Debitando"/>
                            <label htmlFor="Debitando">Debitando</label>
                        </div>
                        <div className="checkbox">
                            <input type="checkbox" name="cvv_invalid" id="cvv_invalid"/>
                            <label htmlFor="cvv_invalid">CVV INVALID</label>
                        </div>
                    </div>

                    <div className="container-checkboxs">
                        <p>Gateways: </p>
                        <div className="checkbox">
                            <input type="checkbox" name="authnet" id="authnet"/>
                            <label htmlFor="authnet">Authorize.net</label>
                        </div>
                        <div className="checkbox">
                            <input type="checkbox" name="braintree" id="braintree"/>
                            <label htmlFor="braintree">Braintree</label>
                        </div>
                        <div className="checkbox">
                            <input type="checkbox" name="adyen" id="adyen"/>
                            <label htmlFor="adyen">Adyen</label>
                        </div>
                        <div className="checkbox">
                            <input type="checkbox" name="square" id="square"/>
                            <label htmlFor="square">Square</label>
                        </div>
                    </div>

                    <div className="container-checkboxs">
                        <p>Plataforma: </p>
                        <div className="checkbox">
                            <input type="checkbox" name="jotform" id="jotform"/>
                            <label htmlFor="jotform">JotForm</label>
                        </div>
                        <div className="checkbox">
                            <input type="checkbox" name="pllenty" id="pllenty"/>
                            <label htmlFor="pllenty">pllenty</label>
                        </div>
                        <div className="checkbox">
                            <input type="checkbox" name="pllenty" id="pllenty"/>
                            <label htmlFor="pllenty">Pllenty</label>
                        </div>
                    </div>
                    <div className="container-links-infos">
                        <p>Links AVS: 1000</p>
                        <p>Links Cvv Invalid: 430</p>
                        <p>Links Debitando: 1234</p>
                        <a href="./buy-plan"><p>Plano: 100</p></a>
                    </div>
                    <div className="container-buttons-more-configs">
                        <button onClick={handleOpenModalConfigLinks}><GrConfigure size={29}/>Configurações de links</button>
                        <button onClick={handleOpenConfigLinksCoding}> <GrConfigure size={20}/> Coding</button>
                        <button onClick={handleOpenInstances}><RiInstanceLine size={20}/>Instancias</button>
                        <button onClick={() => location.href = "./buy-plan"}><MdAttachMoney size={25}/>COMPRAR PLANO</button>
                    </div>
                </div>
                
                <img class="background" src="./background.jpeg" />
            </div>
        </>
    )
}

export default Config