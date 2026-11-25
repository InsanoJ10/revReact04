import { useState } from "react";
import s from "./App.module.css";
import { Menu } from "./components/menu";
import alan from "../public/images/alan.jpg";
import img from "../public/images/img.jpg";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import "leaflet-defaulticon-compatibility";

const tiles = {
  mapa: {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  },
  satelite: {
    attribution:
      "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  },
};
function App() {
  const position = [51.505, -0.09];
  const [tipoMapa, setTipoMapa] = useState("mapa");
  return (
    <>
      <Menu />
      <div className={s.wrapHome}>
        <div className={s.section1}>
          <div className={s.wrapImage}>
            <img className={s.imgSection1} src={alan} alt="" />
          </div>
          <div className={s.wrapTexts}>
            <h1 className={s.tituloSection1}>Título de Página</h1>
            <p className={s.textSection1}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda
              quae minus voluptatum nemo neque sit voluptates? Eaque, tenetur
              animi laboriosam laudantium doloribus repellat non reprehenderit
              incidunt cupiditate perspiciatis harum praesentium!
            </p>
            <button className={s.btnSection1}>CLIQUE</button>
          </div>
        </div>

        <div className={s.section2}>
          <iframe
            className={s.vid}
            src="https://www.youtube.com/embed/i14e-0iuyTU?si=gBH1UFj6Vi74L4_x"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>

        <div className={s.section3}>
          <div>
            <img className={s.imgSection3} src={img} alt="" />
          </div>
          <div className={s.wrapTexts2}>
            <h2 className={s.tituloSection3}>Alguma coisa</h2>
            <p className={s.textSection3}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda
              quae minus voluptatum nemo neque sit voluptates? Eaque, tenetur
              animi laboriosam laudantium doloribus repellat non reprehenderit
              incidunt cupiditate perspiciatis harum praesentium!
            </p>
            <p className={s.textSection3}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda
              quae minus voluptatum nemo neque sit voluptates? Eaque, tenetur
              animi laboriosam laudantium doloribus repellat non reprehenderit
              incidunt cupiditate perspiciatis harum praesentium!
            </p>
          </div>
        </div>
        <div className={s.section4}>
          <div className={s.card1}>
            <h2 className={s.tituloSection3}>Alguma coisa</h2>
            <p className={s.textSection3}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda
              quae minus voluptatum nemo neque sit voluptates? Eaque, tenetur
              animi laboriosam laudantium doloribus repellat non reprehenderit
              incidunt cupiditate perspiciatis harum praesentium!
            </p>
          </div>
          <div className={s.card2}>
            <h2 className={s.tituloSection3}>Alguma coisa</h2>
            <p className={s.textSection3}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda
              quae minus voluptatum nemo neque sit voluptates? Eaque, tenetur
              animi laboriosam laudantium doloribus repellat non reprehenderit
              incidunt cupiditate perspiciatis harum praesentium!
            </p>
          </div>
          <div className={s.card3}>
            <h2 className={s.tituloSection3}>Alguma coisa</h2>
            <p className={s.textSection3}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda
              quae minus voluptatum nemo neque sit voluptates? Eaque, tenetur
              animi laboriosam laudantium doloribus repellat non reprehenderit
              incidunt cupiditate perspiciatis harum praesentium!
            </p>
          </div>
        </div>
        <div className={s.map}>
          <div className={s.mapButtons}>
            <button
              className={`${s.mapBtn} ${tipoMapa === "mapa" ? s.mapBtnActive : ""}`}
              onClick={() => setTipoMapa("mapa")}
            >
              Mapa
            </button>
            <button
              className={`${s.mapBtn} ${tipoMapa === "satelite" ? s.mapBtnActive : ""}`}
              onClick={() => setTipoMapa("satelite")}
            >
              Satélite
            </button>
          </div>

          <MapContainer
            className={s.MapContainer}
            style={{ height: "400px", width: "100%" }}
            center={position}
            zoom={13}
            scrollWheelZoom={false}
          >
            <TileLayer
              key={tipoMapa}
              attribution={tiles[tipoMapa].attribution}
              url={tiles[tipoMapa].url}
            />

            <Marker position={position}>
              <Popup>
                A pretty CSS3 popup. <br /> Easily customizable.
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </>
  );
}

export default App;