import "./assets/css/index.css";

import { Router } from "./router/Router";

import { MyAccountProvider } from "./context/AccountContext";

export const App = () => {
  return (
    <MyAccountProvider>
      <Router />
    </MyAccountProvider>
  );
};
