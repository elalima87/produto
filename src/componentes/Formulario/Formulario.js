import React from 'react'
import { useState } from 'react'
import Botao from '../Botao'
import CampoTexto from '../CampoTexto/CampoTexto'
import './Formulario.css'


// criar um formulario com um campo texto para digitar nome do produto , um campo texto para digitar o preço do produto e um campo de EAN e um botão para enviar o formulário
const Formulario = (props) => {

    const [nome, setNomeProduto] =  useState('')
    const [preco, setPrecoProduto] = useState('')
    const [ean, setEANProduto] = useState('')
    const aoSalvar = (evento) => {
        evento.preventDefault();
        props.aoProdutoCadastrado({
            nome: nome,
            preco: preco,
            ean: ean
        });
        setNomeProduto('')
        setPrecoProduto('')
        setEANProduto('')
    }

    return (
        <section className="formulario">
            <form onSubmit={aoSalvar}>

                <h1>Formulário de Produto</h1>
                <CampoTexto
                    obrigatorio={true}
                    label="Produto"
                    placeholder="Nome do produto"
                    valor={nome}
                    aoAlterado={valor => setNomeProduto(valor)}
                />
                <CampoTexto
                    obrigatorio={true}
                    label="Preço"
                    placeholder="Preço do produto"
                    valor={preco}
                    aoAlterado={valor => setPrecoProduto(valor)}
                />
                <CampoTexto
                    obrigatorio={true}
                    label="EAN"
                    placeholder="EAN do produto"
                    valor={ean}
                    aoAlterado={valor => setEANProduto(valor)}
                />



                <Botao>
                    Criar Produto
                </Botao>


            </form>
        </section >
    );
}

export default Formulario;






