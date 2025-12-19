import { useState } from "react"
import styles from './Formulario.module.css'


const Formulario = () => {
    const [peso, setPeso] = useState(0);
    const [altura, setAltura] = useState(0);

    const renderizaResultado = () => {

        if (peso > 0 && altura > 0) {
            const calculo = peso / (altura * altura);
            const media = calculo.toFixed(2);

            return (
                <div className={styles.resultado}>
                    <p>Seu IMC é: <strong>{media}</strong></p>
                </div>
            );
        }

        return <p className={styles.resultado}>Digite seu peso e altura para cálcular.</p>;
    }

    return (
        <div className="container">
            <header className={styles.header}>
                <form>
                    <input  className={styles.peso} type="number" placeholder="Peso (ex: 75 kg)" onChange={e => setPeso(parseFloat(e.target.value))} />
                    <input  className={styles.altura} type="number" placeholder="Altura (ex: 1.75 m)" onChange={e => setAltura(parseFloat(e.target.value))} />
                    {renderizaResultado()}
                </form>
            <div>
                <img className={styles.tabela} src={'https://patient.boehringer-ingelheim.com/br/abracar-a-vida/sites/default/files/2025-10/tabela-imc.png'} alt="" />
            </div>
            </header>
        </div>
    )
}

export default Formulario;