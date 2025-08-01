import './container-buy-plan.styles.css'
import { useContext, useEffect, useState } from "react"
import { BuyPlanContext } from '../../contexts/buyPlan.context'

function BuyPlan(){
    const [plan, setPlan] = useState(0)
    const [quantidadeCCs, setQuantidadeCCs] = useState(0)
    const [preco, setPreco] = useState()
    const {countLinksDisponiveis} = useContext(BuyPlanContext)
    const [disponivel, setDisponivel] = useState("DISPONIVEL")
    //100 cc = 2 reais
    //200 cc = 3 reais
    //300 cc = 4 reais
    //300 cc = 5 reais
    //300 cc = 6 reais
    //400 cc = 7 reais
    //500 cc = 8 reais
    //600 cc = 9 reais
    //700 cc = 10 reais
    //800 cc = 11 reais
    //900 cc = 12 reais
    //1000 cc = 13 reais

    useEffect(() => {
        switch (plan) {
            case 0:
                setQuantidadeCCs(0)
                setPreco(0)
                break;
            case 10:
                setQuantidadeCCs(100)
                setPreco(2)
                break;
            case 20:
                setQuantidadeCCs(200)
                setPreco(3)
                break;
            case 30:
                setQuantidadeCCs(300)
                setPreco(4)
                break;
            case 40:
                setQuantidadeCCs(400)
                setPreco(5)
                break;
            case 50:
                setQuantidadeCCs(500)
                setPreco(6)
                break;
            case 60:
                setQuantidadeCCs(600)
                setPreco(7)
                break;
            case 70:
                setQuantidadeCCs(700)
                setPreco(8)
                break;
            case 80:
                setQuantidadeCCs(800)
                setPreco(9)
                break;
            case 90:
                setQuantidadeCCs(900)
                setPreco(10)
                break;
            case 100:
                setQuantidadeCCs(1000)
                setPreco(11)
                break;
            default:
                break;
        }
        
        
    }, [plan])

    useEffect(() => {
        const valueDisponivel = countLinksDisponiveis
        if(quantidadeCCs >= valueDisponivel){
            setDisponivel('INDISPONIVEL')
        }
        else{
            setDisponivel('DISPONIVEL')
        }
    }, [quantidadeCCs])

    function handleChangeRange(event){
        setPlan(parseInt(event.target.value))
        
    }

    function handleBuyPlan(){
        if(quantidadeCCs === 0){
            return alert('O VALOR DEVE SER MAIOR QUE 0 GERADAS')
        }
        
    }

    return (
        <>
        
        <div className="container-buy-plan">
            <div className="container-buy-plan-box">
                <label htmlFor="plan" style={{fontWeight: '600', fontSize: '25px'}}>Testar {quantidadeCCs} GERADAS</label>
                <input type="range" name="plan" id="plan" onChange={(ev) => handleChangeRange(ev)} step="10" value={plan}/>
                <p>Preço: <strong style={{fontWeight: '600'}}>R$ {preco}</strong></p>
                <p><span style={{color: disponivel === 'DISPONIVEL' ? '#2ecc71' : '#e74c3c', fontWeight: '600'}}>{disponivel} {disponivel === "INDISPONIVEL" && ' - ESSA QUANTIDADE DE THREADS ESTÁ OCUPADA! TENTE COMPRAR NOVAMENTE EM 1 HORA!'}</span></p>
                <div className="container-buy-plan-buttons">
                    <button onClick={handleBuyPlan}>COMPRAR PLANO</button>
                </div>
                <a href="#" style={{margin: '10px 0px', fontWeight: '600'}}>NÃO TEM MATRIZ DA SUA BIN? COMPRE AQUI!</a>
                <a href="#" style={{marginBottom: '10px', fontWeight: '600'}}>NÃO TEM ESQUEMA? COMPRE AQUI!</a>
                <a href="#" style={{marginBottom: '10px', fontWeight: '600'}} onClick={() => location.href = './config'}>VOLTAR!</a>
                <div className="container-plan-informations">
                    <p style={{fontWeight: '600'}}>Os planos ficam disponiveis por pouco tempo, pois tem muitas pessoas comprando, fique ligado na disponibilidade do plano e compre o mais rápido possível!👍</p>
                    <p>✅Caso ocorra erros na compra seu pix será extornado!</p>
                    <p>⚡Suas geradas serão testadas no prazo de 1 minuto dentro dos nossos servidores!</p>
                    <a href="https://api.whatsapp.com/send?phone=5561992709555" target="_blank"><p>🤝Suporte 24 horas no Whatsapp!</p></a>
                    <p>⚠️Testamos somente <span style={{fontWeight: '600'}}>Visa</span> e <span style={{fontWeight: '600'}}>Mastercard</span>!</p>
                    <p>💢Referência dos melhores grupos da net</p>
                </div>
            </div>

        </div>
        <img class="background" src="./background.jpeg" style={{opacity: '.1'}}/>
        </>
    )
}

export default BuyPlan