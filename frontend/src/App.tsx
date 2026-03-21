import * as React from 'react';
import { BrowserRouter, Route, Switch } from "react-router-dom";
import './App.css';
import Home from './pages/index';
import Project from './pages/Project';
import Application from './pages/Application';
import Order from './pages/Order';
import SignIn from './pages/signin';
import SignUp from "./pages/signup";
import Account from './pages/Account';

function App() {
  return (
    <BrowserRouter>
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/project" component={Project} />
          <Route path="/application" component={Application} />
          <Route path="/order" component={Order} />
          <Route path="/signin" component={SignIn} />
          <Route path="/signup" component={SignUp} />
          <Route path="/account" component={Account} />
        </Switch>
    </BrowserRouter>
  );
}

export default App;
