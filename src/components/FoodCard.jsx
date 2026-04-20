function FoodCard({ product }) {
  const { product_name, brands, nutriments, image_small_url } = product

  return (
    <div className="food-card">

      {image_small_url ? (
        <img src={image_small_url} alt={product_name} />
      ) : (
        <p>No Image</p>
      )}

      <h2>{product_name || "Unknown Product"}</h2>
      <p>Brand: {brands || "Unknown"}</p>

      <p>Calories: {nutriments?.['energy-kcal_100g'] || 0}</p>
      <p>Protein: {nutriments?.proteins_100g || 0}</p>
      <p>Carbs: {nutriments?.carbohydrates_100g || 0}</p>

    </div>
  )
}

export default FoodCard