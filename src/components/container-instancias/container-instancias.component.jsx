import './container-instancias.styles.css'
import { CiEdit } from "react-icons/ci";
import { AiOutlineCaretDown } from "react-icons/ai";
import ContainerLives from '../container-lives/container-lives.component';
import { useContext, useEffect, useRef, useState } from 'react';
import ContainerCarregadas from '../container-carregadas/container-carregadas.component';
import ContainerDies from '../container-dies/container-dies.component';
import { InstancesContext } from '../../contexts/instances.context';
import PreLoaderInstances from '../pre-loader-instances/pre-loader-instances.component';

function gerarNumerosDe000a999() {
  const numeros = [];
  for (let i = 0; i <= 999; i++) {
    numeros.push(i.toString().padStart(3, '0'));
  }
  return numeros;
}


function ContainerInstancias({viewInstances, handleCloseInstances}){
    const {instances} = useContext(InstancesContext)

    const [ver, setVer] = useState(null)
    const [instancias, setInstancias] = useState([])
    const [idInstance, setIdInstance] = useState([])
    const [errors, setErrors] = useState(null)
    const [ccsList, setCcsList] = useState([])

    const refCCs = useRef(null)

    const refCheckCvv = useRef(null)

    const refCheckAVS = useRef(null)

    const refcheckPerLink = useRef(null)

    const refCheckDebitando = useRef(null)

    const refCheckCvvInvalid = useRef(null)

    const refCvvFinder = useRef(null)

    const handleVerInfo = (value, id) => {
        setIdInstance(id)
        if(value === 'lives'){
            setVer('lives')
        }
        else if(value === 'carregadas'){
            setVer('carregadas')
        }
        else if(value === 'dies'){
            setVer('dies')
        }
        if(value === ver){
            setVer(null)
        }
    }

    const handleIniciarChecker = () => {
        if(!refCCs.current.value){
            return setErrors('Adicione pelomenos uma cc na textarea!')
        }
        if(refcheckPerLink.current.value < 0 || refcheckPerLink.current.value > 3 || refcheckPerLink.current.value == ''){
            return setErrors('Check per Link deve ser maior que 0 e menor ou igual a 3')
        }
        if(refCvvFinder.current.checked === true && refCheckCvv.current.checked === false){
            return setErrors('O Check cvv deve estár marcado para findar cvv')
        }
        if(refCvvFinder.current.checked == true){
            // refCheckCvvInvalid.current.checked = false
            refCheckCvvInvalid.current.checked = false
            refCheckDebitando.current.checked = false
        }

        refCCs.current.value
        //Adiciona 
    }

    const handleCheckCheckboxCvvFinder = (ev) => {
        if(refCCs.current.value.length > 0){
            if(ev.target.checked === false){
                refCCs.current.value = '' 
            }
            if(ev.target.checked === true){
                if(!refCCs.current.value){
                    ev.target.checked = false
                    return setErrors('Adicione somente uma cc que eu gero o cvv para você!')
                }
                if(refCCs.current.value.length > 0){
                    let cc = refCCs.current.value

                    if(cc.split('|')[3]){
                        let separador = cc.split('|')
                        let numero = separador[0]
                        let mes = separador[1]
                        let ano = separador[2]
                        
                        cc = `${numero}|${mes}|${ano}`
                    }
                    let ccsWithCvv = []
                    let arrCvvs = gerarNumerosDe000a999()

                    arrCvvs.map((cvv) => {
                        ccsWithCvv.push(cc+'|'+cvv)
                    })
                    refCCs.current.value = ccsWithCvv.join('\n').replaceAll('||', '|')
                    setCcsList(ccsWithCvv)
                    ccsWithCvv = []
                }
            }

            if(ev.target.checked && refCCs.current.value != ''){
                refCheckCvv.current.checked = true
                refCheckAVS.current.checked = true
                refcheckPerLink.current.value = 1
            }else{
                refcheckPerLink.current.value = 3
                refCheckCvv.current.checked = false
            }
        }
        
        
    }



    useEffect(() => {
        // const instanciasTest = [
        //     {id: 1, aprovadas: '12', carregadas: '434', reprovadas: '0', progress: '50', date: '12/12/2025 09:32', status: 'null', new: true, nome_instancia: 'gerada'},
        //     {id: 2, aprovadas: '0', carregadas: '999', reprovadas: '0', progress: '10', date: '12/12/2025 09:32', status: 'expired card', new: false, nome_instancia: 'gerada'},
        //     {id: 3, aprovadas: '4', carregadas: '954', reprovadas: '0', progress: '90', date: '12/12/2025 09:32', status: 'card invalid', new: false, nome_instancia: 'gerada'},
        //     {id: 4, aprovadas: '5', carregadas: '349', reprovadas: '0', progress: '10', date: '12/12/2025 09:32', status: 'declined', new: false, nome_instancia: 'gerada'},
        //     {id: 5, aprovadas: '6', carregadas: '999', reprovadas: '0', progress: '10', date: '12/12/2025 09:32', status: 'expired card', new: false, nome_instancia: 'gerada'},
        //     {id: 6, aprovadas: '7', carregadas: '999', reprovadas: '0', progress: '10', date: '12/12/2025 09:32', status: 'expired card', new: false, nome_instancia: 'gerada'},
        //     {id: 7, aprovadas: '8', carregadas: '999', reprovadas: '0', progress: '10', date: '12/12/2025 09:32', status: 'expired card', new: false, nome_instancia: 'gerada'},
        //     {id: 8, aprovadas: '9', carregadas: '999', reprovadas: '0', progress: '10', date: '12/12/2025 09:32', status: 'expired card', new: false, nome_instancia: 'gerada'},
        // ]
        
        const newInstance = instances.map((item) => {
            let id = item.id
            let instance_id = item.instance_id
            let carregadas = item.carregadas
            let aprovadas = item.lives
            let reprovadas = item.dies
            let date = (new Date(item.data_hour)).toLocaleString()
            let progress = ((aprovadas + reprovadas) / carregadas * 100).toFixed(2)
            let status = item.status
            let neww = reprovadas >= 3 || aprovadas >= 3 ? false : true;
            let nome_instancia = item.nome_instancia
            return {id, carregadas, aprovadas, reprovadas, date, progress, status, new: neww, nome_instancia, instance_id}
        })

        setInstancias(newInstance)

        setTimeout(() => {
            setErrors(null)
        }, 10000)

    }, [errors, instances])

    return (
        <>
            <div className={`container-instancias ${viewInstances == true ? 'displayFlex' : 'displayNone'}`} style={{display: 'none'}}>
                <p>INSTÂNCIAS - <strong>Adicione sua lista abaixo</strong></p>
                <div className="container-carregar-ccs">
                    <textarea name="ccs" id="ccs" className="ccs" ref={refCCs} placeholder="Maximo 1000 ccs: 4242424242424242|12|2029|000" onChange={(ev) => setCcsList(ev.target.value.split('\n'))}></textarea>
                    <div className="container-checkboxs-check-options">
                        <div className="checkbox">
                            <input type="checkbox" name="cvv_finder" id="cvv_finder" ref={refCvvFinder} onClick={(ev) => handleCheckCheckboxCvvFinder(ev)}/>
                            <label htmlFor="cvv_finder">Cvv finder</label>
                        </div>
                        <div className="checkbox">
                            <input type="checkbox" name="checkCvvSpecified" id="checkCvvSpecified" ref={refCheckCvv}/>
                            <label htmlFor="checkCvvSpecified">Check Cvv</label>
                        </div>
                        <div className="checkbox">
                            <input type="checkbox" name="checkAVS" id="checkAVS" ref={refCheckAVS} />
                            <label htmlFor="checkAVS">AVS mismatch</label>
                        </div>
                        <div className="checkbox">
                            <input type="checkbox" name="checkCvvInvalid" id="checkCvvInvalid" ref={refCheckCvvInvalid}/>
                            <label htmlFor="checkCvvInvalid">CVV INVALID</label>
                        </div>
                        <div className="checkbox">
                            <input type="checkbox" name="debitando" id="debitando" ref={refCheckDebitando}/>
                            <label htmlFor="debitando">Debitando</label>
                        </div>
                        {/* <div className="container-check-options">
                            <label htmlFor="check_per_link">Check per link: </label>
                            <input type="number" name="check_per_link" id="check_per_link" ref={refcheckPerLink}/>
                        </div> */}
                    </div>
                    {errors != null && <div className="container-msg-error">
                        <p>{errors}</p>
                    </div>}
                    <div className="container-carregadas">
                        <p>Carregadas: <span>{ccsList.length} | </span></p>
                        <a href="./buy-plan"><p> Plano: <span>100</span></p></a>
                    </div>
                    
                    <div className="container-buttons-ccs">
                        <button onClick={handleIniciarChecker}>INICIAR</button>
                    </div>
                </div>
                {instancias.length > 0 ? instancias.map((valuee) => {
                    return (
                        <div className="instancia" key={valuee.instance_id} style={{boxShadow: valuee.new ? 'rgba(6, 24, 44, 0.4) 0px 0px 0px 2px, rgba(6, 24, 44, 0.65) 0px 4px 6px -1px, rgba(255, 255, 255, 0.08) 0px 1px 0px inset' : 'rgba(99, 99, 99, 0.2) 0px 2px 8px 0px'}}>
                            <div className="nome-instancia">
                                {valuee.nome_instancia} #{valuee.instance_id}
                                <button><CiEdit /></button>
                            </div>
                            <div className="container-input-uuid-instancia">
                                <p>ID da instancia</p>
                                <input type="text" name="instance_id" id="instance_id" value={valuee.id} disabled/>
                            </div>
                            <div className="container-counts">
                                <p className="aprovadas-p">Aprovadas: <span>{valuee.aprovadas}</span></p>
                                <p className="carregadas-p">Carregadas: <span>{valuee.carregadas}</span></p>
                                <p className="reprovadas-p">Reprovadas: <span>{valuee.reprovadas}</span></p>
                                <p className="carregadas-p">Status: {valuee.status == 'null' ? <img class="img-loading" src="./loading.gif" alt="Loading" /> : valuee.status}</p>
                                <p className="reprovadas-p">Data/Hora: <span>{valuee.date}</span></p>
                            </div>
                            <div className="container-buttons-see-informations">
                                <button className="ver-lives" onClick={() => handleVerInfo('lives', valuee.id)}>VER LIVES</button>
                                <button className="ver-carregadas" onClick={() => handleVerInfo('carregadas', valuee.id)}>VER CARREGADAS</button>
                                <button className="ver-dies" onClick={() => handleVerInfo('dies', valuee.id)}>VER DIES</button>
                            </div>
                            <div className="container-cetas-buttons">
                                {idInstance === valuee.id ? ver === 'lives' ? <AiOutlineCaretDown style={{right: '700px', top: '105px'}}/> : null : null}
                                {idInstance === valuee.id ? ver === 'carregadas' ? <AiOutlineCaretDown style={{right: '550px', top: '105px'}}/> : null : null}
                                {idInstance === valuee.id ? ver === 'dies' ? <AiOutlineCaretDown style={{right: '400px', top: '105px'}}/> : null : null}
                            </div>
                            {idInstance === valuee.id ? ver === 'lives' && <ContainerLives /> : null}
                            {idInstance === valuee.id ? ver === 'carregadas' && <ContainerCarregadas /> : null}
                            {idInstance === valuee.id ? ver === 'dies' && <ContainerDies /> : null}
                            <div className="progressbar" style={{width: `${valuee.progress}%`}}><p>{valuee.progress}%</p></div>
                            <div className="container-delete-instance">
                                <button>Deletar instancia</button>
                            </div>
                        </div>
                    )
                }) : <PreLoaderInstances />}
                
               
            </div>
            <div className={`container-close-instancias ${viewInstances == true ? 'displayFlex' : 'displayNone'}`} onClick={handleCloseInstances}></div>
        </>
    )
}

export default ContainerInstancias