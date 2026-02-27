import connectToDatabase from "../../../lib/mongodb";
import Project from "../../../models/Project";
import KeyValue from "../../../models/KeyValue";
import Command from "../../../models/Command";

export async function GET() {
  try {
    await connectToDatabase();
    
    const [projects, keyValues, commands] = await Promise.all([
      Project.find({}, 'tags'),
      KeyValue.find({}, 'tags'),
      Command.find({}, 'tags')
    ]);

    const allTags = new Set();
    
    [...projects, ...keyValues, ...commands].forEach(item => {
      if (item.tags && Array.isArray(item.tags)) {
        item.tags.forEach(tag => {
          if (tag && tag.trim()) {
            allTags.add(tag.trim());
          }
        });
      }
    });

    return Response.json(Array.from(allTags).sort());
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}