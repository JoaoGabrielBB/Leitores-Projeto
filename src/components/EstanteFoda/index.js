import styled from "styled-components";
import rato from "../../assents/livros/rato.png";
import chapeu from "../../assents/livros/chapeu.png";
import meta from "../../assents/livros/meta.png";
import pele from "../../assents/livros/pele.png";
import metal from "../../assents/livros/metal.png";
import amigo from "../../assents/livros/amigo.png";

// Estilização
const ListaLivros = styled.ul`
  display: flex;
  background-color: #AF6363;
  margin: 0.3em;
  gap: 0.9em;
  padding: 0.5em;
  list-style: none;

`;

const ItemLivro = styled.li`
  flex: 0 0 auto; /* não encolhe */
`;

const CapaLivro = styled.img`
  height: 70px;
  transition: transform 0.1s;


  }
`;

function EstanteFoda() {
  // Array de capas
  const capas = [rato, amigo, chapeu, pele, meta, metal];

  return (
    <ListaLivros>
      {capas.map((capa, index) => (
        <ItemLivro key={index}>
          <CapaLivro src={capa} alt={`Livro ${index + 1}`} />
        </ItemLivro>
      ))}
    </ListaLivros>
  );
}

export default EstanteFoda;
