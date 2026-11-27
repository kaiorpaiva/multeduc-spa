import { Link } from "react-router-dom";
import styles from "./Pacotes.module.css";
import CardPacote from "../../components/CardPacote/CardPacote";
import fotoGrupo from "../../assets/fotogrupo.jpeg";
import fotoVip from "../../assets/fotovip.jpeg";
import fotoDomicilio from "../../assets/fotodomicilio.jpeg";

function Pacotes() {
  return (
    <main className={styles.container}>
      <h1 className={styles.titulo}>Nossos Pacotes</h1>
      <p className={styles.texto}>
        Escolha a modalidade de atendimento que mais combina com você.
      </p>

      <div className={styles.grid}>
        <CardPacote
          imagem={fotoGrupo}
          titulo="Na Unidade"
          descricao="Aulas em grupo reduzido na nossa unidade, com acompanhamento próximo do professor."
          itens={[
            "Até 3 alunos por turma",
            "Ensino Fundamental e Médio",
            "Pacotes de 4, 8 ou 12 aulas",
          ]}
        />

        <CardPacote
          imagem={fotoVip}
          titulo="VIP"
          descricao="Aulas individuais, com atenção total do professor."
          itens={[
            "Aulas individuais",
            "Ensino Fundamental e Médio",
            "Pacotes de 4, 8 ou 12 aulas",
          ]}
        />

        <CardPacote
          imagem={fotoDomicilio}
          titulo="Domiciliar"
          descricao="Levamos o professor até o conforto da sua casa, com atenção dedicada."
          itens={[
            "Professor vai até você",
            "Ensino Fundamental e Médio",
            "Pacotes de 4, 8 ou 12 aulas",
          ]}
        />
      </div>

      <p className={styles.aviso}>
        Todos os pacotes estão disponíveis para Ensino Fundamental e Médio, com
        4, 8 ou 12 aulas.{" "}
        <Link to="/contato" className={styles.link}>
          Fale conosco para consultar valores.
        </Link>
      </p>
    </main>
  );
}

export default Pacotes;
