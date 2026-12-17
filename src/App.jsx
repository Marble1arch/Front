import { useEffect, useState } from 'react'
import './App.css'
import Data from './Data.jsx'
function App() {
  const [Datas, setDatas] = useState([]);
  const [loading, setLoading] = useState("true");
  useEffect(() => {
    async function fetchAPI() {
      const response = await fetch(
        "http://127.0.0.1:8000/api/Data"
      );
      const API = await response.json();
      setDatas(API);
      setLoading(false);
    }
    fetchAPI();
  }, []);
  return (
    <>
     <h1>LIST</h1>
     <div className="body">
      {loading ? (
      <p>Lādējas...</p>
    ) : ( 
      Datas.map((data) => {
        return <Data key={data.id} {...data} />;
      })
    )}
    </div>
    </>
  )
}

export default App