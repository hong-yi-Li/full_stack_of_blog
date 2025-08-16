import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Landing from './landingpage/Landing';
import MainPage from './mainpage/MainPage';
import Profile from './profilepage/Profile'


const App = () => {
  return (
    <Router>
      <Switch>
        <Route path="/" exact component={Landing} />
        <Route
          path="/main"
          component={MainPage}
        />
        <Route
          path="/profile"
          component={Profile}
        />
      </Switch>
    </Router>
  );
};

export default App;