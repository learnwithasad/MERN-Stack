let data = [
  {
    "id": "p0012341",
    "title": "AeroSound Wireless Hello",
    "price": 49.99,
    "currency": "USD",
    "rating": 4.6,
    "reviews": 1245,
    "stock": 58,
    "category": "Audio",
    "description": "Compact true wireless earbuds with active noise cancellation, 30H total battery, and IPX5 water resistance.",
    "image_url": "https://plus.unsplash.com/premium_photo-1681666713728-9ed75e148617?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZSUyMGNvbW1lcmNlJTIwcHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    "id": "p002",
    "title": "PulseX Smartwatch",
    "price": 129.0,
    "currency": "USD",
    "rating": 4.4,
    "reviews": 876,
    "stock": 34,
    "category": "Wearables",
    "description": "Sleek AMOLED smartwatch with heart-rate, SpO2 monitoring, sleep tracking, and customizable watch faces.",
    "image_url": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZSUyMGNvbW1lcmNlJTIwcHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    "id": "p003",
    "title": "TrailPro Waterproof Backpack (25L)",
    "price": 64.5,
    "currency": "USD",
    "rating": 4.7,
    "reviews": 642,
    "stock": 120,
    "category": "Bags",
    "description": "Durable 25L commuter and hike backpack with padded laptop sleeve, water-resistant fabric and ergonomic straps.",
    "image_url": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZSUyMGNvbW1lcmNlJTIwcHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    "id": "p004",
    "title": "BrewMate Single-Serve Coffee Maker",
    "price": 89.99,
    "currency": "USD",
    "rating": 4.3,
    "reviews": 431,
    "stock": 22,
    "category": "Home Appliances",
    "description": "Compact single-serve coffee maker with fast heat-up, easy-clean parts and multiple cup size options.",
    "image_url": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZSUyMGNvbW1lcmNlJTIwcHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    "id": "p005",
    "title": "LumaDesk Adjustable LED Lamp",
    "price": 39.99,
    "currency": "USD",
    "rating": 4.5,
    "reviews": 298,
    "stock": 85,
    "category": "Home & Office",
    "description": "Energy-efficient LED desk lamp with adjustable brightness, color temperature modes and USB charging port.",
    "image_url": "https://plus.unsplash.com/premium_photo-1672883552341-eaebc9240719?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZSUyMGNvbW1lcmNlJTIwcHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    "id": "p006",
    "title": "SprintRun Lightweight Running Shoes",
    "price": 72.0,
    "currency": "USD",
    "rating": 4.2,
    "reviews": 517,
    "stock": 200,
    "category": "Footwear",
    "description": "Breathable, cushioned running shoes built for daily training and long runs, featuring responsive foam midsole.",
    "image_url": "https://plus.unsplash.com/premium_photo-1683288295814-84a199da83d9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGUlMjBjb21tZXJjZSUyMHByb2R1Y3R8ZW58MHx8MHx8fDA%3D"
  }
]



const container =  document.querySelector(".container");

data.forEach((obj) => {
  const box = document.createElement('div');
  box.className = 'box';

  box.innerHTML = `
  <img class="img" src="${obj.image_url}" alt="">
  <div class="content">
    <h5 class="title">${obj.title}</h5>
    <p class="desc">${obj.description}</p>
    <div>
      <h5 class="stock">Stock: ${obj.stock}</h5>
      <h5 class="review">Reviews: ${obj.reviews}</h5>
    </div>
    <div>
      <h5 class="rating">Rating: ${obj.rating}</h5>
      <h5 class="category">Category: ${obj.category}</h5>
    </div>
  </div>
  `;
  container.appendChild(box);
})

