const { z } = require("zod");

const createShoeSchema = z.object({
    name: z.string({required_error: "Ten la bat buoc"}).trim().min(2, "Ten phai co it nhat 2 ky tu").max(120, "Ten khong qua 120 ky tu"),
    brand: z.string({required_error: "Hang la bat buoc"}).trim().min(1, "Ten hang phai lon hon 1 ky tu").max(120, "Ten hang khong qua 120 ky tu"),
    size: z.string({ required_error: "Kich co la bat buoc" }).trim().min(1, "Kich co khong duoc de trong"),
    color: z.string({ required_error: "Mau sac la bat buoc" }).trim().min(1, "Mau sac khong duoc de trong"),
    price: z.coerce.number({required_error: "Gia tien la bat buoc"}).positive("Gia tien phai lon hon 0"),
    quantity: z.coerce.number({required_error: "So luong la bat buoc"}).int("So luong phai la so nguyen").min(1, "So luong phai tu 1 tro len")
})

const validateShoe = (req, res, next) => {
    const result = createShoeSchema.safeParse(req.body);
    // console.log("Zod result:", JSON.stringify(result, null, 2));
    if (!result.success) {
        return res.status(400).json({
            message: "Validate that bai",
            errors: result.error.issues.map(i => ({
                field: i.path[0],
                message: i.message
            }))
        })
    }
    req.body = result.data;
    next()
}

module.exports = validateShoe;