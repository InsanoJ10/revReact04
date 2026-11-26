import s from './card.module.css'
import m from '../public/monkey.webp'
import Tilt from "react-parallax-tilt";
export const Card = () =>{
    return(
        <Tilt tiltReverse>
          <div className={s.card}>
            <div className={s.wrapImg}>
              <img className={s.imagem} src={m} alt="" />
            </div>
            <div className={s.wrapCardTexts}>
              <h2 className={s.cardTittle}>TITULO</h2>
              <p className={s.cardText}>jfajfdjfdjdsfajhklsd</p>
            </div>
          </div>
        </Tilt>
    )
}

