
import './App.css'
import styled from "styled-components";
import CardProduto from "./components/CardProduto.jsx";

const Container = styled.div`
  min-height: 100vh;
  background: #f4f6f8;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
`;

const Titulo = styled.h1`
  margin-botton: 30px;
  color: #333;
`;

const Grid = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
`;

function App() {
  return (
    <Container>
      <Titulo>🛒 Loja Virtual</Titulo>

      <Grid>
        <CardProduto
          nome="Notebook Gamer"
          preco="4500"
          imagem="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
        />

        <CardProduto
          nome="PC Gamer Montado"
          preco="8000"
          imagem="https://images.unsplash.com/photo-1587202372775-e229f172b9d7"
        />

        <CardProduto
          nome="Placa Mãe Gamer"
          preco="950"
          imagem="https://images.unsplash.com/photo-1518770660439-4636190af475"
        />

      </Grid>
    </Container>
  );
} 

export default App;