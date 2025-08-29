const FOODS = [
  {
    id: 1,
    title: "Classic Burger",
    description: "Juicy beef patty with fresh lettuce, tomato, cheese, and our secret sauce.",
    price: 7.99,
    image: "https://i.pinimg.com/736x/ff/bf/bd/ffbfbd082c3e49a2ff5f82b3ba1edb68.jpg"
  },
  {
    id: 2,
    title: "Grilled Chicken ",
    description: "Tender grilled chicken wrapped with veggies and creamy dressing.",
    price: 6.75,
    image: "https://i.pinimg.com/1200x/44/02/e5/4402e5754a3cc81b299e87b6777f70ee.jpg"
  },
  {
    id: 3,
    title: "Spaghetti Bolonge",
    description: "Classic Italian pasta with slow-cooked meat sauce and parmesan.",
    price: 10.30,
    image: "https://gramentheme.com/html/fresheat/assets/img/dishes/dishes2_3.png"
  },
  {
    id: 4,
    title: "Chicken Legs",
    description: "Fresh garden veggies with olives, feta cheese, and lemon dressing.",
    price: 5.50,
    image: "https://gramentheme.com/html/fresheat/assets/img/dishes/dishes2_4.png"
  },
  {
    id: 5,
    title: "Beef Tacos",
    description: "Three soft tacos stuffed with seasoned beef, salsa, and guacamole.",
    price: 8.20,
    image: "https://i.pinimg.com/736x/d2/9d/70/d29d70963b390488201134eba499d6d4.jpg"
  },
  {
    id: 6,
    title: "Chicken Biryani",
    description: "Fragrant basmati rice cooked with spiced chicken and herbs.",
    price: 11.00,
    image: "https://i.pinimg.com/736x/b0/0d/99/b00d99681120d6e973115b8f10612c67.jpg"
  },
  {
    id: 7,
    title: "orange Juice ",
    description: "Freshly squeezed orange juice, 100% natural and refreshing.",
    price: 3.50,
    image: "https://i.pinimg.com/1200x/7e/25/21/7e2521f72fd0fd2c2ce680ed3b35ed87.jpg"
  },
  {
    id: 8,
    title: "Mango Juice ",
    description: "Sweet mango juice blended with ice for a tropical treat.",
    price: 3.75,
    image: "https://i.pinimg.com/1200x/16/cc/ae/16ccae5e181a1290356229f2f90e85af.jpg"
  },
  {
    id: 9,
    title: "Greek Salad",
    description: "Fresh cucumbers, tomatoes, olives, feta cheese, and olive oil dressing.",
    price: 6.50,
    image: "https://i.pinimg.com/736x/3a/0c/c1/3a0cc171ee7385421eb530bc457574d6.jpg"
  },
  {
    id: 10,
    title: "Caesar Salad",
    description: "Crisp romaine lettuce, parmesan cheese, croutons, and Caesar dressing.",
    price: 6.75,
    image: "https://i.pinimg.com/736x/00/38/9d/00389ddab812fdc051465e0d21b83ee8.jpg"
  },
  {
    id: 11,
    title: "Falafel Wrap",
    description: "Crispy falafel balls wrapped with hummus, tahini, and veggies.",
    price: 7.10,
    image: "https://i.pinimg.com/1200x/63/7f/b0/637fb06b58c1e1f0401b6cecb309049f.jpg"
  },
  {
    id: 12,
    title: "Fish & Chips",
    description: "Golden battered fish served with crispy fries and tartar sauce.",
    price: 12.50,
    image: "https://i.pinimg.com/736x/92/e1/7b/92e17bef68fc6a8b33fa55815d7a4954.jpg"
  },
  {
    id: 13,
    title: "Sushi Combo",
    description: "Assortment of 8 sushi rolls with wasabi, ginger, and soy sauce.",
    price: 14.90,
    image: "https://i.pinimg.com/736x/61/04/90/6104907f842d4f4159d4dac9ba9b237f.jpg"
  },
  {
    id: 14,
    title: "Ice Cream Sundae",
    description: "Vanilla ice cream topped with chocolate syrup, nuts, and whipped cream.",
    price: 4.95,
    image: "https://i.pinimg.com/1200x/b2/2c/25/b22c2539c30e31e607def95f969446af.jpg"
  },
  {
    id: 15,
    title: "Pancake Stack",
    description: "Fluffy pancakes served with maple syrup and fresh berries.",
    price: 6.20,
    image: "https://i.pinimg.com/736x/ca/98/c3/ca98c33a2c05617d5f07333057532014.jpg"
  },
  {
    id: 16,
    title: "BBQ Ribs",
    description: "Slow-cooked pork ribs glazed with smoky BBQ sauce.",
    price: 16.25,
    image: "https://i.pinimg.com/1200x/61/7e/f2/617ef2951a7a0079a78078c722de70a5.jpg"
  },
  {
    id: 17,
    title: "Cheese Quesadilla",
    description: "Grilled tortilla stuffed with melted cheese and served with salsa.",
    price: 7.50,
    image: "https://i.pinimg.com/1200x/ba/27/59/ba2759cde59526d9392d69bbdb4931a5.jpg"
  },
  {
    id: 18,
    title: "Chicken Nuggets",
    description: "Crispy fried chicken nuggets served with dipping sauce.",
    price: 5.95,
    image: "https://i.pinimg.com/1200x/49/71/d2/4971d24e7c358ef82af6b41074a50604.jpg"
  },
  {
    id: 19,
    title: "Veggie Sandwich",
    description: "Whole grain bread with fresh veggies, hummus, and avocado.",
    price: 6.80,
    image: "https://i.pinimg.com/736x/16/7f/3c/167f3cbae48338eb166a4f6e47ff9b45.jpg"
  },
  {
    id: 20,
    title: "Fruit Parfait",
    description: "Layers of yogurt, granola, and fresh fruits for a healthy treat.",
    price: 4.50,
    image: "https://i.pinimg.com/1200x/a5/9a/c2/a59ac23b0b7f12ff4bd084ea5f1e4a69.jpg"
  },
   {
    id: 21,
    title: "Margherita Pizza",
    description: "Classic pizza topped with mozzarella, fresh basil, and tomato sauce.",
    price: 8.50,
    image: "https://i.pinimg.com/1200x/d5/68/96/d568965937901799d23dd190aa2696df.jpg"
  },
];
export default FOODS
