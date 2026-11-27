import styles from "./Contato.module.css";

function Contato() {
  return (
    <main className={styles.container}>
      <h1 className={styles.titulo}>Contato</h1>
      <p className={styles.texto}>
        Tire suas dúvidas ou agende uma aula experimental!
      </p>

      <ul className={styles.lista}>
        <li className={styles.item}>
          <strong>
            Endereço: Cidade Nova III - Tv. Sn Oito, nº 11 - Coqueiro,
            Ananindeua - PA, 67130-235
          </strong>
        </li>
        <li className={styles.item}>
          <strong>WhatsApp:</strong>{" "}
          <a
            href="https://wa.me/5591984040201"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            (91) 98404-0201
          </a>
        </li>
        <li className={styles.item}>
          <strong>Instagram:</strong>{" "}
          <a
            href="https://instagram.com/multeducpa"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            @multeducpa
          </a>
        </li>
        <li className={styles.item}>
          <strong>Funcionamento: Segunda a Sexta, 14h às 18h</strong>
        </li>
      </ul>
    </main>
  );
}

export default Contato;
