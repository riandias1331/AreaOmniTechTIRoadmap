import axios from 'axios';
import { useEffect, useState } from 'react';

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get('https://localhost:3333/users')
      .then(response => {
        setData(response.data);
      })
      .catch(error => {
        console.error(error);
      });
  }, []);

  return <div>{data ? JSON.stringify(data) : 'Loading...'}</div>;
}

export default App;

////////////////////
// import axios from 'axios';

// const api = axios.create({
//   baseURL: 'http://localhost:5000/api/auth', // URL do backend
// });

// export default api;