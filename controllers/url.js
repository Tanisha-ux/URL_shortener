import { nanoid } from "nanoid";
import pool from "../models/url.js";


export async function shortenUrl(req,res){
    try{
    const body=req.body;

    if(!body || !body.original_url){
        return res.status(400).json({msg:"url is required"})
    }

    const shortId=nanoid(8);
    await pool.query(
        `INSERT INTO urls (original_url,short_id) VALUES ($1,$2)`,[body.original_url, shortId]
    )

    return res.json({
        msg:"Url generated",
        shortUrl:`http://localhost:3000/${shortId}`,
    })

    } catch(err){
        console.error(err);
        res.status(500).json({ error: "Something went wrong" });
    }
}


export async function redirectUrl(req,res){
    try{

    
    const {shortId}= req.params;

    const result=await pool.query(
        `SELECT original_url FROM urls WHERE short_id= $1`,[shortId]
    )


    
    console.log(result);
    

    if(result.rows.length==0){
        return res.status(404).json({ msg: "URL not found" });
    }

    const originalUrl = result.rows[0].original_url;

    await pool.query(
        `UPDATE urls SET clicks = clicks+1 WHERE short_id= $1`,[shortId]
    )

    return res.redirect(originalUrl);
    }
    catch(err){
        console.error(err);
        return res.status(500).json({ msg: "Server error" });
    }
}


export async function getClicks(req,res){
    try{

        const {shortId}= req.params;

        const result=await pool.query(
            `SELECT original_url FROM urls WHERE short_id= $1`,[shortId]
        )

        const totalClicks=await pool.query(
            `SELECT clicks FROM urls WHERE short_id = $1`,[shortId]
        )
        
        console.log("Result:",result);
        console.log("Totalclicks:",totalClicks);

        if (result.rows.length === 0) {
      return res.status(404).json({ error: "Not found" });
    }

        res.json({
      shortId,
      originalUrl: result.rows[0].original_url,
      totalClicks:totalClicks.rows[0].clicks,

    })
    }
    catch(err){
        console.log("Clicks error:", err);
        res.status(500).json({msg:"Internal server error"})
    }
}

export async function updateUrl(req,res){
    try{
        const shortId= req.params.shortId;
        const original_url = req.body.original_url;

        await pool.query(
            `UPDATE urls SET original_url = $1 WHERE short_id = $2 RETURNING *`,
            [original_url, shortId]
        )

        res.json({
            "msg": "Updated successfully",
            original_url,
        })
    }
    catch(err){
        console.log(err);
        res.status(500).json({msg:"Internal server error"})
    }
}

export async function deleteUrl(req,res){
    try{

//         console.log("DELETE HIT");
// console.log("shortId:", req.params.shortId);

        const shortId=req.params.shortId;
        
        
        const result=await pool.query(
            `DELETE FROM urls WHERE short_id=$1 RETURNING *`,[shortId]
        )

        if(result.rows.length==0){
            return res.status(404).json({ msg: "URL not found" });
        }

        res.json({
            msg:"Url deleted successfully"
        })


    }
    catch(err){
        console.log(err);
        res.status(500).json({msg:"Internal server error"})
    }
}






