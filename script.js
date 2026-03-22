// script.js

// Room data (you can expand this with more details later)
const rooms = {
    1: {
      name: 'Single Room',
      price: 100,
      description: 'A cozy single room for one person.',
      availability: 5,
      images: ['assets/d1.jpeg'],
    },
    2: {
      name: 'Double Room',
      price: 150,
      description: 'A spacious room for two people with all amenities.',
      availability: 3,
      images: ['assets/D2.jpeg'],
    },
    3: {
      name: 'Suite',
      price: 250,
      description: 'A luxurious suite with premium features.',
      availability: 2,
      images: ['assets/suite.jpg'],
    },
  };
  
  // Load room details on room-details.html page
  if (window.location.pathname.includes('room-details.html')) {
    const urlParams = new URLSearchParams(window.location.search);
    const roomId = urlParams.get('room');
  
    const room = rooms[roomId];
    if (room) {
      document.getElementById('room-info').innerHTML = `
        <h2>${room.name}</h2>
        <p>${room.description}</p>
        <img src="${room.images[0]}" alt="${room.name}">
        <p><strong>Price:</strong> $${room.price} per night</p>
        <p><strong>Available:</strong> ${room.availability}</p>
      `;
    }
  }
  
  // Handle booking form
  function bookRoom() {
    const name = document.getElementById('name').value;
    const numNights = document.getElementById('numNights').value;
    const totalPrice = rooms[1].price * numNights;
  
    // Store confirmation data and redirect to confirmation page
    localStorage.setItem('bookingDetails', JSON.stringify({ name, numNights, totalPrice }));
  
    window.location.href = 'confirmation.html';
  }
  
  // Display booking confirmation
  if (window.location.pathname.includes('confirmation.html')) {
    const bookingDetails = JSON.parse(localStorage.getItem('bookingDetails'));
    if (bookingDetails) {
      document.getElementById('room-type').innerText = 'Single Room';
      document.getElementById('num-nights').innerText = bookingDetails.numNights;
      document.getElementById('total-price').innerText = bookingDetails.totalPrice;
    }
  }
  