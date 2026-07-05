const BASE_URL = "https://demohotelsapi.pythonanywhere.com";

export async function fetchHotels() {
  const response = await fetch(`${BASE_URL}/hotels/`);

  if (!response.ok) {
    throw new Error("Failed to fetch hotels");
  }

  const result = await response.json();

  return result.data;
}

export async function fetchHotelById(id) {
  const hotels = await fetchHotels();

  const hotel = hotels.find(
    (hotel) => String(hotel.id) === String(id)
  );

  if (!hotel) {
    throw new Error("Hotel not found");
  }

  return hotel;
}