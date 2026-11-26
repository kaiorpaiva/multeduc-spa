import { Link } from 'react-router-dom';
import styles from './Rodape.module.css';

function Rodape() {
  return (
    <footer className={styles.rodape}>
      
      <ul className={styles.links}>
        <li><Link to="/" className={styles.link}>Home</Link></li>
        <li><Link to="/sobre" className={styles.link}>Sobre</Link></li>
        <li><Link to="/pacotes" className={styles.link}>Pacotes</Link></li>
        <li><Link to="/contato" className={styles.link}>Contato</Link></li>
      <p className={styles.copy}>© 2026 MultEduc — Todos os direitos reservados</p>
      </ul>
    </footer>
  );
}

export default Rodape;