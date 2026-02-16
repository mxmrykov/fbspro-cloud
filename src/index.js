import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import Routing from './Routing';
import { BrowserRouter } from "react-router-dom"
import "./ui/css/index.css"
import "./ui/css/auth.css";
import "./ui/css/logo.css"
import 'animate.css';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Routing />
  </BrowserRouter>
);

reportWebVitals();
