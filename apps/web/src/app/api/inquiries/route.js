import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const body = await request.json();
    const { car_id, name, email, phone, message } = body;

    if (!name || !email || !message) {
      return Response.json(
        { error: "Name, email and message are required" },
        { status: 400 },
      );
    }

    await sql(
      "INSERT INTO inquiries (car_id, name, email, phone, message) VALUES ($1, $2, $3, $4, $5)",
      [car_id || null, name, email, phone || null, message],
    );

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error creating inquiry:", error);
    return Response.json(
      { error: "Failed to submit inquiry" },
      { status: 500 },
    );
  }
}
