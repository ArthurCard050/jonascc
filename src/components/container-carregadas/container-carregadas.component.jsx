import { useEffect, useState } from 'react'
import './container-carregadas.styles.css'
import { GiPadlock } from "react-icons/gi";


function ContainerCarregadas(){
    const [carregadas, setCarregadas] = useState([])
    useEffect(() => {
        const ccs = [
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'null', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'},
            {number: '4242424242424242', month: '05', year: '2025', cvv: '555', status: 'AVS mismatch', site: 'https://uniformlyyoursscrubs.sellerscommerce.com...'}
        ]
        setCarregadas(ccs)
    }, [])
    return (<>
        <div className="container-carregadasbox" >
            <div className="container-carregadasbox-columns">
                <div className="column">Número</div>
                <div className="column">Mês</div>
                <div className="column">Ano</div>
                <div className="column">Cvv</div>
                <div className="column">Status</div>
                <div className="column">Site</div>
            </div>

            {carregadas.map((value, index) => {
                return (
                    <div key={index} >
                        <div className="container-carregadasbox-values">
                            <div className="value">{value.number}</div>
                            <div className="value">{value.month}</div>
                            <div className="value">{value.year}</div>
                            <div className="value">{value.cvv}</div>
                            <div className="value">{value.status == 'null' ? <img class="img-loading" src="./loading.gif" alt="Loading" /> : value.status}</div>
                            <div className="value"><button><GiPadlock /></button></div>
                        </div>
                        
                    </div>
                )
            })}
            <div className="container-copy-allCarregadasbox">
                <button>Pausar Checker</button>
            </div>
            
            
        </div>
    </>)
}

export default ContainerCarregadas