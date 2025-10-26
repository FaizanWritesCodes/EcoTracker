import mongodb from "@/lib/mongodb";
import Footprint from "@/models/footprint";

export async function GET() {
  try {
    await mongodb();

    // sabhi records (latest sabse pehle)
    const footprints = await Footprint.find({}).sort({ createdAt: -1 });

    return Response.json({ success: true, data: footprints }, { status: 200 });
  } catch (error) {
    console.error("Error fetching footprints:", error);
    return Response.json(
      { success: false, message: "Error fetching data", error: error.message },
      { status: 500 }
    );
  }
}
