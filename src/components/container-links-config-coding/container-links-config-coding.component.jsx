import { useEffect, useContext, useState } from 'react'
import './container-links-config-coding.styles.css'
import { ConfigLinkCodingContext } from '../../contexts/configLinksCoding'


function ContainerLinksConfigCoding({viewConfigLinksCoding, handleCloseContainerConfigLinksCoding}){
    const {handleTestarLinkEditLink} = useContext(ConfigLinkCodingContext)
    const [timestamp, setTimestamp] = useState(Date.now());
    const [viewDatasetInput, setViewDatasetInput] = useState('')
    const [configLink, setConfigLink] = useState('')

    const [msgs, setMsgs] = useState('')
    useEffect(() => {
           const interval = setInterval(() => {
                setTimestamp(Date.now()); // Atualiza a imagem a cada 2s
            }, 100);
            return () => clearInterval(interval);  
    }, [])
    

    function handleSaveProduction(){
        //verifica se o link já existe no banco de dados
        setMsgs('Link salvo na produção')
        setTimeout(() => {
            setMsgs('')
        }, 5000)
    }

    function handleSetDatasetvalue(type) {
        setViewDatasetInput(type)
    }

    function handleSelectTypeConfigLink(ev){
        setConfigLink(ev.target.value)        
    }

    function handleSubmitURL_link(ev){
        // alert(ev.target.value)
        //busca link no banco de dados
    }

    return (
        <>
        <div className={`container-links-config-coding ${viewConfigLinksCoding == true ? 'displayFlex' : 'displayNone'}`} style={{display: 'none'}}>
            <select name="select" onChange={(ev) => handleSelectTypeConfigLink(ev)}>
                <option value="" selected>Configuração de link</option>
                <option value="add_link">Adicionar link</option>
                <option value="edit_link">Editar link</option>
            </select>
            {configLink === 'add_link' && (
                <>
                <div className="container-input-url-links-config-coding">
                    <label htmlFor="url">URL do link</label>
                    <input type="text" id="url" name="url" placeholder="https://www.link.com/"/>
                    <button>Adicionar</button>
                </div>
                <div className="container-input-url-links-config-coding">
                    <label htmlFor="dataset">Dataset do Link</label>
                    <input type="text" id="dataset" name="dataset" placeholder='click(input[value="Add To Cart"]);preencher(input[id="email"])'/>
                </div>
                <div className="container-link-screen">
                    <img
                        src={`http://localhost:3001/inactiveLinks/1.png?t=${timestamp}`}
                        alt="Screenshot"
                        style={{ width: '80%', border: '1px solid #ccc' }}
                    />
                    <div className="container-buttons-actions-link-config-coding">
                        <button>Add espera por tag</button>
                        <button>Add espera por tempo</button>
                        <button>Add Click Com QuerySelectorAll</button>
                        <button>Add Preencher Com QuerySelectorAll</button>
                    </div>
                </div>
                {viewDatasetInput && (
                    <div className="container-dataset-id-and-value">
                        <label htmlFor="dataset">Substitua o seletor pelo seletor do campo</label>
                        <div style={{display: 'flex', flexDirection: 'row'}}>
                            <input type="text" id="dataset" name="dataset" placeholder='preencher(input[id="email"])' value={`preencher(seletor)`}/>
                            {viewDatasetInput === 'add click' ? null : <input type="text" id="value" name="value" placeholder='value=123@gmail.com'/>}
                            <button>Add</button>
                        </div>
                    </div>
                )}
                <div className="container-config-links-coding-msg">
                    {msgs && <p>{msgs}</p>}
                </div>
                <div className="container-buttons-links-config-coding">
                    <button>Testar</button>
                    <button onClick={handleSaveProduction}>Salvar na produção</button>
                </div>
                </>
            )}
            {configLink === 'edit_link' && (
                <>
                <div className="container-input-url-links-config-coding">
                    <label htmlFor="url">URL do link a ser editado</label>
                    <input type="text" id="url" name="url" placeholder="Digite o começo do site ou a url completa" onChange={(ev) => handleSubmitURL_link(ev)}/>
                    
                </div>
                <div className="container-input-url-links-config-coding">
                    <label htmlFor="dataset">Dataset do Link</label>
                    <input type="text" id="dataset" name="dataset" placeholder='click(input[value="Add To Cart"]);preencher(input[id="email"])'/>
                </div>
                <div className="container-link-screen">
                    <div className="container-screen-link">
                        <img
                            src={`http://localhost:3001/inactiveLinks/1.png?t=${timestamp}`}
                            alt="Screenshot"
                            style={{ width: '80%', border: '1px solid #ccc' }}
                        />
                    </div>
                    <div className="container-buttons-actions-link-config-coding">
                        <button onClick={() => handleSetDatasetvalue('add espera por tag')}>Add espera por tag</button>
                        <button onClick={() => handleSetDatasetvalue('add espera por tempo')}>Add espera por tempo</button>
                        <button onClick={() => handleSetDatasetvalue('add click com querySelectorAll')}>Add Click Com QuerySelectorAll</button>
                        <button onClick={() => handleSetDatasetvalue('add preencher com querySelectorAll')}>Add Preencher Com QuerySelectorAll</button>
                    </div>
                </div>
                {viewDatasetInput && (
                    <div className="container-dataset-id-and-value">
                        <label htmlFor="dataset">Substitua o seletor pelo seletor do campo no html <span style={{fontWeight: 600}}>seletor/valor/index</span></label>
                        <div style={{display: 'flex', flexDirection: 'row'}}>
                            <input type="text" id="dataset" name="dataset" placeholder='preencher(input[id="email"])' value={`preencher(seletor)`}/>
                            <input type="text" id="value" name="value" placeholder='value=123@gmail.com' value="value="/>
                            <input type="text" id="index" name="index" placeholder='5'/>
                            <button>Add</button>
                        </div>
                    </div>
                )}
                <div className="container-config-links-coding-msg">
                    {msgs && <p>{msgs}</p>}
                </div>
                <div className="container-buttons-links-config-coding">
                    <button onClick={handleTestarLinkEditLink}>Testar</button>
                    <button onClick={handleSaveProduction}>Salvar na produção</button>
                </div>
                </>
            )}
        </div>
        <div className={`container-close-config-links ${viewConfigLinksCoding == true ? 'displayFlex' : 'displayNone'}`} onClick={handleCloseContainerConfigLinksCoding}></div>
        </>
    )
}

export default ContainerLinksConfigCoding