import styles from './Sobre.module.css';

function Sobre() {
  return (
    <main className={styles.container}>
      <h1 className={styles.titulo}>Sobre a MultEduc</h1>

      <section className={styles.secao}>
        <h2 className={styles.subtitulo}>Nossa história</h2>
        <p className={styles.texto}>
          A MultEduc foi fundada por Evandro Paiva e Keyla Silva, com o objetivo de
          oferecer um reforço escolar realmente personalizado, em que cada
          aluno é acompanhado de perto e no seu próprio ritmo.
        </p>
      </section>

      <section className={styles.secao}>
        <h2 className={styles.subtitulo}>Nossa missão</h2>
        <p className={styles.texto}>
          Ajudar estudantes do Ensino Fundamental e Médio a superar
          dificuldades, ganhar confiança e alcançar seus objetivos
          escolares.
        </p>
      </section>

      <section className={styles.secao}>
        <h2 className={styles.subtitulo}>Nossa metodologia</h2>
        <p className={styles.texto}>
          Trabalhamos com grupos reduzidos ou atendimento individual,
          identificando as dificuldades de cada aluno e montando um plano
          de estudos sob medida, com professores especializados em cada
          disciplina.
        </p>
      </section>
    </main>
  );
}

export default Sobre;