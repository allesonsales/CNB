import { useState } from "react";
import styles from "./style.module.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const [registro, setRegistro] = useState<string | null>(null);
  const [clicar, setClicar] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const navigate = useNavigate();

  function delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function handleSubmit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();

    setClicar(true);
    if (!registro) {
      return;
    }
    setLoading(true);

    await delay(5000);

    setLoading(false);
    setClicar(false);

    navigate(`/consulta/${registro}`);
  }

  return (
    <>
      <main className={styles.main}>
        <img
          src="/cnb.png"
          className={styles.img}
          alt="Cadastro Nacional de Bicicletas"
        />
        <form>
          {loading && (
            <span className={`material-symbols-outlined ${styles.spinner}`}>
              progress_activity
            </span>
          )}
          <div className={styles.inputContainer}>
            <label htmlFor="registro">Número de registro da bicicleta:</label>
            <input
              type="text"
              name="registro"
              max={6}
              maxLength={6}
              onChange={(e) => setRegistro(e.target.value)}
            />
            {clicar && !registro && (
              <span className={styles.alerta}>
                Digite um número de registro válido!
              </span>
            )}
          </div>
        </form>
        <div className={styles.bottomContainer}>
          <button
            className={loading ? styles.desativado : ""}
            onClick={handleSubmit}
          >
            Consultar
          </button>
          <a href="#">Criar uma conta no CNB</a>
        </div>
      </main>
    </>
  );
}

export default Home;
