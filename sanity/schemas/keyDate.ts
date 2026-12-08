import { defineField, defineType } from "sanity";

export const keyDate = defineType({
  name: "keyDate",
  title: "Key Date",
  type: "document",
  fields: [
    defineField({ name: "label", title: "Label", type: "string", validation: (R) => R.required() }),
    defineField({ name: "date", title: "Date", type: "date", validation: (R) => R.required() }),
    defineField({ name: "notes", title: "Notes", type: "string" }),
  ],
  preview: {
    select: { title: "label", subtitle: "date" },
  },
});
