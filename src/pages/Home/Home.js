import { Link } from 'react-router-dom';
import styles from './Home.module.css';

function Home() {
  return (
    <main className={styles.container}>
      <section className={styles.hero}>
      <h1 className={styles.titulo}>Bem-vindo à MultEduc, aprenda com quem entende você.</h1>
      <p className={styles.texto}>Educação multidisciplinar para fundamental, ensino médio e pré-vestibular. Seja atendido em nossa unidade ou no conforto de sua casa.</p>
      <Link to="/pacotes" className={styles.botao}>
      Conheça nossos pacotes
      </Link>
      </section>

      <section className={styles.diferenciais}>
        <div className={styles.item}>
          <h3 className={styles.itemTitulo}>Turmas reduzidas</h3>
          <p>No máximo 3 alunos por professor nas aulas em grupo.</p>
        </div>
        <div className={styles.item}>
          <h3 className={styles.itemTitulo}>Atendimento VIP</h3>
          <p>Aulas individuais, com foco total nas dificuldades do aluno.</p>
        </div>
        <div className={styles.item}>
          <h3 className={styles.itemTitulo}>Aulas domiciliares</h3>
          <p>O professor vai até a sua casa</p>
        </div>
      </section>
    </main>
  );
}

export default Home;