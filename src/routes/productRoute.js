import { Router } from "express";
import ProductControllers from "../controllers/productControllers.js";
import admin from "../middleware/admin.js";
import auth from "../middleware/auth.js";


const router = Router();

router.post("/create" , auth.authUser, admin.checkAdmin, ProductControllers.CreateProduct )
router.get("/",  auth.authUser, admin.checkAdmin, ProductControllers.GetAll)
router.get("/:id", auth.authUser, admin.checkAdmin, ProductControllers.GetById)
router.patch("/update/:id", auth.authUser, admin.checkAdmin, ProductControllers.Update)
router.delete("/delete/:id", auth.authUser, admin.checkAdmin, ProductControllers.Delete)
export default router;