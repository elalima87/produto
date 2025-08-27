import { AiFillCloseCircle } from 'react-icons/ai';
import './Produto.css';

const Produto = (props) => {
    return (
        <div className="produto">
            <AiFillCloseCircle size={25} className="deletar" onClick={() => props.aoDeletar(props.id)} />               


            <div className='cabecalho' style={{ backgroundColor: '#DB6EBF' }}>
                <h4>{props.nome}</h4>
            </div>
            <div className='rodape'>
                <h4>Preço: {props.preco}</h4>
                <h4>EAN: {props.ean}</h4>
            </div>
        </div >

    );
}

export default Produto;