import { Link } from 'react-router-dom';
import styles from './Pacotes.module.css';

function Pacotes() {
  return (
    <main className={styles.container}>
      <h1 className={styles.titulo}>Nossos Pacotes</h1>
      <p className={styles.texto}>
        Escolha a modalidade de atendimento que mais combina com você.
      </p>
      
      <div className={styles.grid}>
      </div>

      <p className={styles.aviso}>
        Todos os pacotes estão disponíveis para Ensino Fundamental e Médio,
        com 4, 8 ou 12 aulas.{' '}
        <Link to="/contato" className={styles.link}>
          Fale conosco para consultar valores.
        </Link>
      </p>
    </main>
  );
}

export default Pacotes;