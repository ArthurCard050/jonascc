import { useEffect, useState } from 'react'
import './container-lives.styles.css'
import { GiPadlock } from "react-icons/gi";


function ContainerLives(){

    const [bankIdValue, setBankId] = useState(null)

    const handleViewBankInfo = (bankId) => {
        setBankId(bankIdValue === bankId ? null : bankId)
    }

    const [ggs, setGgs] = useState([])

    useEffect(() => {

        const dataTest = [
            {id: 0, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 1, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 2, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 3, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 4, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 5, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 6, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 7, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 8, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 9, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 10, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 11, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 12, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 13, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 14, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 15, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'},
            {id: 16, number: '4242424242424242', month: '05', year: '2029', cvv: '000', type_of_check: 'AVS mismatch', plataform: 'Woocommerce', gateway: 'Authorize.net', site: 'www.google.com', valueOfDebit: '34,90', bank: 'BR  VISA  CREDIT  BUSINESS  BANCO DO BRASIL, S.A.'}
        ]

        setGgs(dataTest)
    }, [])

    return (<>
        <div className="container-lives" >
            <div className="container-lives-columns">
                <div className="column">Número</div>
                <div className="column">Mês</div>
                <div className="column">Ano</div>
                <div className="column">Cvv</div>
                <div className="column">Tipo de Check</div>
                <div className="column">Plataforma</div>
                <div className="column">Gateway</div>
                <div className="column">Site</div>
                <div className="column">Valor</div>
                <div className="column">Banco</div>
                <div className="column">Action</div>
            </div>

            {ggs.map((value, index) => {
                return (
                    <div key={index} >
                        <div className="container-lives-values">
                            <div className="value">{value.number}</div>
                            <div className="value">{value.month}</div>
                            <div className="value">{value.year}</div>
                            <div className="value">{value.cvv}</div>
                            <div className="value">{value.type_of_check}</div>
                            <div className="value"><button><GiPadlock /></button></div>
                            {/* <div className="value">{value.plataform}</div> */}
                            <div className="value"><div className="value"><button><GiPadlock /></button></div></div>
                            {/* <div className="value">{value.gateway}</div> */}
                            <div className="value"><button><GiPadlock /></button></div>
                            {/* <div className="value"><button onClick={() => location.href = value.site}><GiPadlock /></button></div> */}
                            <div className="value">USD {value.valueOfDebit}</div>
                            <div className="value"><button onClick={() => handleViewBankInfo(value.id)}>VER BANCO</button></div>
                            <div className="value"><button>COPIAR</button></div>
                        </div>

                        {bankIdValue === value.id && (
                            <div className="container-banco-info">
                                <p>{value.bank}</p>
                            </div>
                        )}
                    </div>
                )
            })}
            <div className="container-copy-allLives">
                <button>Copiar todas as Lives</button>
            </div>
            
            
        </div>
    </>)
}

export default ContainerLives