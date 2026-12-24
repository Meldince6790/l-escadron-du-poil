import kida from '../assets/Kida.webp'
import kira from '../assets/Kira.webp'
import lucky from '../assets/Lucky.webp'
import soquette from '../assets/Soquette.webp'
import './Galerie.css'

const portraits = [
  {
    nom: 'Kida',
    photo: kida,
    alt: "Kida, chien au pelage blanc, allongé dans l'herbe",
  },
  {
    nom: 'Kira',
    photo: kira,
    alt: 'Kira, chat blanc et gris, en boule sur un plaid gris',
  },
  {
    nom: 'Lucky',
    photo: lucky,
    alt: 'Lucky, chien noir et feu au harnais rouge, couché près d’une fenêtre',
  },
  {
    nom: 'Soquette',
    photo: soquette,
    alt: 'Soquette, chat tigré et blanc, les pattes croisées sur un coussin vert',
  },
]

function Galerie() {
  return (
    <section className="galerie page">
      <h1 className="page-title">Galerie</h1>
      <p className="page-intro">
        Quelques compagnons déjà choyés à domicile. D'autres portraits
        viendront bientôt enrichir cet espace.
      </p>

      <ul className="galerie__grid">
        {portraits.map(({ nom, photo, alt }) => (
          <li key={nom}>
            <figure>
              <img src={photo} alt={alt} loading="lazy" />
              <figcaption>{nom}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Galerie
