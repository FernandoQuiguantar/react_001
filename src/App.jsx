// src/App.jsx
import './App.css'
import Counter from './components/Counter'
import Card from './components/Card'

function App() {
  const posts = [
    {
      id: 1,
      title: "Quito recibe incentivo económico por conservar sus áreas naturales protegidas",
      subtitle: "Quito recibió USD 194.240,45 como parte de un incentivo internacional que reconoce a las ciudades que cuidan sus bosques, restauran sus ecosistemas y gestionan mejor su territorio.",
      color: "#5148ffff" 
    },
    {
      id: 2,
      title: "Los pasaportes y cédulas se podrán obtener sin turno en Ecuador desde el 1 de diciembre",
      subtitle: "El Registro Civil de Ecuador anunció que los ciudadanos pueden obtener los pasaportes y cédulas sin turno a escala nacional ",
      color: "#ff1f1fff"
    },
    {
      id: 3,
      title: "Nestlé ocupa segundo lugar en mejor reputación del ranking Merco",
      subtitle: "Nestlé se mantiene como la segunda empresa con mejor reputación de Ecuador.",
      color: "#36ad15ff"
    }
  ];

  return (
    <div>
      <Counter />
      <div className="cards-container">
        {posts.map((post) => (
          <Card 
            key={post.id}
            title={post.title}
            subTitle={post.subtitle} 
            color={post.color}
          />
        ))}
      </div>
    </div>
  );
}

export default App;