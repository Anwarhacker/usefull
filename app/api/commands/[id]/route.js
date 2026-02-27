import connectToDatabase from "../../../../lib/mongodb";
import Command from "../../../../models/Command";

export async function PUT(request, { params }) {
  try {
    await connectToDatabase();
    const { title, command, tags = [] } = await request.json();
    const { id } = params;

    if (!title || !command) {
      return Response.json(
        { error: "Title and command are required" },
        { status: 400 }
      );
    }

    const updatedCommand = await Command.findByIdAndUpdate(
      id,
      { title, command, tags },
      { new: true, runValidators: true }
    );

    if (!updatedCommand) {
      return Response.json({ error: "Command not found" }, { status: 404 });
    }

    return Response.json(updatedCommand);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectToDatabase();
    const { id } = params;

    const deletedCommand = await Command.findByIdAndDelete(id);

    if (!deletedCommand) {
      return Response.json({ error: "Command not found" }, { status: 404 });
    }

    return Response.json({ message: "Command deleted successfully" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}