import prisma from "@/lib/prisma";
import { z } from "zod";

const StatusEnum = z.enum(["todo", "in-progress", "completed"]);

const updateSchema = z
  .object({
    title: z.string().min(1, "Bu alanı doldurun").optional(),
    description: z.string().optional().nullable(),
    status: StatusEnum.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Güncellenecek en az bir alan gerekli",
  });

export default async function handler(req, res) {
  const { id } = req.query;
  try {
    switch (req.method) {
      case "GET": {
        const todo = await prisma.todo.findUnique({ where: { id: String(id) } });
        if (!todo) return res.status(404).json({ ok: false, message: "Bulunamadı" });
        return res.status(200).json({ ok: true, data: todo });
      }
      case "PATCH":
      case "PUT": {
        const parse = updateSchema.safeParse(req.body ?? {});
        if (!parse.success) {
          return res.status(400).json({ ok: false, message: parse.error.issues?.[0]?.message || "Geçersiz veri" });
        }
        const todo = await prisma.todo.update({ where: { id: String(id) }, data: parse.data });
        return res.status(200).json({ ok: true, data: todo });
      }
      case "DELETE": {
        await prisma.todo.delete({ where: { id: String(id) } });
        return res.status(204).end();
      }
      default:
        res.setHeader("Allow", ["GET", "PATCH", "PUT", "DELETE"]);
        return res.status(405).json({ ok: false, message: "Method Not Allowed" });
    }
  } catch (err) {
    if (err?.code === "P2025") {
      return res.status(404).json({ ok: false, message: "Bulunamadı" });
    }
    console.error(`/api/todos/${id} error`, err);
    return res.status(500).json({ ok: false, message: "Sunucu hatası" });
  }
}
