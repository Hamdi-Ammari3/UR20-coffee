export default function MenuPage() {
  const sections = [
    {
      title: "Cafés Classiques",
      items: [
        { name: "Express", desc: "Pur arabica, intense et corsé", price: 3.5 },
        { name: "Double Express", desc: "Pour les vrais amateurs", price: 5.0 },
        { name: "Cappuccino", desc: "Mousse de lait onctueuse", price: 6.5 },
        { name: "Café Latte", desc: "Doux et velouté", price: 7.0 },
        { name: "Café Direct", desc: "Le classique tunisien", price: 3.0 },
        { name: "Macchiato", desc: "Express tâché de mousse", price: 5.5 },
      ],
    },
    {
      title: "Signatures UR20",
      items: [
        { name: "Gold Latte", desc: "Latte au curcuma et miel doré", price: 9.5 },
        { name: "UR20 Spécial", desc: "Espresso, chocolat noir, lait vapeur", price: 10.0 },
        { name: "Iced Caramel", desc: "Café glacé, caramel maison", price: 9.0 },
        { name: "Mocha Royal", desc: "Café, chocolat belge, chantilly", price: 11.0 },
      ],
    },
    {
      title: "Boissons Froides",
      items: [
        { name: "Café Frappé", desc: "Glacé et mousseux", price: 8.0 },
        { name: "Citronnade Maison", desc: "Citron pressé, menthe fraîche", price: 6.5 },
        { name: "Smoothie Fruits Rouges", price: 9.0 },
        { name: "Thé Glacé Pêche", price: 6.0 },
      ],
    },
    {
      title: "Pâtisseries & Douceurs",
      items: [
        { name: "Croissant au Beurre", price: 3.5 },
        { name: "Pain au Chocolat", price: 4.0 },
        { name: "Cheesecake", desc: "Aux fruits rouges", price: 12.0 },
        { name: "Tiramisu Maison", price: 11.0 },
        { name: "Baklawa Tunisienne", desc: "Aux amandes et miel", price: 6.0 },
      ],
    },
    {
      title: "Brunch",
      items: [
        { name: "Avocado Toast", desc: "Pain de campagne, avocat, œuf poché", price: 18.0 },
        { name: "Pancakes UR20", desc: "Sirop d'érable, fruits frais", price: 16.0 },
        { name: "Œufs Bénédicte", price: 19.0 },
        { name: "Bowl Açaï", desc: "Granola maison, fruits, miel", price: 17.0 },
      ],
    },
  ];

  return (
    <main className="menu-section">
      <div className="menu-container">

        {/* HEADER */}
        <div className="menu-header">
          <p className="menu-subtitle">Notre carte</p>

          <h1 className="menu-title">
            Le <span className="gold-text">Menu</span>
          </h1>
        </div>

        {/* SECTIONS */}
        <div className="menu-list">
          {sections.map((sec) => (
            <section key={sec.title} className="menu-block">

              <div className="menu-block-header">
                <h3 className="menu-block-title">{sec.title}</h3>
                <div className="menu-line" />
              </div>

              <ul className="menu-items">
                {sec.items.map((item) => (
                  <li key={item.name} className="menu-item">

                    <div className="menu-item-left">
                      <h4 className="menu-item-name">{item.name}</h4>
                      {item.desc && (
                        <p className="menu-item-desc">{item.desc}</p>
                      )}
                    </div>

                    <div className="menu-price">
                      <span className="menu-price-value">
                        {item.price.toFixed(2)}
                      </span>
                      <span className="menu-currency">DT</span>
                    </div>

                  </li>
                ))}
              </ul>

            </section>
          ))}
        </div>

      </div>
    </main>
  );
}