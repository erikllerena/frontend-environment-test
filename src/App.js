import React from "react";
import { BrowserRouter as Router, Switch, Route, Redirect } from "react-router-dom";
import Header from "./components/Header";
import WelcomePage from "./pages/WelcomePage";
import ProveedoresPage from "./pages/ProveedoresPage";
import "./App.css";
import Install from "./components/Install";

function App() {
  return (
    <>
      <Install />
      <Router>
        <div className="app">
          <Header />
          <main>
            <Switch>
              <Route exact path="/" component={WelcomePage} />
              <Route path="/proveedores" component={ProveedoresPage} />
              <Redirect to="/" />
            </Switch>
          </main>
        </div>
      </Router></>
  );
}

export default App;
