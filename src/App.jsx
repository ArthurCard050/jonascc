import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home.page'
import Login from './pages/Login/Login.page';
import Config from './pages/Config/Config.page'
import LoginContextProvider from './contexts/login.context';
import InstancesContextProvider from './contexts/instances.context';
import ConfigLinkCodingContextProvider from './contexts/configLinksCoding';
import BuyPlan from './pages/BuyPlan/BuyPlan.page';
import BuyPlanContextProvider from './contexts/buyPlan.context';

function App() {
  return (
    <BrowserRouter>
      <LoginContextProvider>
        <InstancesContextProvider>
          <ConfigLinkCodingContextProvider>
            <BuyPlanContextProvider>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/config" element={<Config />} />
                <Route path="/buy-plan" element={<BuyPlan />} />
              </Routes>
            </BuyPlanContextProvider>
          </ConfigLinkCodingContextProvider>
        </InstancesContextProvider>
      </LoginContextProvider>
      
    </BrowserRouter>
  );
}

export default App
