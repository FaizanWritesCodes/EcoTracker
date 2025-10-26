import mongodb from "@/lib/mongodb";
import Footprint from "@/models/footprint";
import { calculateTotalFootprint } from "@/utils/calculateTotalFootprint";

export async function POST(req) {
  try {
    await mongodb();
    const body = await req.json();
    const { userId = "guest", forms } = body;

    if (!forms) {
      return Response.json(
        { success: false, message: "No forms data provided." },
        { status: 400 }
      );
    }

    // ✅ Check if a partial record already exists
    let record = await Footprint.findOne({ userId, type: { $ne: "complete" } });

    if (record) {
      // Update existing partial record
      record.forms = { ...record.forms, ...forms };
      record.totalFootprint = calculateTotalFootprint(record.forms, record.forms.Offset);
      record.type = "complete";
      record.data = { final_emission: record.totalFootprint };
      await record.save();
    } else {
      // No partial record — create new
      const totalEmission = calculateTotalFootprint(forms, forms.Offset);
      record = new Footprint({
        userId,
        forms,
        totalFootprint: totalEmission,
        type: "complete",
        createdAt: new Date(),
        data: { final_emission: totalEmission },
      });
      await record.save();
    }

    return Response.json(
      {
        success: true,
        message: "✅ Final carbon footprint calculated and saved.",
        totalFootprint: record.totalFootprint,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Footprint Calculation Error:", error);
    return Response.json(
      {
        success: false,
        message: "Internal Server Error during calculation.",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
