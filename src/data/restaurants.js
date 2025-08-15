export const restaurants = [
  {
    id: 'la-dolce-vita',
    name: 'La Dolce Vita Trattoria',
    category: 'Italiana',
    rating: 4.6,
    cover: '/assets/italiana.jpg',
    about: 'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pizzas deliciosas e risotos incríveis, tudo no conforto da sua casa. Entrega rápida, pratos bem embalados e sabor inesquecível. Peça já!',
    products: [
      {
        id: 'pizza-marguerita',
        name: 'Pizza Marguerita',
        shortDescription: 'A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco e um toque de azeite. Sabor e simplicidade!',
        description: 'A pizza Margherita é uma pizza clássica da culinária italiana, reconhecida por sua simplicidade e sabor inigualável. Ela é feita com uma base de massa fina e crocante, coberta com molho de tomate fresco, queijo mussarela de alta qualidade, manjericão fresco e azeite de oliva extra-virgem. A combinação de sabores é perfeita, com o molho de tomate suculento e ligeiramente ácido, o queijo derretido e cremoso e as folhas de manjericão frescas, que adicionam um toque de sabor herbáceo. É uma pizza simples, mas deliciosa, que agrada a todos os paladares e é uma ótima opção para qualquer ocasião. Serve: de 2 a 3 pessoas.',
        price: 60.90,
        image: '/assets/marguerita.jpg',
        serves: 'de 2 a 3 pessoas'
      }
    ]
  },
  {
    id: 'hioki-sushi',
    name: 'Hioki Sushi',
    category: 'Japonesa',
    rating: 4.9,
    cover: '/assets/japonesa.jpg',
    about: 'Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida. Experimente o Japão sem sair do lar com nosso delivery!',
    products: [
      {
        id: 'combo-sushi',
        name: 'Combo Sushi 24 peças',
        shortDescription: 'Seleção de sushis e sashimis frescos para compartilhar.',
        description: 'Combo com 24 peças de sushis e sashimis selecionados, preparado na hora para garantir frescor e sabor. Ideal para 2 pessoas.',
        price: 79.90,
        image: '/assets/sushi.jpg',
        serves: '2 pessoas'
      }
    ]
  }
]