import connectToDatabase from "../../../../lib/mongodb";
import KeyValue from "../../../../models/KeyValue";

export async function PUT(request, { params }) {
  try {
    await connectToDatabase();
    const { key, value, tags = [] } = await request.json();
    const { id } = params;

    if (!key || !value) {
      return Response.json(
        { error: "Key and value are required" },
        { status: 400 }
      );
    }

    const updatedKeyValue = await KeyValue.findByIdAndUpdate(
      id,
      { key, value, tags },
      { new: true, runValidators: true }
    );

    if (!updatedKeyValue) {
      return Response.json({ error: "KeyValue not found" }, { status: 404 });
    }

    return Response.json(updatedKeyValue);
  } catch (error) {
    if (error.code === 11000) {
      return Response.json({ error: "Key already exists" }, { status: 400 });
    }
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectToDatabase();
    const { id } = params;

    const deletedKeyValue = await KeyValue.findByIdAndDelete(id);

    if (!deletedKeyValue) {
      return Response.json({ error: "KeyValue not found" }, { status: 404 });
    }

    return Response.json({ message: "KeyValue deleted successfully" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}