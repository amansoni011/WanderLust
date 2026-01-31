const express = require('express');
const router = express.Router();
const User = require("../models/user.js");
const passport = require("passport");
const { saveRedirectUrl } = require('../middleware.js');

router.get("/signup", (req, res) => {     
    res.render("users/signup.ejs");
});

router.post("/signup", async (req, res) => {
        try{
        const { username, email, password } = req.body;                 
        const newUser = new User({ username, email });
        const registeredUser = await User.register(newUser, password);  
        console.log(newUser);
                
        req.login(registeredUser, err => { //login user after signup
            if (err) return next(err);
        });
        req.flash("success", "Welcome to Delta Listings!");  
        res.redirect("/listings");
        }
        catch(e){
            req.flash("error", e.message);
            res.redirect("signup");
        }
});

router.get("/login", (req, res) => {     
    res.render("users/login.ejs");
});

router.post("/login",
    saveRedirectUrl,
     passport.authenticate("local", {
    failureRedirect:"/login",
    failureFlash:true,
}), (req, res) => {
    req.flash("success", "Welcome back!");  
    // console.log("jbi");
    res.redirect(res.locals.redirectUrl || "/listings");
}   );

router.get("/logout", (req, res) => {
    req.logout((err)=>{ // passport 0.6 requires callback   
        if(err){
            return next(err);
        }           
        req.flash("success", "Logged you out!");
        res.redirect("/listings");
    });
});

module.exports = router; 