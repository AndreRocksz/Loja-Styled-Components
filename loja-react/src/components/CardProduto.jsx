import { useState } from "react";
import styled from "styled-components";

/* Card estilizado */
const Card = styled.div`
  width: 260px;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
  transition: 0.3s;

  &:hover {
    transform: translateY(-5px);
  }
`;

/* Configurações de estilização das imagens */
const Imagem = styled.img`
  width: 100%;
  height: 160px;
  object-fit: cover;
`;

/* Estilização do conteudo */
const Conteudo = styled.div`
  padding: 16px;
`;

/* Estilização do nome do porduto */
const Nome = styled.h2`
  font-size: 18px;
  margin-bottom: 8px;
  color: #222;
`;

/* Estilização do preço */
const Preco = styled.p`
  font-size: 16px;
  color: #666;
  margin-bottom: 15px;
`;

/* Estilização do botão de adicionar ao carrinho */
const Botao = styled.button`
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: bold;
  cursor: pointer;
  background-color: ${(props) =>
    props.adicionado ? "#198754" : "#6c757d"};
  transition: 0.3s;

  &:hover {
    opacity: 0.9;
  }
`;

/* Função de Adicionar e remover item do carrinho */
export default function CardProduto({ nome, preco, imagem }) {
  const [adicionado, setAdicionado] = useState(false);

  const handleClick = () => {
    setAdicionado(!adicionado);
  };

  return (
    <Card>
      <Imagem src={imagem} alt={nome} />

      <Conteudo>
        <Nome>{nome}</Nome>
        <Preco>R$ {preco}</Preco>

        <Botao adicionado={adicionado} onClick={handleClick}>
          {adicionado ? "Adicionado" : "Adicionar ao carrinho"}
        </Botao>
      </Conteudo>
    </Card>
  );
}