import { z } from "zod";
import { insertInquirySchema, inquiries } from "./schema";

export const api = {
  contact: {
    submit: {
      method: "POST",
      path: "/api/contact",
      input: insertInquirySchema,
      responses: {
        201: z.custom<typeof inquiries.$inferSelect>(),
        400: z.object({ message: z.string() }),
      },
    },
  },
};
