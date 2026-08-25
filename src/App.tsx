import { Button } from './components/General/Button/Button';

function App() {
  return (
    <div>
      <Button onClick={() => alert('Funcionou!')}>
        Clique aqui
      </Button>
    </div>
  );
}

export default App