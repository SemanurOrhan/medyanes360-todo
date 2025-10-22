import prisma from "@/lib/prisma";
import { z } from "zod";

const StatusEnum = z.enum(["todo", "in-progress", "completed"]);

const createTodoSchema = z.object({
  title: z.string().min(1, "Bu alanı doldurun"),
  description: z.string().optional().nullable(),
  status: StatusEnum.optional().default("todo"),
});

export default async function handler(req, res) {
  try {
    switch (req.method) {
      case "GET": {
        const { q, status } = req.query;
        const where = {};
        if (typeof status === "string" && StatusEnum.safeParse(status).success) {
          where.status = status;
        }
        if (typeof q === "string" && q.trim()) {
          where.OR = [
            { title: { contains: q, mode: "insensitive" } },
            { description: { contains: q, mode: "insensitive" } },
          ];
        }
        const todos = await prisma.todo.findMany({ where, orderBy: { createdAt: "desc" } });
        return res.status(200).json({ ok: true, data: todos });
      }
      case "POST": {
        const parse = createTodoSchema.safeParse(req.body ?? {});
        if (!parse.success) {
          return res.status(400).json({ ok: false, message: parse.error.issues?.[0]?.message || "Geçersiz veri" });
        }
        const { title, description, status } = parse.data;
        const todo = await prisma.todo.create({ data: { title, description: description || null, status } });
        return res.status(201).json({ ok: true, data: todo });
      }
      default:
        res.setHeader("Allow", ["GET", "POST"]);
        return res.status(405).json({ ok: false, message: "Method Not Allowed" });
    }
  } catch (err) {
    console.error("/api/todos error", err);
    return res.status(500).json({ ok: false, message: "Sunucu hatası" });
  }
}
