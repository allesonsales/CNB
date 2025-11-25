import { Link, useParams } from "react-router-dom";

import styles from "./styles.module.css";
import styleHome from "../home/style.module.css";

function Consulta() {
  const params = useParams();
  const registro = params.registro;

  let tipo = null;

  if (registro === "111111") {
    tipo = "autenticada";
  } else if (registro === "222222") {
    tipo = "roubada";
  } else {
    tipo = "Não encontrado";
  }
  return (
    <>
      <main>
        <nav className={styles.nav}>
          <Link to={`/`}>
            <i className="fa-solid fa-circle-left"></i>
          </Link>
          <img src="/cnb.png" alt="" />
        </nav>
        {tipo != "Não encontrado" && (
          <section className={styles.section}>
            <div className={styles.registro}>
              <h2>{registro}</h2>
              <img src="/qr.png" alt="" />
            </div>

            <div className={styles.statusBike}>
              <i
                className={` ${styles.emoji} ${
                  tipo === "autenticada"
                    ? `fa-regular fa-face-laugh-beam ${styles.autenticada}`
                    : `fa-solid fa-triangle-exclamation ${styles.roubada} `
                }`}
              ></i>

              <div className={styles.dadosBike}>
                <span>
                  <b>Status:</b>
                  {tipo === "autenticada" ? `Autenticada` : `Roubada`}
                </span>
                <span>
                  <b>Marca:</b>
                  Caloi
                </span>
                <span>
                  <b>Tamanho:</b>
                  29
                </span>
                <span>
                  <b>Proprietário:</b>
                  Fulano de Tal
                </span>
                <span>
                  <b>Data do registro:</b>
                  15/11/2025 às 9h42
                </span>
                <span>
                  <b>Antigo dono:</b>
                  Ciclano da silva
                </span>
              </div>
            </div>
          </section>
        )}
        {tipo == "Não encontrado" && (
          <>
            <div className={styles.naoEncontradoContainer}>
              <span
                className={`material-symbols-outlined ${styles.emoji} ${styles.emojiAnimado}`}
              >
                search
              </span>
              <h3 className={styles.naoEncontrado}>
                Não encontramos nenhuma bike com esse registro
              </h3>
              <span>
                Isso significa que você pode cadastrar essa bike! {`:)`}
              </span>
              <button>Cadastrar</button>
            </div>
          </>
        )}
        <div className={styleHome.bottomContainer}>
          <button>
            <Link to={"/"}>Nova consulta</Link>
          </button>
          <a href="#">Criar uma conta no CNB</a>
        </div>
      </main>
    </>
  );
}

export default Consulta;
