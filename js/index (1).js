

var h1=document.getElementById("messi")
var p=document.getElementById("salah")
var img=document.getElementById("elneny")
var MoHany=document.getElementById("moHany")
var SoHany=document.getElementById("soHany")
var RoHany=document.getElementById("RoHany")
var LoHany=document.getElementById("LoHany")
var PoHany=document.getElementById("PoHany")
var level=document.getElementById("KoHany")
var Conan=document.getElementById("conan")
var ali=document.getElementById("ali")
var mido=document.getElementById("mido")
var kamel=document.getElementById("chef")
var omar=document.getElementById("nutrition")
var recipes = [

  {
    name: "Pad Thai",
    desc: "Popular Thai stir-fried noodles with shrimp and peanuts",
    rate: "4.8",
    reviews: "(445 reviews)",
    img: "img/photo-1559314809-0d155014e29e.jfif",
    prep: "20 Min",
    cook: "15 Min",
    serve: "2 People",
    Country: "Asian",
    level: "Intermediate",
    ali: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
    ],
    mido: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro.",
    ],
    laon: ["540  kcal", "32g", "62g", "16g", "4g", "1120mg"],
    hawel: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook",
    ],
  },
  {
    name: "Lasagna Bolognese",
    desc: "Layered Italian pasta with rich meat sauce and béchamel",
    rate: "4.9",
    reviews: "(478 reviews)",
    img: "img/photo-1574894709920-11b28e7367e3.jfif",
    prep: "30 Min",
    cook: "90 Min",
    serve: "4 People",
    Country: "Italian",
    level: "Intermediate",
    ali: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
    ],
    mido: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving.",
    ],
    laon: ["680 kcal", "42g", "58g", "28g", "6g", "920mg"],
    hawel: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions",
    ],
  },
  {
    name: "Chicken Tikka Masala",
    desc: "Rich and creamy Indian curry with tender chicken pieces",
    rate: "4.7",
    reviews: "(389 reviews)",
    img: "img/photo-1565557623262-b51c2513a641.jfif",
    prep: "20 Min",
    cook: "30 Min",
    serve: "4 People",
    Country: "Asian",
    level: "Intermediate",
    ali: [
      "600g boneless chicken thighs",
      "1 cup plain yogurt",
      "2 tbsp tikka masala paste",
      "400g canned crushed tomatoes",
      "1 cup heavy cream",
      "1 large onion, finely chopped",
      "3 garlic cloves, minced",
      "1 inch ginger, grated",
      "Fresh cilantro for garnish",
    ],
    mido: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
      
    ],
    laon: ["450  kcal", "38g", " 24g", "22g", "4g", " 760mg"],
    hawel: [
      "Marinate chicken overnight for maximum flavor",
      "Adjust cream quantity for desired richness",
      "Add a pinch of sugar if tomatoes are too acidic",
      "For extra heat, add chopped green chilies",
    ],
  
  },
  {
    name: "Margherita Pizza",
    desc: "Classic Italian pizza with fresh mozzarella and basil",
    rate: "4.7",
    reviews: "(389 reviews)",
    img: "img/photo-1574071318508-1cdbab80d002.jfif",
    prep: "20 Min",
    cook: "30 Min",
    serve: "4 People",
    Country: "Asian",
    level: "Intermediate",
    ali: [
      "600g boneless chicken thighs",
      "1 cup plain yogurt",
      "2 tbsp tikka masala paste",
      "400g canned crushed tomatoes",
      "1 cup heavy cream",
      "1 large onion, finely chopped",
      "3 garlic cloves, minced",
      "1 inch ginger, grated",
      "Fresh cilantro for garnish",
    ],
    mido: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
      
    ],
    laon: ["450  kcal", "38g", " 24g", "22g", "4g", " 760mg"],
    hawel: [
      "Marinate chicken overnight for maximum flavor",
      "Adjust cream quantity for desired richness",
      "Add a pinch of sugar if tomatoes are too acidic",
      "For extra heat, add chopped green chilies",
    ],
  },
  {
    name: "Vegetable Curry",
    desc: "Hearty vegetarian curry with coconut milk",
    rate: "4.7",
    reviews: "(389 reviews)",
    img: "img/photo-1585032226651-759b368d7246.jfif",
    prep: "20 Min",
    cook: "30 Min",
    serve: "4 People",
    Country: "Asian",
    level: "Intermediate",
    ali: [
      "600g boneless chicken thighs",
      "1 cup plain yogurt",
      "2 tbsp tikka masala paste",
      "400g canned crushed tomatoes",
      "1 cup heavy cream",
      "1 large onion, finely chopped",
      "3 garlic cloves, minced",
      "1 inch ginger, grated",
      "Fresh cilantro for garnish",
    ],
    mido: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
      
    ],
    laon: ["450  kcal", "38g", " 24g", "22g", "4g", " 760mg"],
    hawel: [
      "Marinate chicken overnight for maximum flavor",
      "Adjust cream quantity for desired richness",
      "Add a pinch of sugar if tomatoes are too acidic",
      "For extra heat, add chopped green chilies",
    ],
  },
  {
    name: "Caprese Sandwich",
    desc: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    rate: "4.7",
    reviews: "(389 reviews)",
    img: "img/photo-1509722747041-616f39b57569.jfif",
    prep: "20 Min",
    cook: "30 Min",
    serve: "4 People",
    Country: "Asian",
    level: "Intermediate",
    ali: [
      "600g boneless chicken thighs",
      "1 cup plain yogurt",
      "2 tbsp tikka masala paste",
      "400g canned crushed tomatoes",
      "1 cup heavy cream",
      "1 large onion, finely chopped",
      "3 garlic cloves, minced",
      "1 inch ginger, grated",
      "Fresh cilantro for garnish",
    ],
    mido: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
      
    ],
    laon: ["450  kcal", "38g", " 24g", "22g", "4g", " 760mg"],
    hawel: [
      "Marinate chicken overnight for maximum flavor",
      "Adjust cream quantity for desired richness",
      "Add a pinch of sugar if tomatoes are too acidic",
      "For extra heat, add chopped green chilies",
    ],
  },
  {
    name: "Creamy Spaghetti Carbonara",
    desc: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    rate: "4.7",
    reviews: "(389 reviews)",
    img: "img/photo-1612874742237-6526221588e3.jfif",
    prep: "20 Min",
    cook: "30 Min",
    serve: "4 People",
    Country: "Asian",
    level: "Intermediate",
    ali: [
      "600g boneless chicken thighs",
      "1 cup plain yogurt",
      "2 tbsp tikka masala paste",
      "400g canned crushed tomatoes",
      "1 cup heavy cream",
      "1 large onion, finely chopped",
      "3 garlic cloves, minced",
      "1 inch ginger, grated",
      "Fresh cilantro for garnish",
    ],
    mido: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
      
    ],
    laon: ["450  kcal", "38g", " 24g", "22g", "4g", " 760mg"],
    hawel: [
      "Marinate chicken overnight for maximum flavor",
      "Adjust cream quantity for desired richness",
      "Add a pinch of sugar if tomatoes are too acidic",
      "For extra heat, add chopped green chilies",
    ],
  },
  {
    name: "Honey Garlic Salmon",
    desc: "Pan-seared salmon with a sweet and savory glaze",
    rate: "4.7",
    reviews: "(389 reviews)",
    img: "img/photo-1467003909585-2f8a72700288.jfif",
    prep: "20 Min",
    cook: "30 Min",
    serve: "4 People",
    Country: "Asian",
    level: "Intermediate",
    ali: [
      "600g boneless chicken thighs",
      "1 cup plain yogurt",
      "2 tbsp tikka masala paste",
      "400g canned crushed tomatoes",
      "1 cup heavy cream",
      "1 large onion, finely chopped",
      "3 garlic cloves, minced",
      "1 inch ginger, grated",
      "Fresh cilantro for garnish",
    ],
    mido: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
      
    ],
    laon: ["450  kcal", "38g", " 24g", "22g", "4g", " 760mg"],
    hawel: [
      "Marinate chicken overnight for maximum flavor",
      "Adjust cream quantity for desired richness",
      "Add a pinch of sugar if tomatoes are too acidic",
      "For extra heat, add chopped green chilies",
    ],
  },
  {
    name: "Mediterranean Quinoa Bowl",
    desc: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    rate: "4.7",
    reviews: "(389 reviews)",
    img: "img/photo-1546069901-ba9599a7e63c.jfif",
    prep: "20 Min",
    cook: "30 Min",
    serve: "4 People",
    Country: "Asian",
    level: "Intermediate",
    ali: [
      "600g boneless chicken thighs",
      "1 cup plain yogurt",
      "2 tbsp tikka masala paste",
      "400g canned crushed tomatoes",
      "1 cup heavy cream",
      "1 large onion, finely chopped",
      "3 garlic cloves, minced",
      "1 inch ginger, grated",
      "Fresh cilantro for garnish",
    ],
    mido: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
      
    ],
    laon: ["450  kcal", "38g", " 24g", "22g", "4g", " 760mg"],
    hawel: [
      "Marinate chicken overnight for maximum flavor",
      "Adjust cream quantity for desired richness",
      "Add a pinch of sugar if tomatoes are too acidic",
      "For extra heat, add chopped green chilies",
    ],
  },
  {
    name: "BBQ Pulled Pork",
    desc: "Slow-cooked tender pork in smoky barbecue sauce",
    rate: "4.7",
    reviews: "(389 reviews)",
    img: "img/photo-1529692236671-f1f6cf9683ba.jfif",
    prep: "20 Min",
    cook: "30 Min",
    serve: "4 People",
    Country: "Asian",
    level: "Intermediate",
    ali: [
      "600g boneless chicken thighs",
      "1 cup plain yogurt",
      "2 tbsp tikka masala paste",
      "400g canned crushed tomatoes",
      "1 cup heavy cream",
      "1 large onion, finely chopped",
      "3 garlic cloves, minced",
      "1 inch ginger, grated",
      "Fresh cilantro for garnish",
    ],
    mido: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
      
    ],
    laon: ["450  kcal", "38g", " 24g", "22g", "4g", " 760mg"],
    hawel: [
      "Marinate chicken overnight for maximum flavor",
      "Adjust cream quantity for desired richness",
      "Add a pinch of sugar if tomatoes are too acidic",
      "For extra heat, add chopped green chilies",
    ],
  },
  {
    name: "Thai Green Curry",
    desc: "Vibrant and aromatic curry with vegetables and coconut milk",
    rate: "4.7",
    reviews: "(389 reviews)",
    img: "img/photo-1455619452474-d2be8b1e70cd.jfif",
    prep: "20 Min",
    cook: "30 Min",
    serve: "4 People",
    Country: "Asian",
    level: "Intermediate",
    ali: [
      "600g boneless chicken thighs",
      "1 cup plain yogurt",
      "2 tbsp tikka masala paste",
      "400g canned crushed tomatoes",
      "1 cup heavy cream",
      "1 large onion, finely chopped",
      "3 garlic cloves, minced",
      "1 inch ginger, grated",
      "Fresh cilantro for garnish",
    ],
    mido: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
      
    ],
    laon: ["450  kcal", "38g", " 24g", "22g", "4g", " 760mg"],
    hawel: [
      "Marinate chicken overnight for maximum flavor",
      "Adjust cream quantity for desired richness",
      "Add a pinch of sugar if tomatoes are too acidic",
      "For extra heat, add chopped green chilies",
    ],
  },
  {
    name: "Beef Bourguignon",
    desc: "Classic French stew with beef braised in red wine with mushrooms and pearl onions",
    rate: "4.8",
    reviews: "(315 reviews)",
    img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop",
    prep: "45 Min",
    cook: "3 Hours",
    serve: "6 People",
    Country: "French",
    level: "Advanced",
    ali: [
      "1.5kg beef chuck, cubed",
      "750ml red wine (Burgundy)",
      "200g bacon, diced",
      "300g pearl onions",
      "400g mushrooms, quartered",
      "3 carrots, sliced",
      "4 garlic cloves, minced",
      "2 tbsp tomato paste",
      "Fresh thyme and bay leaves",
    ],
    mido: [
      "Pat beef dry and brown in batches in a Dutch oven. Set aside.",
      "Cook bacon until crispy. Remove, leaving fat in pot.",
      "Sauté carrots, onions, and mushrooms until browned. Add garlic and tomato paste, cook 2 minutes.",
      "Return beef and bacon to pot. Add wine, herbs, and enough broth to barely cover meat.",
      "Cover and simmer on low heat for 2.5-3 hours until beef is tender.",
      "Remove lid and simmer additional 30 minutes to thicken sauce.",
    ],
    laon: ["610 kcal", "32g", "18g", "45g", "5g", "850mg"],
    hawel: [
      "Use good quality drinking wine for best results",
      "Make a day ahead for flavors to develop",
      "Don't overcrowd when browning meat",
      "Serve with crusty bread or mashed potatoes",
    ],
  },
];


function Youssef() {
  var random = Math.floor(Math.random() * recipes.length);
var r = recipes[random];

h1.innerText = r.name;
p.innerText = r.desc;
img.src = r.img;
MoHany.innerText = r.rate;
SoHany.innerText = r.reviews;
RoHany.innerText = r.prep;
LoHany.innerText = r.cook;
PoHany.innerText = r.serve;
Conan.innerText = r.Country;
level.innerText = r.level;


ali.innerHTML = ""; // امسح الموجود
r.ali.forEach((item, i) => {
    ali.innerHTML += `
        <p><span class="hans">${i + 1}</span><span class="ps-3 text-body-secondary">${item}</span></p>
    `;
});

mido.innerHTML = ""; // امسح الموجود
r.mido.forEach((item, i) => {
    mido.innerHTML += `
        <p><span class="hans nam">${i +1 }</span><span class="ps-2 text-body-secondary">${item} </span></p>
    `;
});

omar.innerHTML = `
<div class="row">
    <div class="col-6">
        <p class="mt-3">
            <span class="hans nam mac"><i class="fa-solid fa-fire"></i></span>
            <span class="ps-2 text-body-secondary">Calories</span>
            <span class="ps-5 ms-5 fs-5 fw-bold">${r.laon[0]}</span>
        </p>
    </div>

    <div class="col-6">
        <p class="mt-3">
            <span class="hans nam mac asd"><i class="fa-solid fa-dumbbell text-primary"></i></span>
            <span class="ps-2 text-body-secondary me-2">Protein</span>
            <span class="ps-5 ms-5 fs-5 fw-bold">${r.laon[1]}</span>
        </p>
    </div>
</div>

<div class="row">
    <div class="col-6">
        <p class="mt-3">
            <span class="hans nam mac add"><i class="fa-solid fa-wheat-awn text-warning"></i></span>
            <span class="text-body-secondary">Carbohydrates</span>
            <span class="ps-5 ms-5 fs-5 fw-bold">${r.laon[2]}</span>
        </p>
    </div>

    <div class="col-6">
        <p class="mt-3">
            <span class="hans nam mac ahd me-2"><i class="fa-solid fa-droplet text-danger"></i></span>
            <span class="ps-2 text-body-secondary me-5">Fat</span>
            <span class="ps-5 ms-5 fs-5 fw-bold">${r.laon[3]}</span>
        </p>
    </div>
</div>

<div class="row">
    <div class="col-6">
        <p class="mt-3">
            <span class="hans nam mac aed me-2"><i class="fa-solid fa-seedling text-success"></i></span>
            <span class="ps-2 me-5 text-body-secondary">Fiber</span>
            <span class="ps-5 ms-5 fs-5 fw-bold">${r.laon[4]}</span>
        </p>
    </div>

    <div class="col-6">
        <p class="mt-3">
            <span class="hans nam mac agd"><i class="fa-solid fa-cube text-danger"></i></span>
            <span class="ps-2 text-body-secondary">Sodium</span>
            <span class="ps-5 ms-5 fs-5 fw-bold">${r.laon[5]}</span>
        </p>
    </div>
</div>
`;


kamel.innerHTML = ""; // امسح الموجود
r.hawel.forEach((item, i) => {
    kamel.innerHTML += `
    <div class="snask">
        <p><i class="fa-solid fa-circle-check me-2  fs-5 mdj"></i>${item}</p>
        </div>
    `;
});

}
