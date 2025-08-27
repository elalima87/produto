import Produto from '../Produto/Produto';
import './ListaProdutos.css';

const ListaProdutos = (props) => {
    return (
            <section className="listaProdutos" style={{ backgroundColor: '#fae9f5' }}>
            <h3>Lista de Produtos</h3>
            <div className="produtos">
                {props.produtos.map((produto, index) => (
                    <Produto
                        key={produto.id}
                        id={produto.id}
                        nome={produto.nome}
                        preco={produto.preco}
                        ean={produto.ean}
                        aoDeletar={props.aoDeletar}
                    />
                ))}
            </div>
        </section>
    );
}

export default ListaProdutos;