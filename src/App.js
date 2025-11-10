import logo from './logo.svg';
import './App.css';

import api from './services/api'

function App() {

  const [input, setInput] = useState("")
  const [cep, setCep] = useState({})


  async function clique() {
    if (input === "") {
      alert("Preencha um CEP válido!")
    }
    try {
      const response = await api.get(`${input}/json`)
      setCep(response.data)

      console.log(cep)
    }
    catch {
      alert("A sua busca falhou! Digite um cep válido")
      setInput("")
    }


  }
  return (
    <div className='container'>
      <h1 className='title'>Buscador</h1>

      <div className='containerIput'>
        <input type='text'
        value={input}
        onChange={(e) => setInput(e.target.value)}/>
        <button onClick={clique}>Buscar</button>
      </div>
      <main className="main">
  {cep && cep.cep ? (
    <>
      <h2>CEP: {cep.cep}</h2>
      <span>Rua: {cep.logradouro}</span>
      <span>Bairro: {cep.bairro}</span>
      <span>Cidade: {cep.localidade} / UF: {cep.uf}</span>
    </>
  ) : (
    <p>Digite um CEP para buscar</p>
  )}
</main>
    </div>
  );
}

export default App;
