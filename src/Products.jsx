import s from './Products.module.css'
import monkey from '../public/images/monkey.webp'
import Tilt from 'react-parallax-tilt'
function Products(){
    return(
        <>
        <section className={s.wrapProducts}>
        <Tilt tiltReverse>
            <div className={s.card}>
                <div className={s.wrapImg}>
                    <img className={s.imagem} src={monkey} alt="" />
                </div>
                <div className={s.wrapCardTexts}>
                    <h2 className={s.cardTittle}>TITULO</h2>
                    <p className={s.cardText}>jfajfdjfdjdsfajhklsd</p>
                </div>
            </div>
        </Tilt>
        </section>
        </>
    )
}

export default Products