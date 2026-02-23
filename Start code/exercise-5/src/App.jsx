const Card = ({ item }) => (
  <div className="card">
    <img src={item.img} alt={item.name} />
    <h3>{item.name}</h3>
    <p>{item.className}</p>
    <p><em>{item.hobbies}</em></p>
  </div>
);

function App() {
  return (
    <div className="card-list">
      {CARDS.map((card) => <Card key={card.id} item={card} />)}
    </div>
  );
}

export default App;