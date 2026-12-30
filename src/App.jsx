import {useEffect} from 'react';
import {useDispatch, useSelector } from 'react-redux';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import {clearCircuitSuccess} from './redux/slices/circuitSlice';
import './App.css';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './layouts/MainLayout';
import Auth from './features/Auth';
import ForgotPassword from './features/ForgotPassword';
import ResetPassword from './features/ResetPassword';
import Home from './features/Home';
import Generator from './features/Generator';
import Guide from './features/Guide';
import Circuits from './features/Circuits';
import Notes from './features/Notes';
import Settings from './features/Settings';
// import UnderConstruction from './components/UnderConstruction';

function App() {
  const { theme, showHome, showGenerator } = useSelector((state) => state.app);
  const { activeUser } = useSelector((state) => state.user);
  const {circuitSuccess} = useSelector((state)=> state.circuit);
  const dispatch = useDispatch();

  useEffect(()=> {
    if(!circuitSuccess) return;
    if(circuitSuccess) {
      setTimeout(()=> {
        dispatch(clearCircuitSuccess());
      }, 2000)
    }
  },[circuitSuccess, dispatch])

  return (
    <div className='app' data-theme={theme}>
      <Router>
        <Routes>
          <Route
            path='/'
            element={
              activeUser ? (
                <ProtectedRoute
                  element={
                    showHome ? (
                      <MainLayout children={<Home />} />
                    ) : !showHome && showGenerator ? (
                      <MainLayout children={<Generator />} />
                    ) : (
                      !showHome &&
                      !showGenerator && <MainLayout children={<Guide />} />
                    )
                  }
                />
              ) : (
                <MainLayout children={<Auth />} />
              )
            }
          />
          <Route
            path='/forgot'
            element={<MainLayout children={<ForgotPassword />} />}
          />
          <Route
            path='/reset-password/:id'
            element={<MainLayout children={<ResetPassword />} />}
          />
          {showHome && (
            <Route
              path='/generator'
              element={
                <ProtectedRoute
                  element={<MainLayout children={<Generator />} />}
                />
              }
            />
          )}
          {(showHome || showGenerator) && (
            <Route
              path='/guides'
              element={
                <ProtectedRoute element={<MainLayout children={<Guide />} />} />
              }
            />
          )}
          <Route
            path='/circuits'
            element={
              <ProtectedRoute
                element={<MainLayout children={<Circuits />} />}
              />
            }
          />
          <Route
            path='/notes'
            element={
              <ProtectedRoute element={<MainLayout children={<Notes />} />} />
            }
          />
          <Route
            path='/settings'
            element={
              <ProtectedRoute
                element={<MainLayout children={<Settings />} />}
              />
            }
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
