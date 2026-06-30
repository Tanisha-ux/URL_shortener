
import express from "express";
const router=express.Router();

import {
  shortenUrl,
  redirectUrl,
  getClicks,
  updateUrl,
  deleteUrl
  
} from "../controllers/url.js";



router.post("/shorten", shortenUrl);
router.get("/stats/:shortId",getClicks);
router.patch("/update/:shortId",updateUrl);
router.delete("/delete/:shortId",deleteUrl);
router.get("/:shortId",redirectUrl);

export default router;