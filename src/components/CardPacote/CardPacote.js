import styles from './CardPacote.module.css';

function CardPacote({ imagem, titulo, descricao, itens }) {
    return (
        <article className={styles.card}>
            <img src={imagem} alt={titulo} className={styles.imagem} />

            <div className={styles.conteudo}>
                <h2 className={styles.titulo}>{titulo}</h2>
                <p className={styles.descricao}>{descricao}</p>
                
                <ul className={styles.lista}>
                    {itens.map((item, index) => (
                        <li key={index} className={styles.item}>{item}</li>
                    ))}
                </ul>
            </div>
        </article>
    );
}

export default CardPacote;