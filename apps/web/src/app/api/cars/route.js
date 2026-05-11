import sql from "@/app/api/utils/sql";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const brand = searchParams.get("brand");
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const minYear = searchParams.get("minYear");
  const featured = searchParams.get("featured");

  let query = "SELECT * FROM cars WHERE 1=1";
  const params = [];

  if (brand && brand !== "All") {
    params.push(brand);
    query += ` AND brand = $${params.length}`;
  }
  if (minPrice) {
    params.push(parseFloat(minPrice));
    query += ` AND price >= $${params.length}`;
  }
  if (maxPrice) {
    params.push(parseFloat(maxPrice));
    query += ` AND price <= $${params.length}`;
  }
  if (minYear) {
    params.push(parseInt(minYear));
    query += ` AND year >= $${params.length}`;
  }
  if (featured === "true") {
    query += ` AND is_featured = true`;
  }

  query += " ORDER BY created_at DESC";

  try {
    const cars = await sql(query, params);
    return Response.json(cars);
  } catch (error) {
    console.error("Error fetching cars:", error);
    return Response.json({ error: "Failed to fetch cars" }, { status: 500 });
  }
}
