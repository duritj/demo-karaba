import sql from "@/app/api/utils/sql";

export async function GET(request, { params }) {
  const { id } = params;

  try {
    const cars = await sql("SELECT * FROM cars WHERE id = $1", [id]);
    if (cars.length === 0) {
      return Response.json({ error: "Car not found" }, { status: 404 });
    }
    return Response.json(cars[0]);
  } catch (error) {
    console.error("Error fetching car:", error);
    return Response.json({ error: "Failed to fetch car" }, { status: 500 });
  }
}
