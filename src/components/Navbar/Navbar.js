import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <img src={logo} alt="Logo MultEduc" className={styles.logo} />
      <ul className={styles.links}>
        <li><Link to="/" className={styles.link}>Home</Link></li>
        <li><Link to="/sobre" className={styles.link}>Sobre</Link></li>
        <li><Link to="/pacotes" className={styles.link}>Pacotes</Link></li>
        <li><Link to="/contato" className={styles.link}>Contato</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;