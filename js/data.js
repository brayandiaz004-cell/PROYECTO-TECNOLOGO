const initialProducts = [
  {
    id: 1,
    name: "Arroz de Leche",
    description: "Clásico y cremoso postre tradicional elaborado con arroz suave, leche condensada, canela y toques de vainilla.",
    price: 4000,
    category: "Postres",
    image: "https://lh3.googleusercontent.com/d/1hTJHAG7EziYJ4iSyjR6kxs6y8i22POSr",
    stock: 20
  },
  {
    id: 2,
    name: "Brazo de Reina / Porcion",
    description: "Esponjoso bizcochuelo enrollado y relleno de abundante crema chantilly y frescos trozos de fresa.",
    price: 6000,
    category: "Postres",
    image: "https://lh3.googleusercontent.com/d/1Eb31SDg2iL5XDVnu5XelN8nSoKxsFIMe",
    stock: 20
  },
  {
    id: 3,
    name: "Fantasia Uva / Porcion",
    description: "Delicado postre con base crujiente y una suave crema con el sabor intenso y refrescante de las uvas.",
    price: 6500,
    category: "Postres",
    image: "https://lh3.googleusercontent.com/d/1qGZDU3GvfvzH0hI74IKBpy-DV8iOzFDm",
    stock: 20
  },
  {
    id: 4,
    name: "Gelatina/ Vaso 9 OZ",
    description: "Colorida y refrescante gelatina en capas, perfecta para endulzar tu paladar de manera ligera.",
    price: 6000,
    category: "Postres",
    image: "https://lh3.googleusercontent.com/d/1RgpYEdAQaKU8-kCYWkMbTiqlHVOrDsS0",
    stock: 20
  },
  {
    id: 5,
    name: "Merengon",
    description: "Crujiente merengue horneado lentamente, relleno de crema batida y coronado con frescas frutas de temporada.",
    price: 7000,
    category: "Postres",
    image: "https://lh3.googleusercontent.com/d/1ONSptcO6q0gbK2spB0ozgRUyYBtN0lt1",
    stock: 20
  },
  {
    id: 6,
    name: "Milhojas",
    description: "Capas de masa hojaldrada dorada y crujiente, intercaladas con suave crema pastelera y arequipe.",
    price: 6000,
    category: "Postres",
    image: "https://lh3.googleusercontent.com/d/17hw-XRUF-YACqrpZqQmC4rQb18JUDNmN",
    stock: 20
  },
  {
    id: 7,
    name: "Mousse Frutos Rojos",
    description: "Postre aireado y cremoso, con una mezcla equilibrada del dulzor y la acidez de los frutos rojos frescos.",
    price: 6500,
    category: "Postres",
    image: "https://lh3.googleusercontent.com/d/1JumAre1DAcdQsUWiaQ7hfnJtn0HzGVpu",
    stock: 20
  },
  {
    id: 8,
    name: "PAY de Manzana",
    description: "Tradicional tarta de manzanas finamente rebanadas con canela, envueltas en una masa quebrada y dorada.",
    price: 6500,
    category: "Postres",
    image: "https://lh3.googleusercontent.com/d/108ubwOpFA_QJmD5ZZtNO34kPc-NhbCR-",
    stock: 20
  },
  {
    id: 9,
    name: "Red Velvet",
    description: "Suave y aterciopelado bizcocho rojizo con un ligero toque a cacao, cubierto de frosting de queso crema.",
    price: 6500,
    category: "Postres",
    image: "https://lh3.googleusercontent.com/d/1jWFzL3MFx543hR2TQzxMaCfJZ6woZIby",
    stock: 20
  },
  {
    id: 10,
    name: "Tartaleta Frutos Rojos",
    description: "Base de galleta crujiente, rellena de crema pastelera y coronada con una selección de frutos rojos frescos.",
    price: 7000,
    category: "Postres",
    image: "https://lh3.googleusercontent.com/d/1LQNDPUqgxge95s2_pQfgxi9qtm0COpjZ",
    stock: 20
  },
  {
    id: 11,
    name: "Tartaleta Maracuya",
    description: "Base de masa sablée con un relleno cremoso y el toque ácido y tropical del maracuyá.",
    price: 7000,
    category: "Postres",
    image: "https://lh3.googleusercontent.com/d/1ipm7tOlU0NDvD-O8qtJBPnBXuqOhXZxp",
    stock: 20
  },
  {
    id: 12,
    name: "Torta Caramelo / Porcion",
    description: "Delicioso bizcocho húmedo con intenso sabor a caramelo y capas de crema sedosa para un placer exquisito.",
    price: 6000,
    category: "Postres",
    image: "https://lh3.googleusercontent.com/d/1fG2WnkCifuzMVSwsPrJs33g9A3Af84gS",
    stock: 20
  },
  {
    id: 13,
    name: "Torta De Chocolate",
    description: "Irresistible bizcocho de chocolate profundo y húmedo, bañado en una deliciosa cubierta de ganache.",
    price: 6500,
    category: "Postres",
    image: "https://lh3.googleusercontent.com/d/1lN3v8NRCUgpiME01zfJsSsZh7TS7z-nY",
    stock: 20
  },
  {
    id: 14,
    name: "Tres Leches",
    description: "Clásico bizcocho esponjoso bañado en la tradicional y dulce mezcla de tres leches, con un toque de vainilla.",
    price: 6500,
    category: "Postres",
    image: "https://lh3.googleusercontent.com/d/1VRzH7mYU4SEeODdTL-zq4ufDIWf4RkqE",
    stock: 20
  },
  {
    id: 15,
    name: "Brownie",
    description: "Delicioso bizcocho denso de chocolate oscuro con una cubierta ligeramente crujiente y un centro suave y fundente.",
    price: 3000,
    category: "Panaderia",
    image: "https://lh3.googleusercontent.com/d/1Iiq_3gecQo_R0IFSVr8zlc7qDOgxU4KT",
    stock: 20
  },
  {
    id: 16,
    name: "Corazon de Azucar",
    description: "Crujiente galleta hojaldrada en forma de corazón, horneada a la perfección con una delicada capa de azúcar caramelizada.",
    price: 2500,
    category: "Panaderia",
    image: "https://lh3.googleusercontent.com/d/1z1Ex2QR6XmLdb3IQYygLBOxVbmYgQk9u",
    stock: 20
  },
  {
    id: 17,
    name: "Galleta de Avena",
    description: "Galleta rústica y crujiente elaborada con hojuelas de avena seleccionada, toques de canela y un dulzor natural y reconfortante.",
    price: 3000,
    category: "Panaderia",
    image: "https://lh3.googleusercontent.com/d/1bSBLN2E65egBqEtPSrjq5vp2jigHbGqi",
    stock: 20
  },
  {
    id: 18,
    name: "Galleta Redonda Chocolate y chips",
    description: "Clásica galleta dorada y mantequillosa repleta de abundantes chispas de chocolate semiamargo que se funden en cada bocado.",
    price: 2000,
    category: "Panaderia",
    image: "https://lh3.googleusercontent.com/d/1-zo-hYTHrYFB2YM4ncrpUumHIQJzfERv",
    stock: 20
  },
  {
    id: 19,
    name: "Garra de Chocolate y chips",
    description: "Especialidad de masa hojaldrada en forma de garra, horneada hasta dorar y rellena con exquisitas chispas de chocolate.",
    price: 1500,
    category: "Panaderia",
    image: "https://lh3.googleusercontent.com/d/1LdgQl1nGfbOr6rbcamTJGG-wlvVmXCc1",
    stock: 20
  },
  {
    id: 20,
    name: "Mantecada / Porcion",
    description: "Esponjoso y tradicional bizcocho casero elaborado con fina harina de maíz, mantequilla de alta calidad y un sutil aroma a vainilla.",
    price: 3000,
    category: "Panaderia",
    image: "https://lh3.googleusercontent.com/d/1ATEFOk_xohaLH8lwAwXZNOlqBE66YHrf",
    stock: 20
  },
  {
    id: 21,
    name: "Mariposa Chocolate",
    description: "Hojaldre artístico y crujiente con forma de mariposa, bañado y decorado con fino chocolate sedoso de gran aroma.",
    price: 3000,
    category: "Panaderia",
    image: "https://lh3.googleusercontent.com/d/1DQqkdDSCV_WMqdFi_pd3hbxu7zLyi4m9",
    stock: 20
  },
  {
    id: 22,
    name: "Palito de Queso",
    description: "Masa hojaldrada crujiente y dorada envolviendo un generoso centro de queso campesino derretido y de suave textura.",
    price: 2800,
    category: "Panaderia",
    image: "https://lh3.googleusercontent.com/d/1lioSau5xKopUBQIeZzMtJ84mgHSqwc-l",
    stock: 20
  },
  {
    id: 23,
    name: "Panderitos",
    description: "Tradicionales y delicados bocados de almidón de yuca que se deshacen en la boca, horneados con un ligero toque dulce.",
    price: 2500,
    category: "Panaderia",
    image: "https://lh3.googleusercontent.com/d/1LzG7cESsPTfIePzgE9dj_uzDyJfvpVmr",
    stock: 20
  },
  {
    id: 24,
    name: "Pastel Gloria Rectangular",
    description: "Capas de crujiente masa de hojaldre rellenas de abundante bocadillo de guayaba y queso crema, espolvoreadas con azúcar fina.",
    price: 3500,
    category: "Panaderia",
    image: "https://lh3.googleusercontent.com/d/13uogQrh-rmqb6A8emHwJ0mj3kmdUfhEP",
    stock: 20
  },
  {
    id: 25,
    name: "Pastel Gloria Redondo",
    description: "Versión clásica redonda de masa hojaldrada dorada, con una mezcla perfecta de dulce de guayaba y queso fundido en su interior.",
    price: 2500,
    category: "Panaderia",
    image: "https://lh3.googleusercontent.com/d/1k8iB-tecleTcXpbyXJGpYhOkRvt0ybkz",
    stock: 20
  },
  {
    id: 26,
    name: "Rollito de Canela",
    description: "Esponjosa masa enrollada con abundante canela aromática y azúcar morena, bañada con un exquisito glaseado dulce.",
    price: 3500,
    category: "Panaderia",
    image: "https://lh3.googleusercontent.com/d/1tHAtbpj02UfRjEmUIS1oJsSxnTZgJOVH",
    stock: 20
  },
  {
    id: 27,
    name: "Rollito de Chocolate",
    description: "Suave masa dulce horneada en espiral con un exquisito y abundante relleno de crema de cacao y chocolate derretido.",
    price: 3500,
    category: "Panaderia",
    image: "https://lh3.googleusercontent.com/d/1Th0E7MCgQbx3XPWBX_MAFduMR2Y2HGb_",
    stock: 20
  },
  {
    id: 28,
    name: "AGUA CRISTAL PET 600ml",
    description: "Agua purificada y ultra refrescante en presentación de 600ml, ideal para hidratarse en cualquier momento del día.",
    price: 2200,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1nRT1YbCOPQzev5n18cmEgzXMcdG1gRlK",
    stock: 20
  },
  {
    id: 29,
    name: "AGUA CRISTAL PET CON GAS 600ml",
    description: "Agua de mesa con burbujas finas y refrescantes en botella de 600ml, perfecta para acompañar tus postres favoritos.",
    price: 2200,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1UH_69LgNH-45yxPGUztg37o2-pukJ6zi",
    stock: 20
  },
  {
    id: 30,
    name: "AVENA CANELA ALPINA 250g",
    description: "Bebida láctea de avena cremosa con un toque aromático y delicioso de canela, fuente de energía y fibra natural.",
    price: 4000,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1mFgGbvAN7jQkf6CPLdoTz-ruWprSRlu7",
    stock: 20
  },
  {
    id: 31,
    name: "AVENA DELACTOSADA ALPINA 250g",
    description: "Suave y deliciosa avena deslactosada, fácil de digerir y perfecta para disfrutar de todo el sabor y nutrición sin pesadez.",
    price: 4000,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1dz6dttXyu-mKB3K9zkTq5-Em8lJihsHf",
    stock: 20
  },
  {
    id: 32,
    name: "AVENA ORIGINAL ALPINA 250g",
    description: "La tradicional y reconfortante avena Alpina de consistencia cremosa y sabor inconfundible, perfecta para cualquier hora.",
    price: 4000,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/14r0ybzNOfoCLEv_p6uI9H9BL1yzMPXAU",
    stock: 20
  },
  {
    id: 33,
    name: "COCA COLA ORIGINAL 400ml",
    description: "El sabor inconfundible y refrescante de la clásica Coca-Cola burbujeante en presentación personal de 400ml.",
    price: 3300,
    category: "Bebidas",
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500&q=80",
    stock: 20
  },
  {
    id: 34,
    name: "GATORADE FRUTAS TROPICALES 500ml",
    description: "Bebida isotónica hidratante con delicioso sabor a frutas tropicales, formulada para reponer electrolitos y energía.",
    price: 4200,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1TMYRdaKLAU-1MO1BlW75dOFuiPt-a9Ij",
    stock: 20
  },
  {
    id: 35,
    name: "GATORADE MANDARINA 500ml",
    description: "Refrescante bebida deportiva con vibrante sabor a mandarina, ideal para recuperar la vitalidad y refrescarse.",
    price: 4200,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1VSzkC6olGhZ-_8rwEgnb5oxYdnyl1wl0",
    stock: 20
  },
  {
    id: 36,
    name: "H2O LIMA LIMON 600ml",
    description: "Bebida de agua ligeramente gasificada con el sabor refrescante y cítrico de la lima y el limón, sin calorías.",
    price: 4000,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1CE-ltmxVgJ5N4NDl_U34ciba2z_vQYjP",
    stock: 20
  },
  {
    id: 37,
    name: "H2O MARACUYA 600ml",
    description: "Agua gasificada saborizada con el toque tropical y refrescante del maracuyá, perfecta para calmar la sed.",
    price: 4000,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1RIkApU_C5ETVz6w7J7511jqJRYsrEGrh",
    stock: 20
  },
  {
    id: 38,
    name: "H2O TORONCHELO 600ml",
    description: "Bebida refrescante y chispeante con el inigualable sabor agridulce y vibrante del pomelo y la toronja.",
    price: 4000,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/15TVI_zPqDpmMwR5s6lOAR4-lzfJ0XKbS",
    stock: 20
  },
  {
    id: 39,
    name: "HIT FRUTOS MANGO / BOTELLA 500ml",
    description: "Delicioso néctar de mango seleccionado en botella de 500ml, repleto de sabor frutal y consistencia espectacular.",
    price: 3200,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1VrEJzrAQsPJjMiwveakg5WtyZ-DTwP7w",
    stock: 20
  },
  {
    id: 40,
    name: "HIT FRUTOS MORA / BOTELLA 500ml",
    description: "Bebida frutal refrescante elaborada con jugosas moras de cosecha en presentación de botella de 500ml.",
    price: 3200,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1yXBDrQp70J5-4P_xlkM8_U2g1PRmOGQb",
    stock: 20
  },
  {
    id: 41,
    name: "HIT FRUTOS TROPICALES / BOTELLA 500ml",
    description: "Exquisita mezcla de frutas exóticas tropicales en botella de 500ml, dulce, refrescante y llena de energía.",
    price: 3200,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1I-Tzj2QGs5PHBpI7PhCS-_0PK_eQ5lmh",
    stock: 20
  },
  {
    id: 42,
    name: "HIT FRUTOS TROPICALES / CAJITA 200ml",
    description: "Combinación frutal tropical en cajita de 200ml, práctica y deliciosa para refrescar tu día en cualquier lugar.",
    price: 2000,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1iKfxdrLnmi9m7cDM8KEmAu42oSxaBgCX",
    stock: 20
  },
  {
    id: 43,
    name: "HIT MANGO/ CAJITA 200ml",
    description: "Práctico néctar de mango en cajita individual de 200ml, ideal para acompañar tus meriendas y llevar a todas partes.",
    price: 2000,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1HjPAoxkcSr2hSvrTzvEU95upEDBN-Dlb",
    stock: 20
  },
  {
    id: 44,
    name: "HIT MORA / CAJITA 200ml",
    description: "Néctar de mora dulce y refrescante en presentación de cajita de 200ml, excelente para un antojo frutal.",
    price: 2000,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1ZYWpo9ioIxmj1THO50HBCeroDR7DEuV6",
    stock: 20
  },
  {
    id: 45,
    name: "NECTAR ALPINA FRUTO / MANZANA 300 ml",
    description: "Néctar natural Alpina con el sabor dulce y crujiente de manzanas seleccionadas en presentación de 300ml.",
    price: 2500,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1pLxlILLe_OHEmvgnUh6IfpNL8IziYlDD",
    stock: 20
  },
  {
    id: 46,
    name: "NECTAR ALPINA FRUTO / PERA 300ml",
    description: "Suave y aromático néctar de peras maduras Alpina en envase de 300ml, delicioso, natural y muy refrescante.",
    price: 2500,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1KKKouvNYeuGf35FXQC-2a-wIb3UHhbUC",
    stock: 20
  },
  {
    id: 47,
    name: "PONY MALTA 200ml",
    description: "Tradicional bebida de malta nutritiva y energizante en presentación pequeña de 200ml, ideal para el refrigerio.",
    price: 2000,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1mpvMi-Y1Ur4eueo0Ns_d4pNXzc-uTZY8",
    stock: 20
  },
  {
    id: 48,
    name: "PONY MALTA 330ml",
    description: "La clásica y deliciosa bebida a base de malta en botella de 330ml, llena de vitaminas, energía y sabor inigualable.",
    price: 3000,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1ns_Hg9OMonaEGvu6IQzQY_SofvczFNyz",
    stock: 20
  },
  {
    id: 49,
    name: "POSTOBON AQUA FRUTOS ROJOS / BOTELLA 400ml",
    description: "Agua saborizada con deliciosas notas de frutos rojos silvestres, ligera, refrescante y con cero calorías.",
    price: 2500,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/16Yd2GzNfq0uW0VYSTuqZiJhxANNL4Mi3",
    stock: 20
  },
  {
    id: 50,
    name: "POSTOBON AQUA MANZANA / BOTELLA 400ml",
    description: "Bebida refrescante a base de agua con el toque dulce y chispeante de la manzana verde en botella de 400ml.",
    price: 2500,
    category: "Bebidas",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&q=80",
    stock: 20
  },
  {
    id: 51,
    name: "SAVILOE ALOE VERA UVA 320ml",
    description: "Bebida refrescante y saludable con auténticos trozos de aloe vera y un exquisito y jugoso sabor a uva.",
    price: 2800,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1F-BxGFjKQVjcKGb-sRmMjaCs1mgx5arf",
    stock: 20
  },
  {
    id: 52,
    name: "SODA BRETAÑA 300ml",
    description: "Burbujeante y pura soda Bretaña en botella de 300ml, la mejor opción para refrescar el paladar y acompañar sabores intensos.",
    price: 2900,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1tBoGYdOV1LKPGCWr9HxjDuQdB9KoT3pO",
    stock: 20
  },
  {
    id: 53,
    name: "YOGO YOGO FRESA 150g",
    description: "Delicioso yogurt bebible Yogo Yogo con el dulce y encantador sabor a fresa, fuente de calcio y nutrición.",
    price: 2500,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1m0oY-jlrJ0Qf0KbF8yobxyWeuwQNl3Ph",
    stock: 20
  },
  {
    id: 54,
    name: "YOGO YOGO MELOCOTON 150g",
    description: "Suave y nutritivo yogurt bebible con el delicioso sabor frutal a melocotón, perfecto para disfrutar a diario.",
    price: 2500,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1KESgmgN5k0ZkyM7S5Q9Na6D7k7XKLZG2",
    stock: 20
  },
  {
    id: 55,
    name: "YOGURT ORIGINAL ALPINA FRUTOS ROJOS 200g",
    description: "Yogurt cremoso Alpina elaborado con fina leche y una exquisita mermelada de frutos rojos silvestres.",
    price: 3500,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1TOlUXPajns3XUalJ6rgPmaO0BpP31xip",
    stock: 20
  },
  {
    id: 56,
    name: "YOGURT ORIGINAL ALPINA MELOCOTON 200g",
    description: "El clásico y cremoso yogurt Alpina con dulces trocitos de melocotón en el fondo, una experiencia de sabor superior.",
    price: 3500,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1S-Ft5-uGmVd3W4Y9HAUw8vGkR77IME0q",
    stock: 20
  },
  {
    id: 57,
    name: "YOGURT ORIGINAL ALPINA MORA 200g",
    description: "Yogurt tradicional Alpina con el sabor auténtico y delicioso de la mora colombiana, textura cremosa y suave.",
    price: 3500,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1gWRl-Uc8CVuyssuvKWb9GHjFLtiEgrEx",
    stock: 20
  },
  {
    id: 58,
    name: "YOX FRESA 100g",
    description: "Bebida láctea fermentada con probióticos que ayudan a las defensas, acompañada del delicioso sabor a fresa.",
    price: 3000,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1C3_-Tzd3MggkfEgEgE0nVIYWT4QbOcBn",
    stock: 20
  },
  {
    id: 59,
    name: "YOX MELOCOTON 100g",
    description: "Deliciosa porción de Yox con probióticos activos y suave sabor a melocotón, ideal para cuidar la salud digestiva.",
    price: 3000,
    category: "Bebidas",
    image: "https://lh3.googleusercontent.com/d/1WDzExJQ8Whynhe51aIQQjTbRvTAuPXNM",
    stock: 20
  }
];

const categories = [
  "ACERCA DE",
  "Postres",
  "Panaderia",
  "Bebidas"
];

// Inyección inicial simulada
if (!localStorage.getItem('captasys_data_v4_initialized')) {
  localStorage.removeItem('captasys_products_secure');
  localStorage.removeItem('captasys_categories_secure');
  
  if (typeof SecurityUtils !== 'undefined') {
    localStorage.setItem('captasys_products_secure', SecurityUtils.encryptData(initialProducts));
    localStorage.setItem('captasys_categories_secure', SecurityUtils.encryptData(categories));
    localStorage.setItem('captasys_data_v4_initialized', 'true');
  }
}

