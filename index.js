const express = require("express");
const app = express();
const path = require("path");
const fs = require("fs");

app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));

app.get("/",function(req,res){

    fs.readdir("./files",function(err,files){

        if(err){
            return res.send("Error loading files");
        }

        res.render("index",{files:files});

    });

});


app.post("/create",function(req,res){

    const title = req.body.title;
    const details = req.body.details;

    fs.writeFile(`./files/${title}.txt`,details,function(err){

        if(err){
            return res.send("Error creating file");
        }

        res.redirect("/");

    });

});


app.listen(3000,function(){
console.log("server running on http://localhost:3000")
});