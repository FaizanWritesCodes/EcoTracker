import { NextResponse } from "next/server";
import mongodb from "@/lib/mongodb";
import Footprint from "@/models/footprint";

function calculateTotal(forms) {
  let total = 0;
  for (const key in forms) {
    const form = forms[key];
    if (form && typeof form.carbonFootprint === "number") {
      total += form.carbonFootprint;
    }
  }
  return total;
}

export async function POST(req) {
  try {
    await mongodb();
    const { userId, formName, formData } = await req.json();

    if (!userId || !formName || !formData) {
      return NextResponse.json({ success: false, error: "Missing fields" }, { status: 400 });
    }

    // Find incomplete footprint for this user
    let footprint = await Footprint.findOne({ 
      userId, 
      isComplete: false 
    }).sort({ createdAt: -1 });

    // Create new if none exists
    if (!footprint) {
      footprint = new Footprint({
        userId,
        forms: {},
        isComplete: false,
        totalFootprint: 0
      });
    }

    // Update form
    if (!footprint.forms) {
      footprint.forms = {};
    }
    footprint.forms[formName] = formData;
    footprint.markModified('forms');

    // Calculate total
    footprint.totalFootprint = calculateTotal(footprint.forms);

    // Mark complete when Offset form is submitted
    if (formName === "Offset") {
      footprint.isComplete = true;
    }

    await footprint.save();

    return NextResponse.json({ 
      success: true, 
      footprint 
    });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}