import {
  createContext,
  useEffect,
  useRef,
  useState
} from "react";

export const BuyPlanContext = createContext({
  countLinksDisponiveis: 0,
  handleCountLinksDisponiveis: () => {}
});

const BuyPlanContextProvider = ({ children }) => {
  const [countLinksDisponiveis, setCountLinksDisponiveis] = useState(0);
  const socketRef = useRef(null);

  // Criar WebSocket apenas uma vez
  useEffect(() => {
    socketRef.current = new WebSocket("ws://localhost:3000");

    socketRef.current.onopen = () => {
      console.log("WebSocket conectado");
      handleCountLinksDisponiveis()
    };

    socketRef.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        const countLinks = data.quantidadeDeLinksDisponiveis;
        
        if (countLinks !== undefined) {
          setCountLinksDisponiveis(countLinks);
        }
      } catch (err) {
        console.error("Erro ao processar mensagem do WebSocket:", err);
      }
    };

    socketRef.current.onerror = (err) => {
      console.error("Erro no WebSocket:", err);
    };

    socketRef.current.onclose = () => {
      console.log("WebSocket fechado");
    };

    // Limpar conexão ao desmontar
    return () => {
      if (socketRef.current?.readyState === WebSocket.OPEN) {
        socketRef.current.close();
      }
    };
  }, []);

  function handleCountLinksDisponiveis() {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(
        JSON.stringify({
          type: "verSeTemLinksDisponiveis",
          token: "null",
          payload: "null"
        })
      );
    } else {
      console.warn("WebSocket ainda está conectando ou fechado.");
    }
  }

  return (
    <BuyPlanContext.Provider
      value={{
        countLinksDisponiveis,
        handleCountLinksDisponiveis
      }}
    >
      {children}
    </BuyPlanContext.Provider>
  );
};

export default BuyPlanContextProvider;
