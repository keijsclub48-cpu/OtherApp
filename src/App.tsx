import { BrowserRouter as Router } from 'react-router-dom';
import OtherApp from './OtherApp';
import './App.css';

function App() {
  return (
    // Linkコンポーネントが動くようにRouterで囲む
    <Router>
      <div className="other-app-wrapper">
        <OtherApp />
      </div>
    </Router>
  );
}

export default App;