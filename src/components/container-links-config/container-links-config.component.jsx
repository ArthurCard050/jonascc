import { FaSearch, FaEye, FaChevronRight, FaChevronLeft } from "react-icons/fa";

function ContainerLinksConfig({viewConfigLinks, handleCloseConfigLinks}){
    return (<>
        <div className={`container-config-links ${viewConfigLinks == true ? 'displayFlex' : 'displayNone'}`}>
            <p>Mais configurações dos Links</p>
            <div className="container-options-to-search">
                <div className="container-checkbox">
                    <input type="checkbox" name="search_per_link" id="search_per_link" />
                    <label htmlFor="search_per_link">Pesquisar por link</label>
                </div>
                <div className="container-checkbox">
                    <input type="checkbox" name="search_per_gateway" id="search_per_gateway" />
                    <label htmlFor="search_per_gateway">Pesquisar por gateway</label>
                </div>
                <div className="container-checkbox">
                    <input type="checkbox" name="search_per_check" id="search_per_check" />
                    <label htmlFor="search_per_check">Pesquisar por tipo de check</label>
                </div>
                <div className="container-checkbox">
                    <input type="checkbox" name="search_per_plataform" id="search_per_plataform" />
                    <label htmlFor="search_per_plataform">Pesquisar por plataforma</label>
                </div>
                <div className="container-checkbox">
                    <input type="checkbox" name="search_per_type_site" id="search_per_type_site" />
                    <label htmlFor="search_per_type_site">Pesquisar por tipo de site</label>
                </div>
            </div>
            <div className="container-input-search">
                <FaSearch style={{position: 'absolute', top: '15px', left: '15px'}}/>
                <input type="text" name="search" id="search" placeholder="Digite o que você quer pesquisar"/>
                <button style={{position: 'absolute', right: '15px', top: '10px'}}>Adicionar Link</button>
            </div>
            <div className="container-info-links">
                <div className="name-columns">
                    <div className="column">URL</div>
                    <div className="column">Gateway</div>
                    <div className="column">Tipo de check</div>
                    <div className="column">Plataforma</div>
                    <div className="column">Tipo de site</div>
                    <div className="column">Tempo de descanso</div>
                    <div className="column">Action</div>
                </div>
                <div className="value-columns">
                    <div className="value">https://essexflorist.net...<a href="#" target="_blank"><FaEye/></a> </div>
                    <div className="value">Authorize.net</div>
                    <div className="value">
                        <select name="type_check">
                            <option value="CVV_INVALID">CVV INVALID</option>
                            <option value="AVS" selected>AVS</option>
                            <option value="valor3">DEBITANDO</option>
                        </select>
                    </div>
                    <div className="value">
                        <select name="plataform">
                            <option value="jotform">JotForm</option>
                            <option value="wordpress" selected>Wordpress</option>
                        </select>
                    </div>
                    <div className="value">
                        <select name="tipo_de_site">
                            <option value="donate">Donate</option>
                            <option value="formulario" selected>formulario</option>
                            <option value="ecommerce">ecommerce</option>
                        </select>
                    </div>
                    <div className="value">
                        59:32
                    </div>
                    <div className="value"><button>Deletar</button><button>Salvar</button></div>
                </div>
                
                <div className="container-pagination">
                    <button><FaChevronLeft/></button>
                    <button><FaChevronRight/></button>
                </div>
            </div>
        </div>
        <div className={`container-close-config-links ${viewConfigLinks == true ? 'displayFlex' : 'displayNone'}`} onClick={handleCloseConfigLinks}></div>
    </>)
}

export default ContainerLinksConfig